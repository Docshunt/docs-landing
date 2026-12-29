import { findBlogPost } from "./docshunt-blogs";
import { findGuidePage, guidePath } from "./guides";

type CuratedChoice = { name: string; summary: string } & ({ guide: string } | { post: string });

/**
 * 모든 블로그 글 아래와 llms.txt, ai.txt의 "주제별 핵심 가이드" 일곱 칸.
 * 새 글이 올라와도 바뀌지 않게 사람이 고른다. 사업계획서를 내는 사업의 안내와 작성법을 둔다.
 * 추천 글과 분류 목록은 docshunt-blogs.ts의 BLOG_TOPIC_GROUPS를 그대로 쓴다.
 * 칸을 바꾸면 scripts/tests/blog-feed.test.mjs의 목록도 함께 바꾼다. 없는 쪽을 적으면 빌드가 실패한다.
 */
const CHOICES: CuratedChoice[] = [
  {
    name: "사업별 공고 시기·예비창업",
    summary: "창업지원사업마다 모집공고가 나오는 달과 예산, 지원 대상을 한곳에서 비교합니다.",
    guide: "startup-integrated-notice",
  },
  {
    name: "창업 3년 이내",
    summary: "초기창업패키지의 공고 일정과 신청 자격, 자부담, 사업계획서 작성 예시를 안내합니다.",
    guide: "early-startup-package",
  },
  {
    name: "창업 3년 초과 7년 이내",
    summary: "창업도약패키지의 신청 자격과 매출 실적을 쓰는 사업계획서 예시를 안내합니다.",
    guide: "startup-leap-package",
  },
  {
    name: "대학·지역 기반 창업",
    summary: "창업중심대학의 지역기반과 대학발 차이, 사업계획서 작성 예시를 안내합니다.",
    guide: "startup-central-university",
  },
  {
    name: "청년 창업",
    summary: "청년창업사관학교의 나이와 업력 조건, 신청서와 사업계획서 작성 예시를 안내합니다.",
    guide: "youth-startup-academy",
  },
  {
    name: "폐업 후 재창업",
    summary: "재도전성공패키지가 인정하는 폐업과 재창업 조건, 폐업 원인 작성 예시를 안내합니다.",
    guide: "restart-success-package",
  },
  {
    name: "사업계획서 작성법",
    summary: "공고를 받은 날부터 제출할 때까지 사업계획서를 쓰는 순서를 안내합니다.",
    post: "1777343094612x229953857115337000",
  },
];

function pageOf(choice: CuratedChoice) {
  if ("guide" in choice) {
    const guide = findGuidePage(choice.guide);
    if (!guide) throw new Error(`Curated guide is missing: ${choice.guide}`);
    return { href: guidePath(guide.slug), title: guide.heading };
  }
  const post = findBlogPost(choice.post);
  if (!post) throw new Error(`Curated post is missing: ${choice.post}`);
  return { href: `/blog_detail/${post.slug}`, title: post.title };
}

export const CURATED_TOPIC_GUIDES = CHOICES.map((choice) => ({ name: choice.name, summary: choice.summary, ...pageOf(choice) }));

/** 글 아래에 보일 핵심 가이드. 지금 보고 있는 글은 뺀다. */
export const topicGuidesFor = (postSlug: string) => CURATED_TOPIC_GUIDES.filter(({ href }) => href !== `/blog_detail/${postSlug}`);
