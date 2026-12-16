import { useEffect } from "react";
import { Link, useFetcher, useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Loader2 } from "lucide-react";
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
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/auth.schema";
import type { AuthActionData } from "@/features/auth/actions/auth.actions";

export function LoginPage() {
  const fetcher = useFetcher<AuthActionData>();
  const [searchParams] = useSearchParams();
  const callbackError = searchParams.get("error") === "auth-callback";

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const actionData = fetcher.data;

  useEffect(() => {
    if (!actionData?.fieldErrors) return;
    for (const [field, messages] of Object.entries(actionData.fieldErrors)) {
      if (messages?.[0]) {
        setError(field as keyof LoginFormValues, { type: "server", message: messages[0] });
      }
    }
  }, [actionData, setError]);

  const isSubmitting = fetcher.state !== "idle";
  const formError = callbackError
    ? "رابط التأكيد غير صالح أو منتهٍ. جرّب تسجيل الدخول، أو أعد التسجيل لطلب رابط جديد."
    : actionData?.formError;

  function onSubmit(values: LoginFormValues) {
    fetcher.submit(values, { method: "post" });
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">تسجيل الدخول</CardTitle>
        <CardDescription>أدخل بريدك الإلكتروني وكلمة المرور للمتابعة</CardDescription>
      </CardHeader>
      <CardContent>
        <fetcher.Form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
          {formError ? (
            <Alert variant="destructive">
              <CircleAlert />
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          ) : null}

          <div className="grid gap-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input
              id="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder="name@example.com"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email ? (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            {errors.password ? (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            ) : null}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
            {isSubmitting ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
          </Button>
        </fetcher.Form>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        ليس لديك حساب؟{" "}
        <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">
          أنشئ حساباً جديداً
        </Link>
      </CardFooter>
    </Card>
  );
}
