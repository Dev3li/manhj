import { redirect, type ActionFunctionArgs } from "react-router";
import type { z } from "zod";
import {
  loginSchema,
  registerSchema,
  resendSchema,
} from "@/features/auth/schemas/auth.schema";
import { signIn, signUp, resendConfirmation } from "@/features/auth/services/auth.service";
import { useAuthStore } from "@/features/auth/store/auth.store";

export type AuthFieldErrors = Partial<Record<string, string[]>>;

export interface AuthActionData {
  formError: string | null;
  fieldErrors: AuthFieldErrors;
  resendSuccess: boolean;
}

function getFieldErrors(error: z.ZodError): AuthFieldErrors {
  const fieldErrors: AuthFieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "");
    if (!key) continue;
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return fieldErrors;
}

function failure(formError: string, fieldErrors: AuthFieldErrors = {}): AuthActionData {
  return { formError, fieldErrors, resendSuccess: false };
}

/** Only internal paths are honored as post-login targets (open-redirect guard). */
function safeNext(request: Request): string {
  const next = new URL(request.url).searchParams.get("next");
  if (next && next.startsWith("/") && !next.startsWith("//")) return next;
  return "/home";
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "حدث خطأ غير متوقع. حاول مرة أخرى.";
}

export async function loginAction({ request }: ActionFunctionArgs) {
  const values = Object.fromEntries(await request.formData());
  const result = loginSchema.safeParse(values);

  if (!result.success) {
    return failure("راجع الحقول وأعد المحاولة.", getFieldErrors(result.error));
  }

  try {
    await signIn({ email: result.data.email, password: result.data.password });
  } catch (error) {
    return failure(errorMessage(error));
  }

  return redirect(safeNext(request));
}

export async function registerAction({ request }: ActionFunctionArgs) {
  const values = Object.fromEntries(await request.formData());
  const result = registerSchema.safeParse(values);

  if (!result.success) {
    return failure("راجع الحقول وأعد المحاولة.", getFieldErrors(result.error));
  }

  const { fullName, email, password } = result.data;

  try {
    const data = await signUp({ fullName, email, password });

    // Supabase obfuscates "already registered" by returning a user with no identities.
    if (data.user && (data.user.identities?.length ?? 1) === 0) {
      return failure("هذا البريد مسجل مسبقاً. جرّب تسجيل الدخول.");
    }

    useAuthStore.getState().setPendingEmail(email);

    // Email confirmation enabled: no session yet, send the user to check their inbox.
    if (!data.session) {
      return redirect(`/check-email?email=${encodeURIComponent(email)}`);
    }
    return redirect("/home");
  } catch (error) {
    return failure(errorMessage(error));
  }
}

export async function resendAction({ request }: ActionFunctionArgs): Promise<AuthActionData> {
  const values = Object.fromEntries(await request.formData());
  const result = resendSchema.safeParse(values);

  if (!result.success) {
    return failure("أدخل بريداً إلكترونياً صحيحاً لإعادة الإرسال.", getFieldErrors(result.error));
  }

  try {
    await resendConfirmation(result.data.email);
    return { formError: null, fieldErrors: {}, resendSuccess: true };
  } catch (error) {
    return failure(errorMessage(error));
  }
}
