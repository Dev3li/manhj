import { z } from "zod";

/**
 * Single source of truth for auth validation.
 * Used by react-hook-form (client UX) and by the route actions (door check).
 */

const emailSchema = z.email("أدخل بريداً إلكترونياً صحيحاً");

const DIGIT_RE = /[0-9\u0660-\u0669\u06F0-\u06F9]/;
const UPPER_OR_ARABIC_RE = /[A-Z\u0600-\u06FF]/;
const LOWER_OR_ARABIC_RE = /[a-z\u0600-\u06FF]/;

/**
 * Password policy: at least 8 characters (max 64 to stay below bcrypt's
 * 72-byte limit with multi-byte Arabic characters), containing a digit,
 * an uppercase-or-Arabic letter and a lowercase-or-Arabic letter.
 * Arabic letters satisfy both letter requirements.
 */
export const passwordSchema = z
  .string({ error: "كلمة المرور مطلوبة" })
  .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
  .max(64, "كلمة المرور طويلة جداً")
  .superRefine((password, ctx) => {
    if (!DIGIT_RE.test(password)) {
      ctx.addIssue({
        code: "custom",
        message: "كلمة المرور يجب أن تحتوي على رقم واحد على الأقل",
      });
    }
    if (!UPPER_OR_ARABIC_RE.test(password)) {
      ctx.addIssue({
        code: "custom",
        message: "كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل",
      });
    }
    if (!LOWER_OR_ARABIC_RE.test(password)) {
      ctx.addIssue({
        code: "custom",
        message: "كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل",
      });
    }
  });

export const loginSchema = z.object({
  email: emailSchema,
  // Lenient on login so accounts created with weaker passwords are not locked out.
  password: z.string({ error: "كلمة المرور مطلوبة" }).min(1, "أدخل كلمة المرور"),
});

export const registerSchema = z
  .object({
    fullName: z
      .string({ error: "الاسم الكامل مطلوب" })
      .trim()
      .min(2, "الاسم الكامل يجب أن يكون حرفين على الأقل")
      .max(100, "الاسم طويل جداً"),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string({ error: "تأكيد كلمة المرور مطلوب" }).min(1, "أعد إدخال كلمة المرور"),
  })
  .superRefine((values, ctx) => {
    if (values.password !== values.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "كلمتا المرور غير متطابقتين",
      });
    }
  });

export const resendSchema = z.object({
  email: emailSchema,
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ResendFormValues = z.infer<typeof resendSchema>;
