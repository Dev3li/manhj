import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-2xl font-bold">الصفحة غير موجودة</h1>
      <p className="text-muted-foreground">الرابط الذي تبحث عنه غير موجود أو تم نقله.</p>
      <Button asChild>
        <Link to="/">العودة إلى الرئيسية</Link>
      </Button>
    </div>
  );
}
