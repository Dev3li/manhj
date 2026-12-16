import { useEffect, useState } from "react";
import { Link, useFetcher, useSearchParams } from "react-router";
import { CircleAlert, CircleCheck, Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/useAuth";
import type { AuthActionData } from "@/features/auth/actions/auth.actions";

const RESEND_COOLDOWN_SECONDS = 30;

export function CheckEmailPage() {
  const fetcher = useFetcher<AuthActionData>();
  const [searchParams] = useSearchParams();
  const { pendingEmail } = useAuth();

  const email = searchParams.get("email") ?? pendingEmail;
  const isSending = fetcher.state !== "idle";
  const actionData = fetcher.data;

  // Cooldown is derived from the last submit time; a ticking clock re-renders it.
  const [submittedAt, setSubmittedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const cooldown =
    submittedAt === null
      ? 0
      : Math.max(0, Math.ceil((submittedAt + RESEND_COOLDOWN_SECONDS * 1000 - now) / 1000));

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const resendDisabled = isSending || cooldown > 0;

  return (
    <Card>
      <CardHeader className="text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-muted">
          <MailCheck className="size-6" />
        </span>
        <CardTitle className="text-xl">أكّد بريدك الإلكتروني</CardTitle>
        <CardDescription>
          {email ? (
            <>
              أرسلنا رابط التأكيد إلى{" "}
              <span dir="ltr" className="font-medium text-foreground">
                {email}
              </span>
              . افتح الرابط لتفعيل حسابك، ثم ستتمكن من تسجيل الدخول.
            </>
          ) : (
            "أرسلنا رابط تأكيد إلى بريدك الإلكتروني. افتح الرابط لتفعيل حسابك، ثم ستتمكن من تسجيل الدخول."
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <p className="text-center text-sm text-muted-foreground">
          لم يصلك البريد؟ تحقق من مجلد الرسائل غير المرغوب فيها (Spam).
        </p>

        {actionData?.formError ? (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertDescription>{actionData.formError}</AlertDescription>
          </Alert>
        ) : null}
        {actionData?.resendSuccess ? (
          <Alert>
            <CircleCheck />
            <AlertDescription>تم إعادة إرسال رابط التأكيد. تحقق من بريدك.</AlertDescription>
          </Alert>
        ) : null}

        <fetcher.Form
          method="post"
          className="grid gap-3"
          onSubmit={() => setSubmittedAt(Date.now())}
        >
          {email ? (
            <input type="hidden" name="email" value={email} />
          ) : (
            <div className="grid gap-2">
              <Label htmlFor="resend-email">البريد الإلكتروني</Label>
              <Input
                id="resend-email"
                name="email"
                type="email"
                dir="ltr"
                required
                placeholder="name@example.com"
              />
              {actionData?.fieldErrors?.email?.[0] ? (
                <p className="text-sm text-destructive">{actionData.fieldErrors.email[0]}</p>
              ) : null}
            </div>
          )}
          <Button type="submit" variant="outline" className="w-full" disabled={resendDisabled}>
            {isSending ? <Loader2 className="size-4 animate-spin" /> : null}
            {cooldown > 0
              ? `إعادة الإرسال متاحة بعد ${cooldown} ثانية`
              : "إعادة إرسال رابط التأكيد"}
          </Button>
        </fetcher.Form>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          العودة إلى تسجيل الدخول
        </Link>
      </CardFooter>
    </Card>
  );
}
