import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

import type { Article, ArticleBlock, ArticleSummary } from "./articles";
import { tehranDateIso, tehranDateLabel } from "./format";

const SUMMARY_COLUMNS =
  "slug, title, excerpt, category, published_at, read_minutes, image_url, image_alt";

type SummaryRow = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  published_at: string;
  read_minutes: number;
  image_url: string;
  image_alt: string;
};

const blockSchema = z.union([
  z.object({ type: z.literal("p"), text: z.string() }),
  z.object({ type: z.literal("h"), text: z.string() }),
  z.object({ type: z.literal("ul"), items: z.array(z.string()) }),
]);

function toSummary(row: SummaryRow): ArticleSummary {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    dateLabel: tehranDateLabel(row.published_at),
    dateIso: tehranDateIso(row.published_at),
    readMinutes: row.read_minutes,
    image: row.image_url,
    imageAlt: row.image_alt,
  };
}

// Newest first. `limit` keeps the home page to the latest few.
export const getArticles = createServerFn({ method: "GET" })
  .inputValidator((d) =>
    z.object({ limit: z.number().int().min(1).max(100).default(100) }).parse(d ?? {}),
  )
  .handler(async ({ data }): Promise<ArticleSummary[]> => {
    const { data: rows, error } = await supabase
      .from("articles")
      .select(SUMMARY_COLUMNS)
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .order("slug", { ascending: true })
      .limit(data.limit);
    if (error) {
      console.error("articles read failed:", error.message);
      return [];
    }
    return rows.map(toSummary);
  });

export const getArticle = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1).max(150) }).parse(d))
  .handler(async ({ data }): Promise<Article | null> => {
    const { data: row, error } = await supabase
      .from("articles")
      .select(`${SUMMARY_COLUMNS}, body`)
      .eq("is_published", true)
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) {
      console.error("article read failed:", error.message);
      throw new Error("مقاله بارگذاری نشد.");
    }
    if (!row) return null;
    const blocks = z.array(blockSchema).safeParse(row.body);
    const body: ArticleBlock[] = blocks.success ? blocks.data : [];
    return { ...toSummary(row), body };
  });
