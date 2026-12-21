import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarCheck,
  ClipboardCheck,
  MapPin,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import heroImg from "@/assets/hero.jpg.asset.json";
import { ArticleCard } from "@/components/site/ArticleCard";
import { PackageCards } from "@/components/site/PackageCards";
import { RequestForm } from "@/components/site/RequestForm";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { latestArticlesQuery } from "@/lib/articles.query";
import { districtsQuery } from "@/lib/districts.query";
import { toFa } from "@/lib/format";
import { packagesQuery } from "@/lib/packages.query";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const title = "سرایدار اشتراکی تهران | سرایداری حرفه‌ای، با هزینه‌ای اشتراکی";

export const Route = createFileRoute("/")({
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(packagesQuery),
      context.queryClient.ensureQueryData(districtsQuery),
      context.queryClient.ensureQueryData(latestArticlesQuery),
    ]),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: site.description },
      { property: "og:title", content: title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const benefits = [
  {
    icon: Wallet,
    title: "هزینه کمتر",
    text: "فقط هزینه ساعت‌هایی را می‌پردازید که ساختمان واقعاً به آن نیاز دارد؛ بدون حقوق تمام‌وقت و واحد سرایداری.",
  },
  {
    icon: CalendarCheck,
    title: "برنامه منظم",
    text: "روز و ساعت مراجعه از پیش مشخص است و در نبود یک نیرو، نیروی جایگزین همان برنامه را ادامه می‌دهد.",
  },
  {
    icon: ShieldCheck,
    title: "تیم قابل اعتماد",
    text: "نیروهای آموزش‌دیده با لباس فرم و تجهیزات کامل، زیر نظر سرپرست به ساختمان شما می‌آیند.",
  },
  {
    icon: ClipboardCheck,
    title: "گزارش شفاف",
    text: "کارهای انجام‌شده و موارد نیازمند رسیدگی، به‌طور منظم به مدیر ساختمان گزارش می‌شود.",
  },
];

const steps = [
  { title: "ثبت درخواست", text: "فرم درخواست مشاوره را پر کنید یا با ما تماس بگیرید." },
  { title: "بازدید و مشاوره", text: "کارشناس ما نیازهای ساختمان را بررسی و بسته مناسب را پیشنهاد می‌کند." },
  { title: "توافق و برنامه‌ریزی", text: "روزها و ساعت‌های مراجعه با هماهنگی مدیر ساختمان تعیین می‌شود." },
  { title: "شروع خدمات", text: "تیم خدماتی طبق برنامه کار را آغاز می‌کند و گزارش می‌دهد." },
];

function Index() {
  const { data: packages } = useSuspenseQuery(packagesQuery);
  const { data: districts } = useSuspenseQuery(districtsQuery);
  const { data: latest } = useSuspenseQuery(latestArticlesQuery);

  return (
    <>
      <section className="overflow-hidden bg-secondary">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-brand-strong">
              <span className="size-2 rounded-full bg-brand" />
              ویژه ساختمان‌های مسکونی تهران
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.4] sm:text-5xl sm:leading-[1.35]">
              سرایداری حرفه‌ای،
              <br />
              <span className="text-brand-strong">با هزینه‌ای اشتراکی</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-9 text-muted-foreground">
              خدمات نظافت و رسیدگی روزمره به ساختمان، بدون نیاز به استخدام سرایدار تمام‌وقت.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="xl">
                <Link to="/request">درخواست مشاوره</Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link to="/packages">مشاهده بسته‌ها</Link>
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -bottom-5 -left-5 hidden size-40 rounded-3xl bg-brand/40 sm:block" />
            <img
              src={heroImg.url}
              alt="نمای یک ساختمان مسکونی مدرن و مرتب در تهران"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
            />
            <div className="absolute bottom-6 right-6 flex max-w-[15rem] items-center gap-3 rounded-2xl bg-background/95 p-4 shadow-soft backdrop-blur-sm">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                <ClipboardCheck className="size-5" />
              </span>
              <p className="text-sm font-semibold leading-6">گزارش منظم وضعیت ساختمان به مدیر</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="چرا سرایدار اشتراکی؟"
            title="ساختمانی تمیز و منظم، با هزینه‌ای منطقی"
            description="چند ساختمان نزدیک به هم از خدمات برنامه‌ریزی‌شده یک تیم خدماتی استفاده می‌کنند."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                  <b.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{b.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-16 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="start"
              eyebrow="خدمات اصلی"
              title="هر آنچه مشاعات ساختمان نیاز دارد"
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-brand-strong"
            >
              مشاهده جزئیات خدمات
              <ArrowLeft className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="flex gap-4 rounded-2xl bg-background p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <s.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{s.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="بسته‌ها و قیمت‌ها"
            title="بسته‌ای متناسب با اندازه ساختمان شما"
            description="سه بسته خدماتی شفاف؛ هر زمان که بخواهید قابل تغییر است."
          />
          <div className="mt-14">
            <PackageCards packages={packages} />
          </div>
        </Container>
      </section>

      <section className="bg-panel py-16 text-panel-foreground sm:py-24">
        <Container>
          <SectionHeading
            tone="dark"
            eyebrow="مراحل شروع همکاری"
            title="در چهار قدم ساده شروع کنید"
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-panel-foreground/10 bg-panel-foreground/5 p-6"
              >
                <span className="grid size-11 place-items-center rounded-full bg-brand text-lg font-extrabold text-brand-foreground">
                  {toFa(i + 1)}
                </span>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-panel-foreground/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            align="start"
            eyebrow="مناطق تحت پوشش"
            title="در محله‌های مختلف تهران کنار شما هستیم"
            description="برای اینکه تیم خدماتی بین ساختمان‌های نزدیک به هم تقسیم شود، خدمات را محله به محله گسترش می‌دهیم. اگر محله شما در فهرست نیست، درخواست خود را ثبت کنید."
          />
          <ul className="flex flex-wrap gap-3">
            {districts.map((d) => (
              <li
                key={d}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium"
              >
                <MapPin className="size-4 text-brand-strong" />
                {d}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="request" className="scroll-mt-24 bg-secondary py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="start"
              eyebrow="ثبت درخواست"
              title="مشاوره رایگان برای ساختمان شما"
              description="مشخصات ساختمان را وارد کنید تا برای بررسی نیازها و پیشنهاد بسته مناسب با شما تماس بگیریم."
            />
          </div>
          <RequestForm packages={packages} districts={districts} />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="start"
              eyebrow="مجله ساختمان"
              title="آخرین مقالات"
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-brand-strong"
            >
              همه مقالات
              <ArrowLeft className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
