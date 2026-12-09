type LandingAction = "focus" | "submit" | "chip_click" | "upload_click" | "closed_cta_click";

export function trackLanding(
  action: LandingAction,
  properties: { placement: "hero" | "footer" | "notice"; sourceId?: string | undefined; example_index?: number },
) {
  const analytics = window as Window & {
    posthog?: { capture: (event: string, properties: object) => void };
    dataLayer?: object[];
  };
  const event = `landing_redesign_${action}`;
  if (analytics.posthog?.capture) analytics.posthog.capture(event, properties);
  else (analytics.dataLayer ??= []).push({ event, ...properties });
}
