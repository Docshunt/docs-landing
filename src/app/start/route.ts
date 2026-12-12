import { appendAttribution, attributionFromSearch } from "@/components/landing/data/attribution";
import { landingStartUrl } from "@/components/landing/data/start-url";
import { landingRedesignEnabled } from "@/config/landing-redesign";
import { APP_URL } from "@/seo/metadata";

// Native GET forms use this hop to apply the same Unicode limit as the JS submit.
export function GET(request: Request) {
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };
  if (!landingRedesignEnabled) return new Response(null, { status: 404, headers });
  const url = new URL(request.url);
  const params = url.searchParams;
  const target = landingStartUrl(APP_URL, params.get("notice") || undefined, { line: params.get("line") ?? "" });
  return new Response(null, {
    status: 303,
    headers: { ...headers, Location: appendAttribution(target, attributionFromSearch(url.search)) },
  });
}
