import { landingRedesignEnabled } from "../../../config/landing-redesign.ts";

type LandingAction = "viewed" | "focus" | "submit" | "chip_click" | "upload_click" | "closed_cta_click";
type Placement = "main" | "hero" | "footer" | "notice";
type LandingProperties = { placement: Placement; sourceId?: string | undefined; example_index?: number };
type PostHog = { capture: (event: string, properties: object) => void };

export function trackLanding(action: LandingAction, properties: LandingProperties) {
  // Allow only the public dimensions of this funnel. Never forward a caller's property bag.
  const { placement, sourceId, example_index } = properties;
  if (!["main", "notice", "hero", "footer"].includes(placement)) return;
  const payload = {
    placement,
    web_redesign: landingRedesignEnabled,
    ...(placement === "notice" &&
      typeof sourceId === "string" &&
      sourceId.length <= 180 &&
      /^[\p{L}\p{N}._:/-]+$/u.test(sourceId) && { sourceId }),
    ...(action === "chip_click" && Number.isSafeInteger(example_index) && { example_index }),
  };
  const analytics = window as Window & { posthog?: PostHog | unknown[]; dataLayer?: object[] };
  const event = `landing_redesign_${action}`;
  if (analytics.posthog && "capture" in analytics.posthog && typeof analytics.posthog.capture === "function") {
    analytics.posthog.capture(event, payload);
  } else if (process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN && process.env.NEXT_PUBLIC_POSTHOG_HOST) {
    // RootLayout's async PostHog snippet adopts this command queue on initialization.
    const queue = (analytics.posthog ??= []);
    if (Array.isArray(queue)) queue.push(["capture", event, payload]);
  } else {
    (analytics.dataLayer ??= []).push({ event, ...payload });
  }
}
