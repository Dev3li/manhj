import { supabase } from "@/services/supabase/client";
import type { Profile } from "@/features/auth/types/auth.types";

const PROFILE_COLUMNS =
  "id, full_name, phone, address, birth_date, role, created_at, updated_at";

/**
 * Fetch the current user's profile row (contains the role).
 * Returns null when no profile row exists yet instead of throwing,
 * so callers can fall back to defaults.
 */
export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select(PROFILE_COLUMNS)
    .eq("id", userId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return (data as Profile | null) ?? null;
}
