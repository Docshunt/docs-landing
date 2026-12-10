import { expect, test } from "playwright/test";

const baseUrl = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3001";

const appOrigin = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.docshunt.ai";
const redesign = process.env.NEXT_PUBLIC_LANDING_REDESIGN === "true";

test("기본 모바일 무료 시작은 기존 앱 홈을 연다", async ({ page }) => {
  test.skip(redesign, "기본 랜딩에서 검증");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseUrl + "/?utm_source=campaign");
  await page.route(`${appOrigin}/**`, (route) => route.fulfill({ body: "app" }));
  await expect(page.locator("#landing-hero-line")).toHaveCount(0);
  await page.getByRole("link", { name: "무료로 시작하기" }).first().click();
  await expect(page).toHaveURL(
    (url) => url.origin === appOrigin && url.pathname === "/" && url.searchParams.get("utm_source") === "campaign",
  );
});

test.describe("개편 랜딩", () => {
  test.skip(!redesign, "개편 플래그를 켠 서버에서 검증");
  test("모바일 무료 시작은 입력창에 초점을 주고 작성한 한 줄과 유입 경로를 앱에 전달한다", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseUrl + "/?utm_source=campaign");
    await page.route(`${appOrigin}/start**`, (route) => route.fulfill({ body: "app" }));
    await page.getByRole("link", { name: "무료로 시작하기" }).first().click();
    const line = page.locator("#landing-hero-line");
    await expect(line).toBeFocused();
    await line.fill("매장 & 재고");
    await line.press("Enter");
    await expect(page).toHaveURL(
      (url) =>
        url.pathname === "/start" &&
        url.searchParams.get("line") === "매장 & 재고" &&
        url.searchParams.get("mode") === "basic" &&
        url.searchParams.get("utm_source") === "campaign" &&
        !url.searchParams.has("notice"),
    );
  });

  test("예시 칩은 소개문을 채우고 업로드 링크는 한 줄을 전송하지 않는다", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(baseUrl);
    await page.getByRole("button", { name: "작은 매장용 재고 관리 서비스" }).click();
    await expect(page.locator("#landing-hero-line")).toHaveValue(/^동네 소규모 매장이.+목표예요\.$/);
    await page.route(`${appOrigin}/start**`, (route) => route.fulfill({ body: "app" }));
    await page.getByRole("link", { name: "예전 사업계획서 올리기" }).click();
    await expect(page).toHaveURL(
      (url) =>
        url.pathname === "/start" &&
        url.searchParams.get("upload") === "1" &&
        !url.searchParams.has("line") &&
        !url.searchParams.has("mode"),
    );
  });

  test("정지 조작을 표시해도 메인 입력과 예시 두 줄은 같은 자리를 유지한다", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(baseUrl);
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const line = page.locator("#landing-hero-line");
    const field = await line.boundingBox();
    expect(field).toBeTruthy();
    expect(Math.abs(field!.y - 354)).toBeLessThan(2);
    const firstChip = page.getByRole("button", { name: "작은 매장용 재고 관리 서비스" }).first();
    const secondRow = page.getByRole("button", { name: "1인 사장님 세무 자동화" }).first();
    const chipTops = async () => Promise.all([firstChip, secondRow].map(async (chip) => (await chip.boundingBox())!.y));
    const initialTops = await chipTops();

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(page.getByRole("button", { name: "예시 애니메이션 일시정지" })).toBeVisible();
    expect(await line.boundingBox()).toEqual(field);
    expect(await chipTops()).toEqual(initialTops);
    await expect(line).toHaveCSS("color", "rgb(25, 31, 40)");
    await expect(firstChip).toHaveCSS("background-color", "rgba(255, 255, 255, 0.1)");

    await page.setViewportSize({ width: 390, height: 844 });
    const toggle = await page.getByRole("button", { name: "예시 애니메이션 일시정지" }).boundingBox();
    const row = await firstChip.locator("../../..").boundingBox();
    expect(Math.abs((await line.boundingBox())!.y - 311)).toBeLessThan(2);
    expect(toggle!.height).toBeGreaterThanOrEqual(44);
    expect(toggle!.x).toBeGreaterThanOrEqual(row!.x + row!.width);
    expect(toggle!.x + toggle!.width).toBeLessThanOrEqual(390);
  });

  test("예시 재생을 멈추고 키보드로 화면 밖 칩에 접근한다", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(baseUrl);
    const toggle = page.getByRole("button", { name: "예시 애니메이션 일시정지" });
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#landing-hero-line")).toHaveAttribute("placeholder", "작은 매장용 재고 관리 서비스");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await page.getByRole("button", { name: "작은 매장용 재고 관리 서비스" }).focus();
    for (let i = 0; i < 5; i++) await page.keyboard.press("Tab");
    const chip = page.getByRole("button", { name: "농가 못난이 과일 직거래" });
    await expect(chip).toBeFocused();
    await expect(chip).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Enter");
    await expect(page.locator("#landing-hero-line")).toBeFocused();
  });

  test("입력창과 제출 URL은 각각 유니코드 코드 포인트 500자를 보존한다", async ({ page }) => {
    await page.goto(baseUrl);
    const line = page.locator("#landing-hero-line");
    await line.fill("🧑".repeat(501));
    await expect(line).toHaveValue("🧑".repeat(500));
    await line.dispatchEvent("compositionstart");
    await line.press("Enter");
    await expect(page).toHaveURL(baseUrl + "/");
    await line.dispatchEvent("compositionend");
    await page.route(`${appOrigin}/start**`, (route) => route.fulfill({ body: "app" }));
    await line.press("Enter");
    await expect(page).toHaveURL((url) => url.searchParams.get("line") === "🧑".repeat(500));
  });

  test.describe("자바스크립트 없는 진입", () => {
    test.use({ javaScriptEnabled: false });
    test("업로드 주소와 일반 폼 모두 소스 없는 UTM을 전달한다", async ({ page }) => {
      await page.goto(baseUrl + "/?utm_term=standalone");
      const upload = new URL((await page.getByRole("link", { name: "예전 사업계획서 올리기" }).getAttribute("href"))!);
      expect(Object.fromEntries(upload.searchParams)).toEqual({ upload: "1", utm_term: "standalone" });
      await page.route(`${appOrigin}/start**`, (route) => route.fulfill({ body: "app" }));
      await page.locator("#landing-hero-line").fill("🧑".repeat(501));
      await page.getByRole("button", { name: "초안 만들기", exact: true }).first().click();
      await expect(page).toHaveURL(
        (url) =>
          url.searchParams.get("mode") === "basic" &&
          url.origin === appOrigin &&
          url.searchParams.get("line") === "🧑".repeat(500) &&
          url.searchParams.get("utm_term") === "standalone",
      );
    });
  });
});
