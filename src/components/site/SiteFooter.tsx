import { Link } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { mainNav, moreNav, site } from "@/lib/site";

import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-panel text-panel-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="size-10 rounded-2xl ring-1 ring-panel-foreground/20" />
            <span className="text-lg font-bold">{site.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-panel-foreground/70">
            {site.description}
          </p>
        </div>

        <nav aria-label="پیوندهای پایین صفحه">
          <h2 className="text-sm font-semibold text-brand">دسترسی سریع</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm md:grid-cols-1">
            {[...mainNav, ...moreNav].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-panel-foreground/75 transition-colors hover:text-panel-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-brand">تماس با ما</h2>
          <ul className="mt-4 space-y-3 text-sm text-panel-foreground/75">
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-brand" />
              <span dir="ltr">{site.phoneDisplay}</span>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle className="size-4 shrink-0 text-brand" />
              <span>
                واتساپ: <span dir="ltr">{site.whatsappDisplay}</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-4 shrink-0 text-brand" />
              <span>{site.hours}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-brand" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-panel-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-panel-foreground/60 sm:px-6">
          © ۱۴۰۵ {site.name}. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
