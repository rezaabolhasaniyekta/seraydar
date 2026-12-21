import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ArticleCard } from "@/components/site/ArticleCard";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container, PageHero } from "@/components/site/Section";
import { articlesQuery } from "@/lib/articles.query";
import { toFa } from "@/lib/format";

const title = "مجله ساختمان | سرایدار اشتراکی تهران";
const description =
  "مقاله‌های کاربردی درباره نظافت مشاعات، مدیریت هزینه‌ها و نگه‌داری ساختمان‌های مسکونی برای مدیران ساختمان و ساکنان.";

export const Route = createFileRoute("/blog/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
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
  component: BlogPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function BlogPage() {
  const { data: articles } = useSuspenseQuery(articlesQuery);
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHero
        eyebrow="مجله ساختمان"
        title="راهنماهای کاربردی برای ساختمانی بهتر"
        description="نکته‌ها و تجربه‌هایی برای مدیران ساختمان و ساکنان؛ از نظافت و نگه‌داری تا مدیریت هزینه‌ها."
      />

      <section className="py-14 sm:py-20">
        <Container>
          {featured ? (
            <article className="grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="aspect-[3/2] size-full object-cover"
              />
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-strong">
                    {featured.category}
                  </span>
                  <time dateTime={featured.dateIso}>{featured.dateLabel}</time>
                  <span>{toFa(featured.readMinutes)} دقیقه مطالعه</span>
                </div>
                <h2 className="mt-5 text-2xl font-bold leading-10">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: featured.slug }}
                    className="transition-colors hover:text-brand-strong"
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-8 text-muted-foreground">{featured.excerpt}</p>
                <Link
                  to="/blog/$slug"
                  params={{ slug: featured.slug }}
                  aria-label={`ادامه مطلب: ${featured.title}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold hover:text-brand-strong"
                >
                  ادامه مطلب
                  <ArrowLeft className="size-4" />
                </Link>
              </div>
            </article>
          ) : null}

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
