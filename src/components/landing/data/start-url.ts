export const MAX_BUSINESS_LINE = 500;

export function limitBusinessLine(line: string) {
  return Array.from(line).slice(0, MAX_BUSINESS_LINE).join("");
}

/**
 * The app opens the basic business plan form with this line after login.
 * `upload=1` is left out on purpose: without a notice the app reads it as
 * uploading a notice template, which is a paid feature.
 * The line goes after `#` so that no request carries it. Analytics tools read
 * link addresses, so never put this URL in an href while it has a line.
 */
export function landingStartUrl(origin: string, line: string) {
  const url = new URL("/start", origin);
  url.searchParams.set("mode", "basic");
  const text = limitBusinessLine(line).trim();
  if (text) url.hash = new URLSearchParams({ line: text }).toString();
  return url.toString();
}
