import { Link } from "react-router";
import { BookOpen, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/hooks/useAuth";

/** Public landing page at `/` for everyone. */
export function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
          <span className="flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <BookOpen className="size-4" />
            </span>
            منهج
          </span>
          {isLoading ? null : isAuthenticated ? (
            <Button asChild size="sm">
              <Link to="/home">حسابي</Link>
            </Button>
          ) : (
            <Button asChild size="sm">
              <Link to="/register">التسجيل الآن</Link>
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">منهج</h1>
        <p className="text-lg text-muted-foreground">
          منصتك التعليمية لتنظيم مذاكرتك ومتابعة تقدمك في خطوات واضحة.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          {isLoading ? (
            <Button disabled>
              <Loader2 className="size-4 animate-spin" />
              جارٍ التحميل...
            </Button>
          ) : isAuthenticated ? (
            <Button asChild size="lg">
              <Link to="/home">حسابي</Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link to="/register">التسجيل الآن</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">تسجيل الدخول</Link>
              </Button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
