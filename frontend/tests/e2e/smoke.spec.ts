import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/articles/",
  "/slides/",
  "/projects/",
  "/projects/nekometry",
  "/projects/kurashilab",
  "/projects/matharium",
  "/projects/personal-website",
  "/hobbies/",
  "/hobbies/splatoon/",
  "/hobbies/splatoon/gear/",
  "/hobbies/swimming/",
] as const;

test.describe("全公開ルートのスモークテスト", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`${route} がHTTP 200かつランタイムエラーなしで表示される`, async ({
      page,
    }) => {
      const pageErrors: Error[] = [];
      page.on("pageerror", (error) => {
        pageErrors.push(error);
      });

      const response = await page.goto(route, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status()).toBe(200);

      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.getByRole("alert")).toHaveCount(0);
      expect(pageErrors).toEqual([]);
    });
  }

  test("SplatoonページでXP/順位の切替がエラーなく動作する", async ({
    page,
  }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (error) => {
      pageErrors.push(error);
    });

    await page.goto("/hobbies/splatoon/");

    const rankButton = page.getByRole("button", { name: "順位" });
    const xpButton = page.getByRole("button", { name: "XP" });

    await expect(xpButton).toHaveAttribute("aria-pressed", "true");
    await rankButton.click();
    await expect(rankButton).toHaveAttribute("aria-pressed", "true");
    await xpButton.click();
    await expect(xpButton).toHaveAttribute("aria-pressed", "true");

    expect(pageErrors).toEqual([]);
  });

  test("モバイル表示で主要ページに横スクロールが発生しない", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of [
      "/",
      "/articles/",
      "/slides/",
      "/projects/",
      "/hobbies/",
    ]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(hasHorizontalOverflow, `${route} has horizontal overflow`).toBe(
        false,
      );
    }
  });
});
