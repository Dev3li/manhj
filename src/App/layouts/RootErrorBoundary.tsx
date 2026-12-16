import { Link, isRouteErrorResponse, useRouteError } from "react-router";
import { Button } from "@/components/ui/button";

export function RootErrorBoundary() {
  const error = useRouteError();

  let title = "حدث خطأ غير متوقع";
  let message = "حاول مرة أخرى، وإذا استمرت المشكلة عد إلى الصفحة الرئيسية.";
  if (isRouteErrorResponse(error)) {
    title = `خطأ ${error.status}`;
    message = error.status === 404 ? "الصفحة التي تبحث عنها غير موجودة." : error.statusText;
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-muted-foreground">{message}</p>
      <Button asChild>
        <Link to="/">العودة إلى الرئيسية</Link>
      </Button>
    </div>
  );
}
