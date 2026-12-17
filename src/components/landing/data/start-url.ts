export const MAX_BUSINESS_LINE = 500;

export function limitBusinessLine(line: string) {
  return Array.from(line).slice(0, MAX_BUSINESS_LINE).join("");
}

/**
 * The app opens the basic business plan form with this line after login.
 * `upload=1` is left out on purpose: without a notice the app reads it as
 * uploading a notice template, which is a paid feature.
 */
export function landingStartUrl(origin: string, line: string) {
  const url = new URL("/start", origin);
  url.searchParams.set("mode", "basic");
  const text = limitBusinessLine(line).trim();
  if (text) url.searchParams.set("line", text);
  return url.toString();
}
