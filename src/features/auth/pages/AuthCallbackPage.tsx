import { Loader2 } from "lucide-react";

export function AuthCallbackPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 p-6 text-center">
      <Loader2 className="size-8 animate-spin text-muted-foreground" />
      <p className="text-muted-foreground">جارٍ تأكيد بريدك الإلكتروني...</p>
    </div>
  );
}
