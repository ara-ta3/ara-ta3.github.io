import {
  ARTICLE_SOURCES,
  tokyoYearMonthFormatter,
} from "@/domains/articles/constants";
import type {
  ArticleSource,
  MonthlyStat,
  SourceTotals,
  YearlyStat,
} from "@/domains/articles/types";
import type { Article } from "@/domains/articles/articles";

const createEmptyTotals = (): SourceTotals =>
  ARTICLE_SOURCES.reduce((acc, source) => {
    acc[source] = 0;
    return acc;
  }, {} as SourceTotals);

const incrementTotals = (totals: SourceTotals, source: ArticleSource) => {
  totals[source] += 1;
};

const sumTotals = (totals: SourceTotals): number =>
  ARTICLE_SOURCES.reduce((sum, source) => sum + totals[source], 0);

const getTokyoYearMonth = (date: Date) => {
  const parts = tokyoYearMonthFormatter.formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;

  if (!year || !month) {
    return { year: date.getFullYear(), month: date.getMonth() + 1 };
  }

  return { year: Number(year), month: Number(month) };
};

const buildMonthLabel = (year: number, month: number): string =>
  `${year}年${month.toString().padStart(2, "0")}月`;

export const buildYearlyStats = (articles: Article[]): YearlyStat[] => {
  const yearlyMap = new Map<number, SourceTotals>();

  articles.forEach((article) => {
    const { year } = getTokyoYearMonth(article.pubDate);
    const totals = yearlyMap.get(year) ?? createEmptyTotals();
    incrementTotals(totals, article.source);
    yearlyMap.set(year, totals);
  });

  return Array.from(yearlyMap.entries())
    .map(([year, totals]) => ({
      year,
      totals,
      sum: sumTotals(totals),
    }))
    .sort((a, b) => b.year - a.year);
};

export const buildMonthlyStats = (
  articles: Article[],
  options: { months?: number } = {},
): MonthlyStat[] => {
  const { months = 12 } = options;
  const monthlyMap = new Map<
    string,
    { year: number; month: number; label: string; totals: SourceTotals }
  >();

  articles.forEach((article) => {
    const { year, month } = getTokyoYearMonth(article.pubDate);
    const key = `${year}-${month}`;
    const label = buildMonthLabel(year, month);

    let entry = monthlyMap.get(key);
    if (!entry) {
      entry = {
        year,
        month,
        label,
        totals: createEmptyTotals(),
      };
      monthlyMap.set(key, entry);
    }

    incrementTotals(entry.totals, article.source);
  });

  const entries = Array.from(monthlyMap.values()).sort((a, b) => {
    if (a.year === b.year) {
      return a.month - b.month;
    }
    return a.year - b.year;
  });

  const firstEntry = entries[0];
  const lastEntry = entries[entries.length - 1];
  if (!firstEntry || !lastEntry) {
    return [];
  }

  const filledStats: MonthlyStat[] = [];

  let currentYear = firstEntry.year;
  let currentMonth = firstEntry.month;

  while (
    currentYear < lastEntry.year ||
    (currentYear === lastEntry.year && currentMonth <= lastEntry.month)
  ) {
    const key = `${currentYear}-${currentMonth}`;
    const totals = monthlyMap.get(key)?.totals ?? createEmptyTotals();

    filledStats.push({
      year: currentYear,
      month: currentMonth,
      label: buildMonthLabel(currentYear, currentMonth),
      totals,
      sum: sumTotals(totals),
    });

    if (currentMonth === 12) {
      currentYear += 1;
      currentMonth = 1;
    } else {
      currentMonth += 1;
    }
  }

  return months > 0 ? filledStats.slice(-months) : filledStats;
};

export const buildArticleStats = (
  articles: Article[],
  options: { monthlyMonths?: number } = {},
) => {
  const { monthlyMonths } = options;

  return {
    yearlyStats: buildYearlyStats(articles),
    monthlyStats: buildMonthlyStats(articles, { months: monthlyMonths }),
  };
};
