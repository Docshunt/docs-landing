import { expect, test } from "playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001";
const redesign = process.env.NEXT_PUBLIC_LANDING_REDESIGN === "true";

test("입력 없이 메인·모집·마감 공고를 열어도 페이지마다 방문을 한 번 기록한다", async ({ page }) => {
  const events: object[] = [];
  await page.exposeFunction("recordLandingView", (event: object) => events.push(event));
  await page.addInitScript(() => {
    const browser = window as Window & { recordLandingView?: (properties: object) => void };
    Object.assign(window, {
      posthog: {
        __SV: 1,
        init() {},
        capture(name: string, properties: object) {
          if (name === "landing_redesign_viewed") browser.recordLandingView?.(properties);
        },
      },
    });
  });
  await page.goto(baseUrl);
  const expected: object[] = [{ placement: "main", web_redesign: redesign }];
  await expect.poll(() => events).toEqual(expected);
  for (const status of ["open", "closed"]) {
    await page.goto(baseUrl + "/support-programs?status=" + status);
    const link = page.locator('a[href^="/support-programs/"]').first();
    const href = await link.getAttribute("href");
    await link.click();
    expected.push({ placement: "notice", sourceId: decodeURIComponent(href!.split("/").pop()!), web_redesign: redesign });
    await expect.poll(() => events).toEqual(expected);
  }
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
  await expect.poll(() => events).toEqual([...expected, expected.at(-1)]);
});
