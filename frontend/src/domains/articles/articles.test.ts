import { describe, expect, it } from "vitest";
import {
  fetchAllArticles,
  fetchAllArticlesWithLimit,
  parseArticles,
} from "@/domains/articles/articles";

describe("articles domain", () => {
  it("parseArticles は記事を検証して公開日降順で返す", () => {
    const parsed = parseArticles([
      {
        title: "Older",
        link: "https://example.com/old",
        pubDate: "2025-01-01T00:00:00Z",
        source: "zenn",
      },
      {
        title: "Newer",
        link: "https://example.com/new",
        pubDate: "2026-05-01T00:00:00Z",
        source: "hatena",
        bookmarkCount: 12,
      },
    ]);

    expect(parsed.map((article) => article.title)).toEqual(["Newer", "Older"]);
    expect(parsed[0]?.pubDate).toBeInstanceOf(Date);
    expect(parsed[0]?.bookmarkCount).toBe(12);
  });

  it("不正な pubDate・URL・source を拒否する", () => {
    expect(() =>
      parseArticles([
        {
          title: "Bad date",
          link: "https://example.com/bad",
          pubDate: "not-a-date",
          source: "zenn",
        },
      ]),
    ).toThrow();

    expect(() =>
      parseArticles([
        {
          title: "Bad url",
          link: "not-a-url",
          pubDate: "2026-01-01T00:00:00Z",
          source: "zenn",
        },
      ]),
    ).toThrow();

    expect(() =>
      parseArticles([
        {
          title: "Bad source",
          link: "https://example.com/bad-source",
          pubDate: "2026-01-01T00:00:00Z",
          source: "unknown",
        },
      ]),
    ).toThrow();
  });

  it("fetchAllArticles / fetchAllArticlesWithLimit が上限件数を守る", async () => {
    const defaultArticles = await fetchAllArticles();
    expect(defaultArticles.length).toBeLessThanOrEqual(10);

    const limited = await fetchAllArticlesWithLimit(3);
    expect(limited).toHaveLength(3);
  });
});
