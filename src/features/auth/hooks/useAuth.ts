import { useAuthStore } from "@/features/auth/store/auth.store";
import { signOut as signOutRequest } from "@/features/auth/services/auth.service";
import { DEFAULT_ROLE, type UserRole } from "@/features/auth/types/auth.types";

/**
 * Read-friendly hook over the auth store: user, profile, role and
 * registration state in one place.
 *
 * Login/register themselves go through route actions; this hook is for
 * reading state (guards in components, landing CTA, layouts...) and sign-out.
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const session = useAuthStore((state) => state.session);
  const profile = useAuthStore((state) => state.profile);
  const status = useAuthStore((state) => state.status);
  const isProfileLoading = useAuthStore((state) => state.isProfileLoading);
  const pendingEmail = useAuthStore((state) => state.pendingEmail);
  const setPendingEmail = useAuthStore((state) => state.setPendingEmail);

  const role: UserRole | null = profile?.role ?? (user ? DEFAULT_ROLE : null);
  const fullName =
    profile?.full_name ??
    (typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null);

  return {
    user,
    session,
    profile,
    role,
    fullName,
    email: user?.email ?? null,
    status,
    isAuthenticated: status === "authenticated",
    isGuest: status === "unauthenticated",
    isLoading: status === "initializing",
    isProfileLoading,
    pendingEmail,
    setPendingEmail,
    signOut: signOutRequest,
  };
}
