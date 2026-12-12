import { expect, test } from "playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001";
const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://docshunt.ai";
const redesign = process.env.NEXT_PUBLIC_LANDING_REDESIGN === "true";

for (const javaScriptEnabled of [false, true]) {
  test.describe(javaScriptEnabled ? "JS 사용" : "JS 끔", () => {
    test.use({ javaScriptEnabled });

    test("목록에서 연 공고는 현재 플래그에 맞는 본문과 앱 진입을 제공한다", async ({ page }) => {
      await page.goto(baseUrl + (redesign ? "/support-programs?status=open" : "/support-programs"));
      await expect(page.getByRole("heading", { level: 1, name: "지원사업 공고" })).toBeVisible();
      const target = await page.locator('a[href^="/support-programs/"]').first().getAttribute("href");
      expect(target).toBeTruthy();
      const detail = new URL(target!, baseUrl);
      detail.searchParams.set("utm_source", "notice-test");
      await page.goto(detail.href);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new URL(detail.pathname, siteOrigin).href);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S+/);

      const field = page.getByRole("textbox", { name: "이 공고에 쓸 사업을 한 줄로 적기" });
      if (!redesign) {
        await expect(page.getByRole("link", { name: "독스헌트 무료로 시작하기", exact: true })).toBeVisible();
        await expect(page.getByRole("link", { name: "원문 공고 보기", exact: true })).toBeVisible();
        await expect(page.getByRole("heading", { name: "이 공고 사업계획서에서 묻는 것" })).toHaveCount(0);
        await expect(field).toHaveCount(0);
        return;
      }
      await expect(page.locator(".support-program-facts").getByRole("link", { name: /보기$/ })).toBeVisible();
      const notice = decodeURIComponent(detail.pathname.split("/").pop()!);
      const upload = new URL((await page.getByRole("link", { name: "예전 사업계획서 올리기" }).getAttribute("href"))!);
      expect(upload.searchParams.get("notice")).toBe(notice);
      expect(upload.searchParams.get("upload")).toBe("1");
      expect(upload.searchParams.get("utm_source")).toBe("notice-test");
      expect(upload.searchParams.has("mode")).toBe(false);
      await page.setViewportSize({ width: 390, height: 844 });
      await field.fill("사업 소개 ".repeat(80));
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
      const dock = await page.getByRole("complementary", { name: "이 공고로 사업계획서 시작하기" }).boundingBox();
      const footer = await page.getByRole("contentinfo").boundingBox();
      expect(dock!.x).toBe(16);
      expect(dock!.y + dock!.height).toBe(844 - 16);
      expect(footer!.y + footer!.height).toBeLessThan(dock!.y);
      await field.fill("재고 관리 & 발주");
      await page.route(`${upload.origin}/start**`, (route) => route.fulfill({ body: "app" }));
      await page.getByRole("button", { name: "이 공고 양식으로 초안 만들기" }).click();
      await expect(page).toHaveURL((url) => url.pathname === "/start");
      const params = new URL(page.url()).searchParams;
      expect(params.get("notice")).toBe(notice);
      expect(params.get("line")).toBe("재고 관리 & 발주");
      expect(params.get("utm_source")).toBe("notice-test");
      expect(params.has("mode")).toBe(false);
    });
  });
}

test("마감 공고 띠는 개편을 켰을 때만 시안 색으로 표시된다", async ({ page }) => {
  // WebLandNoticeClosed 대조에 사용한 마감 공고. 최신 목록의 정렬에 의존하지 않는다.
  await page.goto(baseUrl + "/support-programs/cf801245-b25e-588a-66d5-ce0268cbf887");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const dock = page.getByRole("complementary", { name: "마감된 공고", exact: true });
  if (!redesign) {
    await expect(page.getByText("접수 마감", { exact: true })).toBeVisible();
    await expect(dock).toHaveCount(0);
    return;
  }
  await expect(dock).toBeVisible();
  await expect(dock).toHaveCSS("color", "rgb(37, 38, 44)");
  await expect(dock.getByText("마감된 공고예요")).toHaveCSS("color", "rgb(25, 31, 40)");
  await expect(dock.getByRole("link", { name: "모집 중인 공고 보기" })).toHaveCSS("color", "rgb(25, 31, 40)");
});
