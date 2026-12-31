import { z } from "zod";
import articlesData from "@/domains/articles/articles.data.json";

export const articleSourceSchema = z.enum(["hatena", "zenn", "company"]);

const storedArticleSchema = z
  .object({
    title: z.string().min(1),
    link: z.url(),
    pubDate: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
      error: "Invalid pubDate string",
    }),
    contentSnippet: z.string().optional(),
    creator: z.string().optional(),
    source: articleSourceSchema,
    thumbnailUrl: z.string().optional(),
    bookmarkCount: z.number().int().nonnegative().optional(),
  })
  .transform((article) => ({
    ...article,
    pubDate: new Date(article.pubDate),
  }));

export type Article = z.output<typeof storedArticleSchema>;

export function parseArticles(raw: unknown): Article[] {
  return z
    .array(storedArticleSchema)
    .parse(raw)
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
}

// articles.data.json は scripts/fetch-articles.mts が生成する正本データ。
// ビルド時は外部 RSS / API へアクセスせず、この JSON を読み込む。
const STORED_ARTICLES: Article[] = parseArticles(articlesData);

export function fetchAllArticles(): Promise<Article[]> {
  return fetchAllArticlesWithLimit(10);
}

export function fetchAllArticlesWithLimit(limit: number): Promise<Article[]> {
  return Promise.resolve(STORED_ARTICLES.slice(0, limit));
}
