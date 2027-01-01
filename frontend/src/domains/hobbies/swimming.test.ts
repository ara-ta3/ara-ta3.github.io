import { describe, expect, it } from "vitest";
import {
  buildSwimmingSummary,
  formatSwimmingDate,
  formatSwimmingDistance,
  formatSwimmingMonth,
  parseSwimmingRecordsData,
} from "@/domains/hobbies/swimming";

describe("swimming domain", () => {
  it("parseSwimmingRecordsData は妥当な記録データを受け入れる", () => {
    const data = parseSwimmingRecordsData({
      records: [
        {
          id: "2026-03-01",
          date: "2026-03-01",
          distanceMeters: 1200,
          note: "クロール中心",
        },
      ],
      raceResults: [
        {
          id: "race-1",
          date: "2026-03-15",
          event: "50m 自由形",
          timeSeconds: 45.2,
        },
      ],
    });

    expect(data.records).toHaveLength(1);
    expect(data.raceResults).toHaveLength(1);
  });

  it("存在しないカレンダー日付や負の距離を拒否する", () => {
    expect(() =>
      parseSwimmingRecordsData({
        records: [
          {
            id: "invalid-date",
            date: "2026-02-30",
            distanceMeters: 1000,
            note: "",
          },
        ],
        raceResults: [],
      }),
    ).toThrow();

    expect(() =>
      parseSwimmingRecordsData({
        records: [
          {
            id: "negative-distance",
            date: "2026-03-01",
            distanceMeters: -100,
            note: "",
          },
        ],
        raceResults: [],
      }),
    ).toThrow();
  });

  it("buildSwimmingSummary は年別・月別に集計して降順で返す", () => {
    const summary = buildSwimmingSummary([
      { id: "1", date: "2025-12-10", distanceMeters: 1000, note: "" },
      { id: "2", date: "2026-01-05", distanceMeters: 1200, note: "" },
      { id: "3", date: "2026-01-20", distanceMeters: 800, note: "" },
      { id: "4", date: "2026-03-01", distanceMeters: 1500, note: "" },
    ]);

    expect(summary.allTimeMeters).toBe(4500);
    expect(summary.yearly.map((y) => y.year)).toEqual([2026, 2025]);
    expect(summary.yearly[0]).toEqual({
      year: 2026,
      distanceMeters: 3500,
      recordCount: 3,
      months: [
        { year: 2026, month: 3, distanceMeters: 1500, recordCount: 1 },
        { year: 2026, month: 1, distanceMeters: 2000, recordCount: 2 },
      ],
    });
  });

  it("距離・日付・月のフォーマッタが期待通り整形する", () => {
    expect(formatSwimmingDistance(1250)).toBe("1,250 m");
    expect(formatSwimmingMonth(3)).toBe("3月");
    expect(formatSwimmingDate("2026-03-01")).toContain("2026年3月1日");
  });
});
