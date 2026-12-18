import { ATTRIBUTION_KEYS } from "../../../landing/data/attribution.ts";

const PRESERVED_KEYS = new Set<string>(ATTRIBUTION_KEYS);

/**
 * 안내 페이지·공고 상세 버튼의 앱 주소. 이번 방문에 들어온 주소의 보존 UTM 키·atTrackId는 그대로 넘기고,
 * utm이 하나도 없을 때만 페이지 값(<source>/owned/<campaign> + 선택 <content>)을 붙인다.
 */
export function buildGuideAppUrl(appUrl: string, campaign: string, search = "", source = "guide", content?: string) {
  const url = new URL(appUrl);
  let hasIncomingUtm = false;
  for (const [key, value] of new URLSearchParams(search)) {
    if (!PRESERVED_KEYS.has(key)) continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    if (key.startsWith("utm_")) hasIncomingUtm = true;
    url.searchParams.set(key, trimmed);
  }
  if (!hasIncomingUtm) {
    url.searchParams.set("utm_source", source);
    url.searchParams.set("utm_medium", "owned");
    url.searchParams.set("utm_campaign", campaign);
    if (content) url.searchParams.set("utm_content", content);
  }
  return url.toString();
}
