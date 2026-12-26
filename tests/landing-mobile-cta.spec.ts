import { expect, test } from "playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001";

test("휴대폰에서 헤더 시작 버튼은 앱으로 이동하고, 입력칸에 적은 글은 사업계획서 폼으로 이어진다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("https://app.docshunt.ai/**", (route) => route.fulfill({ contentType: "text/html", body: "app" }));
  await page.goto(`${baseUrl}/?utm_source=search-ad`);

  await page.getByRole("link", { name: "무료로 시작하기" }).first().click();
  await expect(page).toHaveURL(/^https:\/\/app\.docshunt\.ai\/\?/);
  expect(new URL(page.url()).searchParams.get("utm_source")).toBe("search-ad");
  expect(new URL(page.url()).searchParams.get("login")).toBe("1");

  await page.goto(`${baseUrl}/?utm_source=search-ad`);
  const input = page.locator("#landing-hero-line");
  await input.fill("매장 & 재고 관리 앱");
  await input.press("Enter");

  await expect(page).toHaveURL(/^https:\/\/app\.docshunt\.ai\/start\?/);
  const params = new URL(page.url()).searchParams;
  expect(params.get("mode")).toBe("basic");
  // The typed text travels in the hash, so it never reaches server logs.
  expect(new URLSearchParams(new URL(page.url()).hash.slice(1)).get("line")).toBe("매장 & 재고 관리 앱");
  expect(params.get("utm_source")).toBe("search-ad");
});

test("공고 페이지의 시작 버튼도 앱으로 이동한다", async ({ page }) => {
  await page.route("https://app.docshunt.ai/**", (route) => route.fulfill({ contentType: "text/html", body: "app" }));
  await page.goto(`${baseUrl}/companies`);
  await page.getByRole("link", { name: "무료로 시작하기" }).first().click();
  await expect(page).toHaveURL(/^https:\/\/app\.docshunt\.ai\/\?login=1/);
});

for (const width of [320, 360, 390, 768, 1440]) {
  test(`${width}px 홈은 옆으로 넘치지 않는다`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(baseUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
