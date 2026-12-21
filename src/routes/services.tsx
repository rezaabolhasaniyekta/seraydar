import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import stairsImg from "@/assets/stairs.jpg.asset.json";
import { Container, PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";

const title = "خدمات ما | سرایدار اشتراکی تهران";
const description =
  "نظافت راه‌پله و مشاعات، نظافت لابی، جمع‌آوری زباله، رسیدگی روزمره به ساختمان و گزارش وضعیت به مدیر ساختمان.";

export const Route = createFileRoute("/services")({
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
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="خدمات ما"
        title="رسیدگی کامل به مشاعات ساختمان، طبق برنامه"
        description="همه کارهایی که یک سرایدار خوب انجام می‌دهد؛ با برنامه مشخص، نیروی آموزش‌دیده و گزارش منظم."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.title} className="rounded-3xl border border-border bg-card p-7 sm:p-8">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                <s.icon className="size-6" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{s.title}</h2>
              <p className="mt-2 leading-8 text-muted-foreground">{s.summary}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {s.details.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <Check className="mt-1.5 size-4 shrink-0 text-brand-strong" strokeWidth={3} />
                    <span className="leading-7">{d}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="grid overflow-hidden rounded-3xl bg-primary text-primary-foreground md:grid-cols-2">
            <div className="p-8 sm:p-12">
              <h2 className="text-2xl font-bold sm:text-3xl">خدمت مورد نیازتان را پیدا نکردید؟</h2>
              <p className="mt-4 leading-8 text-primary-foreground/70">
                هر ساختمان شرایط خودش را دارد. نیازهایتان را با ما در میان بگذارید تا برنامه‌ای
                متناسب با ساختمان شما پیشنهاد دهیم.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="xl" variant="brand">
                  <Link to="/request">درخواست مشاوره</Link>
                </Button>
                <Button asChild size="xl" variant="onDark">
                  <Link to="/packages">مشاهده بسته‌ها</Link>
                </Button>
              </div>
            </div>
            <img
              src={stairsImg.url}
              alt="نیروی خدمات در حال نظافت راه‌پله ساختمان"
              loading="lazy"
              className="h-64 w-full object-cover md:h-full"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
