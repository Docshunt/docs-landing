import { expect, test } from "playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001";

test.use({ javaScriptEnabled: false });

test("renders crawlable support program links and detail metadata without client fetch", async ({ page }) => {
  await page.goto(`${baseUrl}/support-programs`);

  await expect(page.getByRole("heading", { level: 1, name: "지원사업 공고" })).toBeVisible();
  const firstLink = page.locator('a[href^="/support-programs/"]').first();
  await expect(firstLink).toBeVisible();

  await firstLink.click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\/docshunt\.ai\/support-programs\//);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S+/);
  await expect(page.locator(".support-program-facts").getByRole("link", { name: /보기$/ })).toBeVisible();
});

test("공고 입력은 자바스크립트 없이도 공고 ID와 한 줄을 앱으로 넘긴다", async ({ page }) => {
  await page.goto(baseUrl + "/support-programs");
  await page.locator('a[href^="/support-programs/"]').first().click();
  const notice = decodeURIComponent(new URL(page.url()).pathname.split("/").pop()!);
  const field = page.getByRole("textbox", { name: "이 공고에 쓸 사업을 한 줄로 적기" });
  await field.fill("재고 관리 & 발주");
  await expect(page.getByRole("link", { name: "예전 사업계획서 올리기" })).toHaveAttribute("href", /\/start\?notice=.+&upload=1$/);
  await page.route("https://app.docshunt.ai/start**", (route) => route.fulfill({ body: "app" }));
  await page.getByRole("button", { name: "이 공고 양식으로 초안 만들기" }).click();
  await expect(page).toHaveURL(
    (url) => url.pathname === "/start" && url.searchParams.get("notice") === notice && url.searchParams.get("line") === "재고 관리 & 발주",
  );
});
