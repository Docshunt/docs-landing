import { findBlogPost } from "@/data/docshunt-blogs";

import { findGuidePage } from "./index";

/**
 * 글 맨 위에 '전체 정리' 한 줄을 다는 블로그 글 → 안내 페이지. 본문은 바꾸지 않는다.
 * 없는 글이나 없는 안내를 적으면 빌드가 실패한다.
 */
const GUIDE_SLUG_BY_POST: Record<string, string> = {
  "2026-2": "startup-integrated-notice",
  "2027-support-program-budget-growth-path": "startup-integrated-notice",
  "k-startup-application-guide": "startup-integrated-notice",
  "youth-startup-academy-eligibility": "startup-integrated-notice",
  "startup-central-university-region": "startup-integrated-notice",
  "2026ai": "early-startup-package",
};

for (const [postSlug, guideSlug] of Object.entries(GUIDE_SLUG_BY_POST)) {
  if (!findBlogPost(postSlug) || !findGuidePage(guideSlug)) throw new Error(`Guide blog link is broken: ${postSlug} → ${guideSlug}`);
}

export function guideForBlogPost(postSlug: string) {
  const guideSlug = GUIDE_SLUG_BY_POST[postSlug];
  return guideSlug ? findGuidePage(guideSlug) : undefined;
}
