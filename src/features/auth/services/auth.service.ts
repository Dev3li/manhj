import type { AuthResponse, EmailOtpType } from "@supabase/supabase-js";
import { supabase } from "@/services/supabase/client";

export const AUTH_CALLBACK_PATH = "/auth/callback";

export interface SignUpInput {
  fullName: string;
  email: string;
  password: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

/** Map Supabase auth errors to user-facing Arabic messages. */
function translateAuthError(error: { code?: string; message: string }): string {
  const code = error.code ?? "";
  const message = error.message.toLowerCase();

  if (code === "email_not_confirmed" || message.includes("not confirmed")) {
    return "بريدك الإلكتروني غير مؤكد بعد. افتح رابط التأكيد في بريدك ثم سجّل الدخول.";
  }
  if (code === "invalid_credentials" || message.includes("invalid login credentials")) {
    return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  }
  if (
    code === "user_already_exists" ||
    code === "email_exists" ||
    message.includes("already registered") ||
    message.includes("already exists")
  ) {
    return "هذا البريد مسجل مسبقاً. جرّب تسجيل الدخول.";
  }
  if (code === "weak_password" || message.includes("weak password")) {
    return "كلمة المرور ضعيفة. استخدم 8 أحرف على الأقل مع حروف وأرقام.";
  }
  if (code === "over_email_send_rate_limit" || message.includes("rate limit")) {
    return "تم إرسال رسائل كثيرة مؤخراً. انتظر قليلاً ثم حاول مرة أخرى.";
  }
  if (message.includes("invalid email") || message.includes("unable to validate email")) {
    return "أدخل بريداً إلكترونياً صحيحاً.";
  }
  if (message.includes("expired") || message.includes("invalid") && message.includes("token")) {
    return "رابط التأكيد غير صالح أو منتهٍ. أعد طلب رابط جديد.";
  }
  return "حدث خطأ غير متوقع. حاول مرة أخرى.";
}

function toArabError(error: { code?: string; message: string }): Error {
  return new Error(translateAuthError(error));
}

export async function signUp(input: SignUpInput): Promise<AuthResponse["data"]> {
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      emailRedirectTo: `${window.location.origin}${AUTH_CALLBACK_PATH}`,
      // Backend trigger handle_new_user() reads raw_user_meta_data.full_name.
      data: { full_name: input.fullName },
    },
  });
  if (error) throw toArabError(error);
  return data;
}

export async function signIn(input: SignInInput): Promise<AuthResponse["data"]> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });
  if (error) throw toArabError(error);
  return data;
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw toArabError(error);
}

export async function resendConfirmation(email: string): Promise<void> {
  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: `${window.location.origin}${AUTH_CALLBACK_PATH}`,
    },
  });
  if (error) throw toArabError(error);
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw toArabError(error);
  return data.session;
}

export async function exchangeCodeForSession(code: string) {
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) throw toArabError(error);
  return data.session;
}

export async function verifyOtpTokenHash(tokenHash: string, type: EmailOtpType) {
  const { data, error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
  if (error) throw toArabError(error);
  return data.session;
}
