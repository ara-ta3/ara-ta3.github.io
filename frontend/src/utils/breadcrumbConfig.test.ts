import { describe, expect, it } from "vitest";
import { getDynamicBreadcrumbConfig } from "@/utils/breadcrumbConfig";

describe("getDynamicBreadcrumbConfig", () => {
  it("静的ルートに対して正しいパンくず設定を返す", () => {
    expect(getDynamicBreadcrumbConfig("/")).toEqual({ name: "ホーム" });
    expect(getDynamicBreadcrumbConfig("/articles/")).toEqual({
      name: "記事一覧",
      parent: "/",
    });
    expect(getDynamicBreadcrumbConfig("/hobbies/splatoon/gear/")).toEqual({
      name: "ギアメモ",
      parent: "/hobbies/splatoon/",
    });
  });

  it("既知・未知のプロジェクト詳細ルートを解決する", () => {
    expect(getDynamicBreadcrumbConfig("/projects/nekometry")).toEqual({
      name: "Nekometry",
      parent: "/projects/",
    });
    expect(getDynamicBreadcrumbConfig("/projects/unknown-id")).toEqual({
      name: "個人開発詳細",
      parent: "/projects/",
    });
  });

  it("未定義ルートにはnullを返す", () => {
    expect(getDynamicBreadcrumbConfig("/unknown/route/")).toBeNull();
  });
});
