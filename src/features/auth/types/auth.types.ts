/** Matches the `role` check constraint on public.profiles (see Backend migrations). */
export type UserRole = "manager" | "leader" | "student";

/** Row shape of public.profiles. */
export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  address: string | null;
  birth_date: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  manager: "مدير",
  leader: "قائد",
  student: "طالب",
};

export const DEFAULT_ROLE: UserRole = "student";
