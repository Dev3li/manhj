import { redirect, type LoaderFunctionArgs } from "react-router";
import type { EmailOtpType } from "@supabase/supabase-js";
import {
  exchangeCodeForSession,
  getSession,
  verifyOtpTokenHash,
} from "@/features/auth/services/auth.service";

/**
 * Landing loader for Supabase email confirmation links.
 * Handles the PKCE `?code=` flow (default) and the `token_hash` + `type`
 * flow used by customized email templates. On failure the email may still be
 * confirmed by Supabase, so the user is sent to login instead of dead-ending.
 */
export async function authCallbackLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");

  try {
    if (code) {
      await exchangeCodeForSession(code);
    } else if (tokenHash && type) {
      await verifyOtpTokenHash(tokenHash, type as EmailOtpType);
    } else {
      const session = await getSession().catch(() => null);
      if (!session) return redirect("/login?error=auth-callback");
    }
    return redirect("/home");
  } catch {
    // The client may have auto-detected and consumed the code already.
    const session = await getSession().catch(() => null);
    if (session) return redirect("/home");
    return redirect("/login?error=auth-callback");
  }
}
