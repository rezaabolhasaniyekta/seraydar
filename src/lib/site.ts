// Business details shown across the site. Phone, WhatsApp and address are
// placeholders until the owner supplies the real ones: set the display text and
// the matching href, and every page updates.
export const site = {
  name: "سرایدار اشتراکی تهران",
  shortName: "سرایدار اشتراکی",
  tagline: "سرایداری حرفه‌ای، با هزینه‌ای اشتراکی",
  description:
    "خدمات نظافت و رسیدگی روزمره به ساختمان‌های مسکونی تهران، بدون نیاز به استخدام سرایدار تمام‌وقت.",
  phoneDisplay: "۰۲۱-XXXX XXXX",
  phoneHref: null as string | null,
  whatsappDisplay: "۰۹۱۲-XXX XXXX",
  whatsappHref: null as string | null,
  address: "تهران — نشانی دفتر به‌زودی اعلام می‌شود",
  hours: "شنبه تا پنجشنبه، ۸ صبح تا ۶ عصر",
} as const;

// Header shows mainNav; everything else sits under the «بیشتر» menu.
export const mainNav = [
  { to: "/", label: "خانه" },
  { to: "/services", label: "خدمات" },
  { to: "/packages", label: "بسته‌ها" },
  { to: "/login", label: "ورود مشتریان" },
  { to: "/contact", label: "تماس با ما" },
] as const;

export const moreNav = [
  { to: "/blog", label: "مجله ساختمان" },
  { to: "/about", label: "درباره ما" },
] as const;
