import { expect, test } from "playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001";

test("모바일 무료 시작은 입력창에 초점을 주고 작성한 한 줄과 유입 경로를 앱에 전달한다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl + "/?utm_source=campaign");
  await page.route("https://app.docshunt.ai/start**", (route) => route.fulfill({ body: "app" }));
  await page.getByRole("link", { name: "무료로 시작하기" }).first().click();
  const line = page.locator("#landing-hero-line");
  await expect(line).toBeFocused();
  await line.fill("매장 & 재고");
  await line.press("Enter");
  await expect(page).toHaveURL(
    (url) =>
      url.pathname === "/start" &&
      url.searchParams.get("line") === "매장 & 재고" &&
      url.searchParams.get("utm_source") === "campaign" &&
      !url.searchParams.has("notice"),
  );
});

test("예시 칩은 소개문을 채우고 업로드 링크는 한 줄을 전송하지 않는다", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(baseUrl);
  await page.getByRole("button", { name: "작은 매장용 재고 관리 서비스" }).click();
  await expect(page.locator("#landing-hero-line")).toHaveValue(/^동네 소규모 매장이.+목표예요\.$/);
  await page.route("https://app.docshunt.ai/start**", (route) => route.fulfill({ body: "app" }));
  await page.getByRole("link", { name: "예전 사업계획서 올리기" }).click();
  await expect(page).toHaveURL(
    (url) => url.pathname === "/start" && url.searchParams.get("upload") === "1" && !url.searchParams.has("line"),
  );
});
