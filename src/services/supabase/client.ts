import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

/**
 * Browser client persisted in cookies (chunked when needed) instead of
 * localStorage, so the session survives reloads and stays out of localStorage.
 */
export const supabase = createBrowserClient(supabaseUrl, supabaseKey);
