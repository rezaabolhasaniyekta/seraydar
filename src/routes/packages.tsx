import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { PackageCards } from "@/components/site/PackageCards";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container, PageHero, SectionHeading } from "@/components/site/Section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { packagesQuery } from "@/lib/packages.query";

const title = "بسته‌ها و قیمت‌ها | سرایدار اشتراکی تهران";
const description =
  "بسته اقتصادی، استاندارد و ویژه سرایداری اشتراکی را مقایسه کنید و بسته مناسب ساختمان خود را انتخاب کنید.";

export const Route = createFileRoute("/packages")({
  loader: ({ context }) => context.queryClient.ensureQueryData(packagesQuery),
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
  component: PackagesPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const faqs = [
  {
    q: "قیمت نهایی چگونه مشخص می‌شود؟",
    a: "قیمت‌های این صفحه مبنای محاسبه هستند. مبلغ نهایی پس از بازدید و با توجه به تعداد واحدها، متراژ مشاعات و برنامه مراجعه با مدیر ساختمان توافق می‌شود.",
  },
  {
    q: "آیا می‌توانیم بسته را بعداً تغییر دهیم؟",
    a: "بله. اگر نیاز ساختمان بیشتر یا کمتر شد، می‌توانید بسته خود را ارتقا دهید یا به بسته سبک‌تری تغییر دهید.",
  },
  {
    q: "مواد شوینده و تجهیزات با چه کسی است؟",
    a: "این موضوع در جلسه مشاوره و متناسب با شرایط ساختمان مشخص و در توافق‌نامه ثبت می‌شود.",
  },
  {
    q: "اگر نیروی خدمات در روز مقرر نتواند بیاید چه می‌شود؟",
    a: "مزیت مدل اشتراکی همین است: برنامه ساختمان به یک فرد وابسته نیست و نیروی جایگزین همان برنامه را ادامه می‌دهد.",
  },
];

function PackagesPage() {
  const { data: packages } = useSuspenseQuery(packagesQuery);

  return (
    <>
      <PageHero
        eyebrow="بسته‌ها و قیمت‌ها"
        title="سه بسته شفاف برای ساختمان‌های مختلف"
        description="بسته‌ها را کنار هم مقایسه کنید و بسته‌ای را که با اندازه و نیاز ساختمان شما هماهنگ است انتخاب کنید."
      />

      <section className="py-16 sm:py-24">
        <Container>
          <PackageCards packages={packages} />
          <p className="mt-10 text-center text-sm text-muted-foreground">
            قیمت‌ها ماهانه و به تومان است و پس از بازدید از ساختمان نهایی می‌شود.
          </p>
        </Container>
      </section>

      <section className="bg-secondary py-16 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="پرسش‌های پرتکرار" title="پیش از انتخاب بسته" />
          <Accordion type="single" collapsible className="mt-10 rounded-2xl bg-background px-6">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-right text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="leading-8 text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-10 text-center">
            <Button asChild size="xl">
              <Link to="/request">درخواست مشاوره</Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
