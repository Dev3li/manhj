import { create } from "zustand";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/services/supabase/client";
import { getProfile } from "@/features/auth/services/profile.service";
import type { Profile } from "@/features/auth/types/auth.types";

export type AuthStatus = "initializing" | "authenticated" | "unauthenticated";

interface AuthState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  status: AuthStatus;
  isProfileLoading: boolean;
  pendingEmail: string | null;
  setSession: (session: Session | null) => void;
  setProfile: (profile: Profile | null) => void;
  setPendingEmail: (email: string | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  session: null,
  profile: null,
  status: "initializing",
  isProfileLoading: false,
  pendingEmail: null,

  setSession: (session) =>
    set((state) => ({
      session,
      user: session?.user ?? null,
      profile: session ? state.profile : null,
      status: session ? "authenticated" : "unauthenticated",
    })),

  setProfile: (profile) => set({ profile, isProfileLoading: false }),

  setPendingEmail: (email) => set({ pendingEmail: email }),

  clearAuth: () =>
    set({
      user: null,
      session: null,
      profile: null,
      status: "unauthenticated",
      isProfileLoading: false,
    }),
}));

const profileForUserIdRef = { userId: null as string | null };

async function syncProfile(userId: string): Promise<void> {
  if (profileForUserIdRef.userId === userId) return;
  profileForUserIdRef.userId = userId;
  useAuthStore.setState({ isProfileLoading: true });

  try {
    const profile = await getProfile(userId);
    // Ignore stale results if the user changed while fetching.
    if (useAuthStore.getState().user?.id !== userId) return;
    useAuthStore.setState({ profile, isProfileLoading: false });
  } catch {
    // Profile is best-effort: keep the session, fall back to null profile.
    if (useAuthStore.getState().user?.id === userId) {
      useAuthStore.setState({ profile: null, isProfileLoading: false });
    }
  }
}

let initialized = false;

/**
 * One-time wiring between Supabase auth (session stored in cookies by the
 * client) and the zustand store. Call from RootLayout's useEffect.
 * Returns a cleanup function.
 */
export function initializeAuth(): () => void {
  if (initialized) return () => undefined;
  initialized = true;

  void supabase.auth.getSession().then(({ data: sessionData }) => {
    useAuthStore.getState().setSession(sessionData.session);
    if (sessionData.session?.user) {
      void syncProfile(sessionData.session.user.id);
    }
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    useAuthStore.getState().setSession(session);
    if (session?.user) {
      void syncProfile(session.user.id);
    } else {
      profileForUserIdRef.userId = null;
    }
  });

  return () => {
    subscription.unsubscribe();
    initialized = false;
  };
}
