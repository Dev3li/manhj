import { Link, Outlet } from "react-router";
import { BookOpen } from "lucide-react";

/** Centered auth shell (shadcn login-01/signup-01 style) inside RootLayout. */
export function AuthLayout() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/40 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link to="/" className="flex items-center gap-2 self-center font-semibold">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <BookOpen className="size-4" />
          </span>
          منهج
        </Link>
        <Outlet />
      </div>
    </div>
  );
}
