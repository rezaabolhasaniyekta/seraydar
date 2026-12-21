import { z } from "zod";

import { normalizeMobile } from "./forms.schema";

const email = z.string().trim().toLowerCase().email("ایمیل معتبر نیست").max(255);

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "رمز عبور را وارد کنید").max(72),
});

export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "نام و نام خانوادگی را وارد کنید").max(100),
  phone: z
    .string()
    .transform(normalizeMobile)
    .pipe(z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۱۲۳۴۵۶۷)")),
  email,
  password: z.string().min(8, "رمز عبور دست‌کم ۸ نویسه باشد").max(72),
});
