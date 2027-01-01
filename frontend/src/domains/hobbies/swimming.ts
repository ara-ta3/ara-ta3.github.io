import { z } from "zod";

const isoDateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day) return false;
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Invalid calendar date");

export const swimmingRecordSchema = z.object({
  id: z.string().min(1),
  date: isoDateStringSchema,
  distanceMeters: z.number().nonnegative(),
  note: z.string(),
});

export const swimmingRaceResultSchema = z.object({
  id: z.string().min(1),
  date: isoDateStringSchema.optional(),
  meetName: z.string().optional(),
  event: z.string().min(1),
  timeSeconds: z.number().positive(),
});

export const swimmingRecordsDataSchema = z.object({
  records: z.array(swimmingRecordSchema),
  raceResults: z.array(swimmingRaceResultSchema),
});

export type SwimmingRecord = z.infer<typeof swimmingRecordSchema>;
export type SwimmingRaceResult = z.infer<typeof swimmingRaceResultSchema>;
export type SwimmingRecordsData = z.infer<typeof swimmingRecordsDataSchema>;

export const parseSwimmingRecordsData = (raw: unknown): SwimmingRecordsData =>
  swimmingRecordsDataSchema.parse(raw);

export type SwimmingMonthSummary = {
  year: number;
  month: number;
  distanceMeters: number;
  recordCount: number;
};

export type SwimmingYearSummary = {
  year: number;
  distanceMeters: number;
  recordCount: number;
  months: SwimmingMonthSummary[];
};

export type SwimmingSummary = {
  allTimeMeters: number;
  yearly: SwimmingYearSummary[];
};

const getYearMonth = (date: string): { year: number; month: number } => ({
  year: Number(date.slice(0, 4)),
  month: Number(date.slice(5, 7)),
});

export const buildSwimmingSummary = (
  records: readonly SwimmingRecord[],
): SwimmingSummary => {
  const monthlySummaries = new Map<string, SwimmingMonthSummary>();

  records.forEach((record) => {
    const { year, month } = getYearMonth(record.date);
    const key = `${year}-${month}`;
    const summary = monthlySummaries.get(key) ?? {
      year,
      month,
      distanceMeters: 0,
      recordCount: 0,
    };

    summary.distanceMeters += record.distanceMeters;
    summary.recordCount += 1;
    monthlySummaries.set(key, summary);
  });

  const yearlySummaries = new Map<number, SwimmingYearSummary>();
  monthlySummaries.forEach((monthSummary) => {
    const yearSummary = yearlySummaries.get(monthSummary.year) ?? {
      year: monthSummary.year,
      distanceMeters: 0,
      recordCount: 0,
      months: [],
    };

    yearSummary.distanceMeters += monthSummary.distanceMeters;
    yearSummary.recordCount += monthSummary.recordCount;
    yearSummary.months.push(monthSummary);
    yearlySummaries.set(monthSummary.year, yearSummary);
  });

  return {
    allTimeMeters: records.reduce(
      (total, record) => total + record.distanceMeters,
      0,
    ),
    yearly: [...yearlySummaries.values()]
      .map((yearSummary) => ({
        ...yearSummary,
        months: [...yearSummary.months].sort(
          (left, right) => right.month - left.month,
        ),
      }))
      .sort((left, right) => right.year - left.year),
  };
};

export const formatSwimmingDistance = (distanceMeters: number): string =>
  `${distanceMeters.toLocaleString("ja-JP")} m`;

export const formatSwimmingDate = (date: string): string =>
  new Date(`${date}T00:00:00`).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });

export const formatSwimmingMonth = (month: number): string => `${month}月`;
