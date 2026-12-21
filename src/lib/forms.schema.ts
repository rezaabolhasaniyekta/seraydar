import { z } from "zod";

const DIGIT_MAP: Record<string, string> = {
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

/** Persian/Arabic digits, spaces, dashes and a +98 / 0098 prefix become 09xxxxxxxxx. */
export function normalizeMobile(input: string): string {
  const latin = input.replace(/[۰-۹٠-٩]/g, (d) => DIGIT_MAP[d] ?? d).replace(/[\s\-()]/g, "");
  if (latin.startsWith("+98")) return `0${latin.slice(3)}`;
  if (latin.startsWith("0098")) return `0${latin.slice(4)}`;
  if (/^9\d{9}$/.test(latin)) return `0${latin}`;
  return latin;
}

const fullName = z
  .string()
  .trim()
  .min(2, "نام و نام خانوادگی را وارد کنید")
  .max(100, "نام بیش از حد طولانی است");

const mobile = z
  .string()
  .transform(normalizeMobile)
  .pipe(z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۱۲۳۴۵۶۷)"));

export const serviceRequestSchema = z.object({
  fullName,
  phone: mobile,
  district: z.string().trim().max(100).default(""),
  units: z
    .number()
    .int("تعداد واحد باید عدد صحیح باشد")
    .min(1, "تعداد واحد باید دست‌کم ۱ باشد")
    .max(1000, "تعداد واحد بیش از حد مجاز است")
    .nullable()
    .default(null),
  packageSlug: z.string().trim().max(50).nullable().default(null),
  message: z.string().trim().max(1000, "توضیحات حداکثر ۱۰۰۰ نویسه باشد").default(""),
});

export const contactMessageSchema = z.object({
  fullName,
  phone: mobile,
  subject: z.string().trim().max(150, "موضوع بیش از حد طولانی است").default(""),
  message: z
    .string()
    .trim()
    .min(5, "متن پیام را بنویسید")
    .max(2000, "متن پیام حداکثر ۲۰۰۰ نویسه باشد"),
});

export type ServiceRequestInput = z.input<typeof serviceRequestSchema>;
export type ContactMessageInput = z.input<typeof contactMessageSchema>;

/** First message per field, for showing under inputs. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
