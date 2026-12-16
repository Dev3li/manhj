import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ROLE_LABELS } from "@/features/auth/types/auth.types";

export function HomePage() {
  const { fullName, email, role, isProfileLoading } = useAuth();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">الصفحة الرئيسية</CardTitle>
        <CardDescription>مرحباً بك في حسابك على منصة منهج</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm">
        {isProfileLoading ? (
          <p className="text-muted-foreground">جارٍ تحميل بيانات حسابك...</p>
        ) : (
          <>
            {fullName ? (
              <p>
                <span className="text-muted-foreground">الاسم: </span>
                {fullName}
              </p>
            ) : null}
            {email ? (
              <p>
                <span className="text-muted-foreground">البريد الإلكتروني: </span>
                <span dir="ltr">{email}</span>
              </p>
            ) : null}
            {role ? (
              <p className="flex items-center gap-2">
                <span className="text-muted-foreground">الدور: </span>
                <Badge variant="secondary">{ROLE_LABELS[role]}</Badge>
              </p>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
