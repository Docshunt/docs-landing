const FORWARDED_PARAMS = ["atTrackId", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
// The app and the signup attribution column keep at most 180 characters per value.
const MAX_TERM_LENGTH = 180;

/**
 * Copies the landing visit's attribution onto the app URL.
 * Naver's registered keyword (n_keyword) fills an empty utm_term; the raw search query (n_query) is never forwarded.
 */
export function appUrlWithAttribution(appUrl: string, search: string) {
  const url = new URL(appUrl);
  const params = new URLSearchParams(search);
  FORWARDED_PARAMS.forEach((key) => {
    const value = params.get(key);
    if (value) url.searchParams.set(key, value);
  });
  const naverKeyword = params.get("n_keyword");
  if (!url.searchParams.has("utm_term") && naverKeyword) url.searchParams.set("utm_term", naverKeyword.slice(0, MAX_TERM_LENGTH));
  return url.toString();
}
