import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArticleCard } from "@/components/site/ArticleCard";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { Container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { articleQuery, articlesQuery } from "@/lib/articles.query";
import { toFa } from "@/lib/format";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params, context }) => {
    const [article] = await Promise.all([
      context.queryClient.ensureQueryData(articleQuery(params.slug)),
      context.queryClient.ensureQueryData(articlesQuery),
    ]);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "مقاله پیدا نشد | سرایدار اشتراکی تهران" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { article } = loaderData;
    const title = `${article.title} | مجله ساختمان`;
    return {
      meta: [
        { title },
        { name: "description", content: article.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: article.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ArticlePage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  const { data: articles } = useSuspenseQuery(articlesQuery);
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <article>
        <header className="border-b border-border bg-secondary">
          <Container className="max-w-3xl py-12 sm:py-16">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowRight className="size-4" />
              مجله ساختمان
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-strong">
                {article.category}
              </span>
              <time dateTime={article.dateIso}>{article.dateLabel}</time>
              <span>{toFa(article.readMinutes)} دقیقه مطالعه</span>
            </div>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.6] sm:text-4xl sm:leading-[1.6]">
              {article.title}
            </h1>
            <p className="mt-5 text-lg leading-9 text-muted-foreground">{article.excerpt}</p>
          </Container>
        </header>

        <Container className="max-w-3xl py-10 sm:py-14">
          <img
            src={article.image}
            alt={article.imageAlt}
            width={1536}
            height={1024}
            fetchPriority="high"
            className="aspect-[3/2] w-full rounded-3xl object-cover"
          />
          <div className="mt-10 space-y-5 text-[1.05rem] leading-9">
            {article.body.map((block, i) => {
              if (block.type === "h") {
                return (
                  <h2 key={i} className="pt-4 text-xl font-bold sm:text-2xl">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-2 pr-5">
                    {block.items.map((item) => (
                      <li key={item} className="list-disc marker:text-brand-strong">
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-foreground/85">
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl bg-panel p-8 text-panel-foreground sm:p-10">
            <h2 className="text-xl font-bold">رسیدگی به ساختمان را به ما بسپارید</h2>
            <p className="mt-3 leading-8 text-panel-foreground/70">
              برای بررسی نیازهای ساختمان و انتخاب بسته مناسب، درخواست مشاوره ثبت کنید.
            </p>
            <Button asChild size="xl" variant="brand" className="mt-6">
              <Link to="/request">درخواست مشاوره</Link>
            </Button>
          </div>
        </Container>
      </article>

      <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold">مقالات دیگر</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
