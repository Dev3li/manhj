import { useEffect } from "react";
import { Link, useFetcher } from "react-router";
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
import { registerSchema, type RegisterFormValues } from "@/features/auth/schemas/auth.schema";
import type { AuthActionData } from "@/features/auth/actions/auth.actions";

export function RegisterPage() {
  const fetcher = useFetcher<AuthActionData>();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
  });

  const actionData = fetcher.data;

  useEffect(() => {
    if (!actionData?.fieldErrors) return;
    for (const [field, messages] of Object.entries(actionData.fieldErrors)) {
      if (messages?.[0]) {
        setError(field as keyof RegisterFormValues, { type: "server", message: messages[0] });
      }
    }
  }, [actionData, setError]);

  const isSubmitting = fetcher.state !== "idle";

  function onSubmit(values: RegisterFormValues) {
    fetcher.submit(values, { method: "post" });
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">إنشاء حساب</CardTitle>
        <CardDescription>أنشئ حساباً جديداً باستخدام بريدك الإلكتروني</CardDescription>
      </CardHeader>
      <CardContent>
        <fetcher.Form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
          {actionData?.formError ? (
            <Alert variant="destructive">
              <CircleAlert />
              <AlertDescription>{actionData.formError}</AlertDescription>
            </Alert>
          ) : null}

          <div className="grid gap-2">
            <Label htmlFor="fullName">الاسم الكامل</Label>
            <Input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="مثال: أحمد محمد"
              aria-invalid={!!errors.fullName}
              {...register("fullName")}
            />
            {errors.fullName ? (
              <p className="text-sm text-destructive">{errors.fullName.message}</p>
            ) : null}
          </div>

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
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            {errors.password ? (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            ) : (
              <p className="text-xs text-muted-foreground">
                8 أحرف على الأقل، مع حروف كبيرة وصغيرة وأرقام — الحروف العربية مقبولة أيضاً.
              </p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.confirmPassword}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword ? (
              <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
            ) : null}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : null}
            {isSubmitting ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
          </Button>
        </fetcher.Form>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        لديك حساب بالفعل؟{" "}
        <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          تسجيل الدخول
        </Link>
      </CardFooter>
    </Card>
  );
}
