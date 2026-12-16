import { Link, Outlet, useNavigate } from "react-router";
import { BookOpen, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ROLE_LABELS } from "@/features/auth/types/auth.types";

export function AppLayout() {
  const { fullName, email, role, isProfileLoading, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    try {
      await signOut();
    } catch {
      // The auth listener clears local state either way; still leave the app area.
    }
    navigate("/login", { replace: true });
  }

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/home" className="flex items-center gap-2 font-semibold">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <BookOpen className="size-4" />
            </span>
            منهج
          </Link>

          <div className="flex items-center gap-3">
            {isProfileLoading ? (
              <span className="text-sm text-muted-foreground">جارٍ التحميل...</span>
            ) : (
              <>
                {role ? <Badge variant="secondary">{ROLE_LABELS[role]}</Badge> : null}
                <span className="hidden text-sm text-muted-foreground sm:block">
                  {fullName ?? email}
                </span>
              </>
            )}
            <Button type="button" variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="size-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
