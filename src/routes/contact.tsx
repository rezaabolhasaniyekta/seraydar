import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Building, Clock, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container, PageHero } from "@/components/site/Section";
import { districtsQuery } from "@/lib/districts.query";
import { site } from "@/lib/site";

const title = "تماس با ما | سرایدار اشتراکی تهران";
const description =
  "راه‌های ارتباط با سرایدار اشتراکی تهران: تماس تلفنی، واتساپ و فرم تماس. محدوده فعالیت و ساعات پاسخ‌گویی.";

export const Route = createFileRoute("/contact")({
  loader: ({ context }) => context.queryClient.ensureQueryData(districtsQuery),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
  ltr,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string | null;
  ltr?: boolean;
}) {
  const text = (
    <span dir={ltr ? "ltr" : undefined} className="font-semibold">
      {value}
    </span>
  );
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-strong">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        {href ? (
          <a href={href} className="hover:text-brand-strong">
            {text}
          </a>
        ) : (
          text
        )}
      </div>
    </li>
  );
}

function ContactPage() {
  const { data: districts } = useSuspenseQuery(districtsQuery);

  return (
    <>
      <PageHero
        eyebrow="تماس با ما"
        title="با ما در ارتباط باشید"
        description="برای پرسش درباره خدمات، هماهنگی بازدید یا هر موضوع دیگری، از یکی از راه‌های زیر با ما تماس بگیرید."
      />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-7 sm:p-8">
              <h2 className="text-xl font-bold">راه‌های ارتباطی</h2>
              <ul className="mt-6 space-y-5">
                <InfoRow
                  icon={Phone}
                  label="تلفن تماس"
                  value={site.phoneDisplay}
                  href={site.phoneHref}
                  ltr
                />
                <InfoRow
                  icon={MessageCircle}
                  label="واتساپ"
                  value={site.whatsappDisplay}
                  href={site.whatsappHref}
                  ltr
                />
                <InfoRow icon={Clock} label="ساعات پاسخ‌گویی" value={site.hours} />
                <InfoRow icon={MapPin} label="نشانی" value={site.address} />
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-card p-7 sm:p-8">
              <h2 className="text-xl font-bold">محدوده فعالیت</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                در حال حاضر در این محله‌های تهران خدمات ارائه می‌کنیم. اگر محله شما در فهرست
                نیست، پیام بگذارید تا امکان ارائه خدمات را بررسی کنیم.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {districts.map((d) => (
                  <li
                    key={d}
                    className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-panel p-7 text-panel-foreground sm:p-8">
              <div className="flex items-center gap-3">
                <Building className="size-5 text-brand" />
                <h2 className="text-xl font-bold">اطلاعات شرکت</h2>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-panel-foreground/60">نام</dt>
                  <dd className="font-medium">{site.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-panel-foreground/60">زمینه فعالیت</dt>
                  <dd className="font-medium">خدمات نظافت و سرایداری اشتراکی</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-panel-foreground/60">محدوده خدمات</dt>
                  <dd className="font-medium">شهر تهران</dd>
                </div>
              </dl>
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-xl font-bold">فرم تماس</h2>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
