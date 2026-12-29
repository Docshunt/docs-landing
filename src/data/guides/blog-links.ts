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

/**
 * 끝난 모두의 창업 모집을 찾아온 분을 다음 모집 글로 잇는다. 아래 글은 일부러 뺐다.
 * - 선정된 뒤의 질문(활동자금, 중도포기, 아이템 변경, 라운드 중 사업자등록, 외주 선금, 로컬트랙 부가세, 원본증명·기술임치):
 *   지금 사업을 하고 있는 분이라 다음 모집이 답이 아니다.
 * - 멘토 등록, 소셜벤처 리그 두 편, 신사업창업사관학교: 참여자 모집이 아니거나 다른 모집이다.
 * - 사업계획서 양식 차이, 2차 신청 준비 질문: 본문 첫머리에서 이미 2027 글로 잇는다.
 */
const NEXT_MODOO_POST = "modoo-startup-3-2027-changes";
const PAST_MODOO_POSTS = [
  "1778551083864x517902503675335550",
  "1777862024151x122956064282869310",
  "modoo-startup-funding-stages",
  "modoo-startup-team-employee",
  "modoo-startup-fast-screening-final-selection",
  "modoo-startup-challenge-application-one-page",
  "modoo-startup-deadline-track-check",
  "modoo-startup-evaluation-track-difference",
  "modoo-startup-idea-background-story",
  "modoo-startup-application-image-shortform",
  "modoo-startup-one-track-one-idea-rule",
  "modoo-startup-public-idea-reapplication",
  "modoo-startup-one-line-idea-privacy",
  "modoo-startup-operating-organization-change",
  "modoo-startup-selection-minimum-criteria",
];

/**
 * 예비창업패키지를 준비하는 분을 2027년에 낼 곳을 정리한 구역으로 잇는다.
 * 확약서, 선정 뒤 사업자등록, 발표평가, 이의신청, 인건비 글은 이미 심사나 협약 중인 분의 질문이라 뺐다.
 */
const PRE_STARTUP_SECTION = { guideSlug: "startup-integrated-notice", sectionId: "pre-startup" };
const PAST_PRE_STARTUP_POSTS = [
  "modoo-startup-2-pre-startup-package-status",
  "2026d6023",
  "2026qa-4",
  "200-1",
  "2026-4",
  "2",
  "pre-startup-package-competition-managing-institution",
  "pre-startup-package-review-reading-checklist",
  "pre-startup-package-business-plan-own-numbers",
  "pre-startup-package-bonus-evidence-submission",
];

const SAMPLE_BY_POST: Partial<Record<string, { href: string; label: string }>> = {
  "1778461267147x278620001529366040": { href: "/sample", label: "한 사업의 평가 항목 네 가지를 연결한 예문" },
  "1755658221110x981594766116126700": { href: "/sample#sample-forms", label: "지원사업 양식에 따라 달라지는 일정표와 매출 목표 예시" },
  "business-plan-ai-overlapping-answers": {
    href: "/sample#sample-writing-title",
    label: "숙소 공유 서비스의 문제와 해결 방법을 나눠 쓴 예문",
  },
  "business-plan-schedule-budget-alignment": { href: "/sample#sample-forms", label: "초기창업패키지의 사업추진 일정표 두 개 작성 예시" },
};

const linkedPosts = [...Object.keys(GUIDE_SLUG_BY_POST), ...Object.keys(SAMPLE_BY_POST), ...PAST_MODOO_POSTS, ...PAST_PRE_STARTUP_POSTS];
linkedPosts.forEach((postSlug, index) => {
  if (!findBlogPost(postSlug) || linkedPosts.indexOf(postSlug) !== index)
    throw new Error(`Missing post or duplicate guide link: ${postSlug}`);
});

for (const [postSlug, guideSlug] of Object.entries(GUIDE_SLUG_BY_POST)) {
  if (!findGuidePage(guideSlug)) throw new Error(`Guide blog link is broken: ${postSlug} → ${guideSlug}`);
}

function nextModooLink() {
  const post = findBlogPost(NEXT_MODOO_POST);
  if (!post) throw new Error(`Missing post: ${NEXT_MODOO_POST}`);
  return { href: `/blog_detail/${post.slug}`, label: `다음 모집 안내: ${post.title}` };
}

function preStartupLink() {
  const { guideSlug, sectionId } = PRE_STARTUP_SECTION;
  const section = findGuidePage(guideSlug)?.sections.find(({ id }) => id === sectionId);
  if (!section) throw new Error(`Missing guide section: ${guideSlug}#${sectionId}`);
  return { href: `${guidePath(guideSlug)}#${sectionId}`, label: section.heading };
}

const NEXT_MODOO_LINK = nextModooLink();
const PRE_STARTUP_LINK = preStartupLink();

export function writingLinkForPost(postSlug: string) {
  if (PAST_MODOO_POSTS.includes(postSlug)) return NEXT_MODOO_LINK;
  if (PAST_PRE_STARTUP_POSTS.includes(postSlug)) return PRE_STARTUP_LINK;
  const guideSlug = GUIDE_SLUG_BY_POST[postSlug];
  const guide = guideSlug && findGuidePage(guideSlug);
  return guide ? { href: guidePath(guide.slug), label: `전체 정리: ${guide.heading}` } : SAMPLE_BY_POST[postSlug];
}
