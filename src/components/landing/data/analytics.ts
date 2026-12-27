type LandingAction = "viewed" | "focus" | "submit" | "chip_click" | "upload_click";
type LandingProperties = { placement: "main" | "hero" | "final"; example_index?: number };
type PostHog = { capture: (event: string, properties: object) => void };

/** Never pass what the visitor typed; only where and which example. */
export function trackLanding(action: LandingAction, { placement, example_index }: LandingProperties) {
  const payload = { placement, ...(example_index !== undefined && { example_index }) };
  capture(`landing_redesign_${action}`, payload);
}

/** 고른 조건은 보내지 않고, 결과를 봤는지와 작성으로 넘어갔는지만 센다. */
export function trackStartupPrograms(action: "submit" | "notice_click" | "prepare_click") {
  capture(`support_match_${action}`, {});
}

function capture(event: string, payload: object) {
  const analytics = window as Window & { posthog?: Partial<PostHog>; dataLayer?: object[] };
  try {
    if (typeof analytics.posthog?.capture === "function") analytics.posthog.capture(event, payload);
    else (analytics.dataLayer ??= []).push({ event, ...payload });
  } catch {
    // A broken or blocked analytics script must never take the page down.
  }
}
