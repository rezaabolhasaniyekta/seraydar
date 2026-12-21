import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import type { ArticleSummary } from "@/lib/articles";
import { toFa } from "@/lib/format";

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-soft">
      <Link
        to="/blog/$slug"
        params={{ slug: article.slug }}
        className="block aspect-[3/2] overflow-hidden bg-muted"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-strong">
            {article.category}
          </span>
          <time dateTime={article.dateIso}>{article.dateLabel}</time>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-8">
          <Link
            to="/blog/$slug"
            params={{ slug: article.slug }}
            className="transition-colors hover:text-brand-strong"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>
        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{toFa(article.readMinutes)} دقیقه مطالعه</span>
          <Link
            to="/blog/$slug"
            params={{ slug: article.slug }}
            className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-brand-strong"
            aria-label={`ادامه مطلب: ${article.title}`}
          >
            ادامه مطلب
            <ArrowLeft className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
