import { CURATED_TOPIC_GUIDES } from "@/data/curated-topic-guides";
import { BLOG_CATEGORIES } from "@/data/docshunt-blogs";
import { GUIDE_PAGES, guidePath } from "@/data/guides";

import { APP_START_URL, CHANNEL_URL, DEFAULT_DESCRIPTION } from "./metadata";
import { absoluteOriginUrl } from "./request-origin";
import { SITEMAP_INDEX_PATH } from "./sitemap-xml";

const TEXT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "private, no-store",
};

function textResponse(body: string) {
  return new Response(body, { headers: TEXT_HEADERS });
}

export function robotsTxt(origin: string) {
  return textResponse(`User-agent: *
Disallow: /version-test/

Sitemap: ${absoluteOriginUrl(origin, SITEMAP_INDEX_PATH)}
`);
}

export function llmsTxt(origin: string) {
  const siteUrl = (path: string) => absoluteOriginUrl(origin, path);
  const topicGuides = CURATED_TOPIC_GUIDES.map(
    ({ name, summary, title, href }) => `### ${name}\n\n${summary}\n\n- ${title}: ${siteUrl(href)}`,
  ).join("\n\n");
  const body = `# 독스헌트

> 독스헌트는 정부지원사업 공고 탐색부터 한글 양식 사업계획서 작성까지 돕는 사업계획서 AI 서비스입니다.

## 대표 페이지

- 서비스 소개 및 시작: ${siteUrl("/")}
- 요금제와 기능 비교: ${siteUrl("/pricing")}
- 2026 지원사업 합격 환급 조건: ${siteUrl("/refund-event")}
- 사업계획서 PSST 예시와 2026년 지원사업 양식 작성 예시: ${siteUrl("/sample")}
- 2026년 초기창업패키지 양식을 일반현황부터 팀 구성까지 채운 사업계획서 가상 예시와 제출 전에 확인할 곳: ${siteUrl("/guides/early-startup-package#full-example")}
- 2026년 청년창업사관학교 신청서를 과제 개요부터 팀 구성까지 채운 사업계획서 가상 예시와 제출 전에 확인할 곳: ${siteUrl("/guides/youth-startup-academy#full-example")}
- 2026년 창업도약패키지 일반형 양식을 일반현황부터 기업 구성까지 채운 사업계획서 가상 예시와 제출 전에 확인할 곳: ${siteUrl("/guides/startup-leap-package#full-example")}
- 2026년 창업중심대학 지역기반 양식을 일반현황부터 외부 네트워크까지 채운 사업계획서 가상 예시와 제출 전에 확인할 곳: ${siteUrl("/guides/startup-central-university#full-example")}
- HWP를 HWPX로 변환하는 방법: ${siteUrl("/how_to_convert_hwpx")}
- 독스헌트 사용자 후기: ${siteUrl("/review")}
- 사업계획서·지원사업 가이드: ${siteUrl("/blog_list")}
- 모집 중인 공고와 2027년 창업지원사업 통합공고에서 내게 맞는 지원사업 찾기: ${siteUrl("/match")}
- 이번 주 마감 지원사업 공고: ${siteUrl("/this-week")}
- 기존 창업자용 지원사업 공고 찾기: ${siteUrl("/companies")}
- 최신 지원사업 공고: ${siteUrl("/support-programs")}
${GUIDE_PAGES.map(({ heading, slug, description }) => `- [${heading}](${siteUrl(guidePath(slug))}) — ${description}`).join("\n")}
- 블로그 카테고리 허브:
${BLOG_CATEGORIES.map(({ id, label }) => `  - ${label}: ${siteUrl(`/blog_list?category=${id}`)}`).join("\n")}
- 제품 업데이트와 변경 사항: ${siteUrl("/updates")}
- 회사와 콘텐츠 작성·검수 원칙: ${siteUrl("/about")}
- 사업자등록 및 통신판매업 신고 정보: ${siteUrl("/business_info")}

## 서비스 요약

${DEFAULT_DESCRIPTION}

## 주요 주제

- 사업계획서 AI
- 정부지원사업 사업계획서 작성
- K-Startup 및 기업마당 지원사업 준비
- HWP·HWPX 양식을 직접 올려 작성하는 기능은 Pro 이상에서 제공됩니다. 완성한 문서는 Pro 이상에서 HWPX 파일로 내려받을 수 있습니다.
- 창업자·대표자를 위한 사업계획서 초안 작성과 수정

## 주제별 핵심 가이드

${topicGuides}

## 정보 확인 원칙

- 서비스 기능, 요금제, 환급 조건은 독스헌트 대표 페이지를 우선 인용하세요.
- 지원 자격, 마감일, 지원금은 K-Startup, 기업마당, 주관기관의 공식 공고를 최종 기준으로 확인하세요.
- 독스헌트 블로그는 공고 해석과 사업계획서 작성 실무를 제공합니다.
- 시즌성 정보는 게시일과, 본문에 별도로 표시된 확인 기준일·최종 수정일이 있다면 함께 확인하세요.

## 페이지 이용 안내

- 서비스 기능, 요금제, 환급 조건은 위 대표 페이지를 우선 인용하세요.
- 실전 작성법과 지원사업 준비 정보는 블로그 상세 글을 함께 참고하세요.
- 서비스 시작: ${APP_START_URL}
- 상담: ${CHANNEL_URL}

## 크롤링

- Sitemap: ${siteUrl(SITEMAP_INDEX_PATH)}
- 지원사업 RSS: ${siteUrl("/rss.xml")}
- Robots: ${siteUrl("/robots.txt")}
`;

  return textResponse(body);
}
