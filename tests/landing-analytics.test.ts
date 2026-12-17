import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { trackLanding } from "../src/components/landing/data/analytics.ts";

test("통계 도구가 고장 나도 홈은 멈추지 않는다", () => {
  const capture = () => {
    throw new TypeError("t.push is not a function");
  };
  Object.defineProperty(globalThis, "window", { configurable: true, value: { posthog: { capture } } });
  try {
    assert.doesNotThrow(() => trackLanding("viewed", { placement: "main" }));
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});

// An element with id="posthog" becomes window.posthog and breaks the loader's queue.
test("통계 스크립트의 id가 window.posthog를 가리지 않는다", () => {
  const layout = readFileSync(new URL("../src/app/layout.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(layout, /id="posthog"/);
});
