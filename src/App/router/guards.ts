import { redirect, type LoaderFunctionArgs } from "react-router";
import { getSession } from "@/features/auth/services/auth.service";

/**
 * Route guards. They read the session from the auth service (backed by the
 * cookie-stored Supabase session) rather than the zustand store, because on a
 * hard refresh loaders run before the store has been synchronized.
 */
export async function requireAuth({ request }: LoaderFunctionArgs) {
  const session = await getSession().catch(() => null);

  if (!session) {
    const pathname = new URL(request.url).pathname;
    return redirect(`/login?next=${encodeURIComponent(pathname)}`);
  }

  if (!session.user.email_confirmed_at) {
    const email = session.user.email ?? "";
    return redirect(`/check-email?email=${encodeURIComponent(email)}`);
  }

  return null;
}

export async function requireGuest() {
  const session = await getSession().catch(() => null);
  if (session) return redirect("/home");
  return null;
}
