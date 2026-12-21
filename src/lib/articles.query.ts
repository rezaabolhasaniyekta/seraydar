import { queryOptions } from "@tanstack/react-query";

import { getArticle, getArticles } from "./articles.functions";

export const articlesQuery = queryOptions({
  queryKey: ["articles", "list"],
  queryFn: () => getArticles({ data: {} }),
  staleTime: 60_000,
});

export const latestArticlesQuery = queryOptions({
  queryKey: ["articles", "latest"],
  queryFn: () => getArticles({ data: { limit: 3 } }),
  staleTime: 60_000,
});

export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["articles", "detail", slug],
    queryFn: () => getArticle({ data: { slug } }),
    staleTime: 60_000,
  });
