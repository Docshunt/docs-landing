import { attributionFromSearch, hasUtm } from "../../../landing/data/attribution.ts";

/**
 * 안내 페이지·공고 상세 버튼의 앱 주소. 이번 방문에 들어온 주소의 비어 있지 않은 utm_*·atTrackId는
 * 공통 파서(attributionFromSearch) 규칙으로 그대로 넘기고, 외부 utm_*가 하나도 없을 때만
 * 페이지 값(<source>/owned/<campaign> + 선택 <content>)을 붙인다.
 */
export function buildGuideAppUrl(appUrl: string, campaign: string, search = "", source = "guide", content?: string) {
  const url = new URL(appUrl);
  const incoming = attributionFromSearch(search);
  for (const [key, value] of Object.entries(incoming)) {
    url.searchParams.set(key, value);
  }
  if (!hasUtm(incoming)) {
    url.searchParams.set("utm_source", source);
    url.searchParams.set("utm_medium", "owned");
    url.searchParams.set("utm_campaign", campaign);
    if (content) url.searchParams.set("utm_content", content);
  }
  return url.toString();
}
