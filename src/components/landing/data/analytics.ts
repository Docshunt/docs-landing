type LandingAction = "viewed" | "focus" | "submit" | "chip_click" | "upload_click";
type LandingProperties = { placement: "main" | "hero" | "final"; example_index?: number };
type PostHog = { capture: (event: string, properties: object) => void };

/** Never pass what the visitor typed; only where and which example. */
export function trackLanding(action: LandingAction, { placement, example_index }: LandingProperties) {
  const payload = { placement, ...(example_index !== undefined && { example_index }) };
  const event = `landing_redesign_${action}`;
  const analytics = window as Window & { posthog?: PostHog | unknown[]; dataLayer?: object[] };
  if (analytics.posthog && "capture" in analytics.posthog && typeof analytics.posthog.capture === "function") {
    analytics.posthog.capture(event, payload);
  } else {
    (analytics.dataLayer ??= []).push({ event, ...payload });
  }
}
