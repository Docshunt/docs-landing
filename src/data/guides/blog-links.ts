import { findBlogPost } from "@/data/docshunt-blogs";

import { findGuidePage, guidePath } from "./index";

/**
 * 글 주제에 맞는 안내나 작성 예시 한 곳으로 연결한다. 본문은 바꾸지 않는다.
 * 없는 글이나 없는 안내를 적으면 빌드가 실패한다.
 */
const GUIDE_SLUG_BY_POST: Record<string, string> = {
  "2026-2": "startup-integrated-notice",
  "2027-support-program-budget-growth-path": "startup-integrated-notice",
  "k-startup-application-guide": "startup-integrated-notice",
  "youth-startup-academy-eligibility": "youth-startup-academy",
  "startup-central-university-region": "startup-central-university",
  "2026ai": "early-startup-package",
  "government-grant-self-funding": "early-startup-package",
  "startup-company-confirmation-certificate": "early-startup-package",
};

const SAMPLE_BY_POST: Partial<Record<string, { href: string; label: string }>> = {
  "1778461267147x278620001529366040": { href: "/sample", label: "한 사업의 평가 항목 네 가지를 연결한 예문" },
  "1755658221110x981594766116126700": { href: "/sample#sample-forms", label: "지원사업 양식에 따라 달라지는 일정표와 매출 목표 예시" },
  "business-plan-ai-overlapping-answers": {
    href: "/sample#sample-writing-title",
    label: "숙소 공유 서비스의 문제와 해결 방법을 나눠 쓴 예문",
  },
  "business-plan-schedule-budget-alignment": { href: "/sample#sample-forms", label: "초기창업패키지의 사업추진 일정표 두 개 작성 예시" },
};

for (const postSlug of Object.keys(SAMPLE_BY_POST)) {
  if (!findBlogPost(postSlug) || GUIDE_SLUG_BY_POST[postSlug]) throw new Error(`Missing post or duplicate guide link: ${postSlug}`);
}

for (const [postSlug, guideSlug] of Object.entries(GUIDE_SLUG_BY_POST)) {
  if (!findBlogPost(postSlug) || !findGuidePage(guideSlug)) throw new Error(`Guide blog link is broken: ${postSlug} → ${guideSlug}`);
}

export function writingLinkForPost(postSlug: string) {
  const guideSlug = GUIDE_SLUG_BY_POST[postSlug];
  const guide = guideSlug && findGuidePage(guideSlug);
  return guide ? { href: guidePath(guide.slug), label: `전체 정리: ${guide.heading}` } : SAMPLE_BY_POST[postSlug];
}
