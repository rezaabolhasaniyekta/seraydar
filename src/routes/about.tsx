import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, HeartHandshake, Leaf, Users } from "lucide-react";

import lobbyImg from "@/assets/lobby.jpg.asset.json";
import { Container, PageHero, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";

const title = "درباره ما | سرایدار اشتراکی تهران";
const description =
  "با مدل سرایداری اشتراکی، چند ساختمان نزدیک به هم از خدمات برنامه‌ریزی‌شده یک تیم خدماتی استفاده می‌کنند.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const values = [
  {
    icon: HeartHandshake,
    title: "تعهد و نظم",
    text: "برنامه‌ای که با مدیر ساختمان توافق می‌شود، برای ما یک قول است. سر ساعت می‌آییم و کار را کامل تحویل می‌دهیم.",
  },
  {
    icon: Eye,
    title: "شفافیت",
    text: "آنچه انجام شده و آنچه نیاز به رسیدگی دارد را بدون پرده‌پوشی به مدیر ساختمان گزارش می‌دهیم.",
  },
  {
    icon: Users,
    title: "احترام به ساکنان",
    text: "ساختمان شما خانه آدم‌هاست. آرامش، حریم خصوصی و امنیت ساکنان در اولویت رفتار تیم ماست.",
  },
  {
    icon: Leaf,
    title: "توجه به جزئیات",
    text: "تمیزی واقعی در گوشه‌ها و جزئیات دیده می‌شود؛ از دستگیره درها تا گلدان‌های لابی.",
  },
];

const model = [
  {
    title: "گروه‌بندی ساختمان‌های نزدیک",
    text: "ساختمان‌های یک محله در یک مسیر خدماتی قرار می‌گیرند تا زمان و هزینه رفت‌وآمد به حداقل برسد.",
  },
  {
    title: "برنامه اختصاصی هر ساختمان",
    text: "هر ساختمان روزها، ساعت‌ها و فهرست کارهای خودش را دارد که با مدیر ساختمان تنظیم می‌شود.",
  },
  {
    title: "نظارت و گزارش",
    text: "سرپرست تیم بر کیفیت کار نظارت می‌کند و گزارش مراجعه‌ها در اختیار مدیر ساختمان قرار می‌گیرد.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="درباره ما"
        title="مدیریت ساختمان را ساده‌تر می‌کنیم"
        description="سرایدار اشتراکی تهران برای ساختمان‌هایی ساخته شده که به رسیدگی منظم نیاز دارند، اما نه به یک سرایدار تمام‌وقت."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <img
            src={lobbyImg.url}
            alt="لابی روشن و تمیز یک ساختمان مسکونی"
            width={1536}
            height={1024}
            className="aspect-[3/2] w-full rounded-3xl object-cover shadow-soft"
          />
          <div>
            <SectionHeading align="start" eyebrow="داستان ما" title="چرا سرایداری اشتراکی؟" />
            <p className="mt-6 leading-9 text-muted-foreground">
              ما با هدف ساده‌تر کردن مدیریت ساختمان‌های مسکونی، خدمات نظافت و سرایداری را
              به‌صورت اشتراکی ارائه می‌کنیم. در این مدل، چند ساختمان نزدیک به هم از خدمات
              برنامه‌ریزی‌شده یک تیم خدماتی استفاده می‌کنند و بدون نیاز به استخدام سرایدار
              تمام‌وقت، از ساختمانی منظم و تمیز بهره‌مند می‌شوند.
            </p>
            <p className="mt-4 leading-9 text-muted-foreground">
              بسیاری از ساختمان‌های تهران نه فضای مناسبی برای اسکان سرایدار دارند و نه حجم
              کارشان به اندازه یک نیروی تمام‌وقت است. نتیجه معمولاً یا هزینه‌ای سنگین برای
              ساکنان است، یا مشاعاتی که کسی مسئول رسیدگی به آن نیست. مدل اشتراکی پاسخی ساده به
              همین مسئله است: خدمات حرفه‌ای، به اندازه نیاز.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="مدل کاری ما"
            title="سرایداری اشتراکی چگونه کار می‌کند؟"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {model.map((m) => (
              <div key={m.title} className="rounded-2xl bg-background p-7">
                <h3 className="text-lg font-bold">{m.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="ارزش‌های ما" title="آنچه به آن پایبندیم" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                  <v.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              ساختمان شما هم می‌تواند منظم‌تر باشد
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-8 text-primary-foreground/70">
              برای آشنایی بیشتر با مدل اشتراکی و بررسی شرایط ساختمانتان، درخواست مشاوره ثبت کنید.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="xl" variant="brand">
                <Link to="/request">درخواست مشاوره</Link>
              </Button>
              <Button asChild size="xl" variant="onDark">
                <Link to="/contact">تماس با ما</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
