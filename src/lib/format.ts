const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Latin digits to Persian digits. */
export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
}

/** 7500000 -> "۷٬۵۰۰٬۰۰۰" */
export function formatToman(amount: number): string {
  const grouped = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  return toFa(grouped);
}

/** Persian-calendar date in Tehran time, e.g. «۲۵ آذر ۱۴۰۵». */
export function tehranDateLabel(iso: string): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Tehran",
  }).format(new Date(iso));
}

/** Gregorian YYYY-MM-DD in Tehran time, for <time dateTime>. */
export function tehranDateIso(iso: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(new Date(iso));
}
