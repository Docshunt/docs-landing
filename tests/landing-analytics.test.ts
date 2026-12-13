import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { trackLanding } from "../src/components/landing/data/analytics.ts";
import { landingRedesignEnabled } from "../src/config/landing-redesign.ts";

const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
afterEach(() => {
  if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow);
  else Reflect.deleteProperty(globalThis, "window");
});

function useBrowser(browser: object) {
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
}

test("PostHog와 dataLayer 모두 공개 공고 속성만 보낸다", (t) => {
  const properties = {
    placement: "notice" as const,
    sourceId: "notice:42",
    email: "private@example.org",
    line: "비공개",
    userPrompt: "본문",
    document_body: "본문",
    rawResponse: { text: "응답" },
    example_index: 2,
    web_redesign: !landingRedesignEnabled,
  };
  const expected = { placement: "notice", sourceId: "notice:42", web_redesign: landingRedesignEnabled };
  const capture = t.mock.fn();
  useBrowser({ posthog: { capture } });
  trackLanding("viewed", properties);
  assert.deepEqual(capture.mock.calls[0]?.arguments, ["landing_redesign_viewed", expected]);
  const prevHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  try {
    delete process.env.NEXT_PUBLIC_POSTHOG_HOST;
    const dataLayer: object[] = [];
    useBrowser({ dataLayer });
    trackLanding("viewed", properties);
    assert.deepEqual(dataLayer, [{ event: "landing_redesign_viewed", ...expected }]);
  } finally {
    if (prevHost !== undefined) process.env.NEXT_PUBLIC_POSTHOG_HOST = prevHost;
  }
});

test("메인에는 공고 ID를 보내지 않고 민감한 ID·긴 문자열·비정수 예시 번호를 버린다", (t) => {
  const capture = t.mock.fn();
  useBrowser({ posthog: { capture } });
  trackLanding("viewed", { placement: "main", sourceId: "notice:42" });
  assert.deepEqual(capture.mock.calls[0]?.arguments[1], { placement: "main", web_redesign: landingRedesignEnabled });
  for (const sourceId of ["private@example.org", "x".repeat(181)]) {
    trackLanding("focus", { placement: "notice", sourceId });
    assert.deepEqual(capture.mock.calls.at(-1)?.arguments[1], { placement: "notice", web_redesign: landingRedesignEnabled });
  }
  trackLanding("chip_click", { placement: "hero", example_index: 0 });
  assert.equal(capture.mock.calls.at(-1)?.arguments[1].example_index, 0);
  trackLanding("chip_click", { placement: "hero", example_index: NaN });
  assert.equal("example_index" in capture.mock.calls.at(-1)?.arguments[1], false);
});

test("설정된 PostHog가 초기화되기 전에 방문하면 스니펫의 capture 대기열에 한 번 넣는다", () => {
  const browser: { posthog?: unknown[]; dataLayer?: object[] } = {};
  useBrowser(browser);
  const config = { NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN: "test", NEXT_PUBLIC_POSTHOG_HOST: "https://example.org" };
  const saved = Object.fromEntries(Object.keys(config).map((key) => [key, process.env[key]]));
  try {
    Object.assign(process.env, config);
    trackLanding("viewed", { placement: "main" });
    assert.deepEqual(browser.posthog, [
      ["capture", "landing_redesign_viewed", { placement: "main", web_redesign: landingRedesignEnabled }],
    ]);
    assert.equal(browser.dataLayer, undefined);
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
