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

export const navItems = [
  { to: "/", label: "صفحه اصلی" },
  { to: "/services", label: "خدمات ما" },
  { to: "/packages", label: "بسته‌ها و قیمت‌ها" },
  { to: "/about", label: "درباره ما" },
  { to: "/blog", label: "مجله ساختمان" },
  { to: "/contact", label: "تماس با ما" },
] as const;

export const districts = [
  "سعادت‌آباد",
  "شهرک غرب",
  "ونک",
  "یوسف‌آباد",
  "پونک",
  "جنت‌آباد",
  "صادقیه",
  "گیشا",
  "پاسداران",
  "نیاوران",
  "تهرانپارس",
  "نارمک",
] as const;
