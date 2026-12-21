// Blog article shapes. The articles themselves live in the `articles` table.
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] };

export type ArticleSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateLabel: string;
  dateIso: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
};

export type Article = ArticleSummary & { body: ArticleBlock[] };
