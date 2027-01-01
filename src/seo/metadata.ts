import type { Metadata } from "next";

import type { BlogPost } from "@/data/docshunt-blogs";
import type { GuidePage } from "@/data/guides/types";

const DEFAULT_SITE_ORIGIN = "https://docshunt.ai";

export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_ORIGIN ??
    (process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : DEFAULT_SITE_ORIGIN),
).origin;
export const APP_URL = new URL(process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.docshunt.ai").origin;
/**
 * The app's front door: guests get the login window, members go to their home.
 * Never link to APP_URL itself: once the app shares this address, "/" is the landing.
 */
export const APP_START_URL = `${APP_URL}/?login=1`;
// Same list as the app's nginx/landing.prod.conf (docs-front).
const APP_PATH =
  /^\/(?:additional-documents|billing|business-items|business-plan|c|company|credit-plan|credit-policy|d|f|history|login|password-reset|payment|referral-event|select-onboarding|sign-up|start|unsubscribe)(?:\/|$)/;

/** True for links that open the app, also when the app and the landing share one address. */
export function isAppLink(link: Pick<URL, "origin" | "pathname" | "search">, appUrl = APP_URL, siteUrl = SITE_URL): boolean {
  if (link.origin !== appUrl) return false;
  return appUrl !== siteUrl || APP_PATH.test(link.pathname) || (link.pathname === "/" && /[?&]login=1(?:&|$)/.test(link.search));
}
export const CHANNEL_URL = new URL(process.env.NEXT_PUBLIC_CHANNEL_ORIGIN ?? "https://docshunt.channel.io").origin;

export const SITE_NAME = "독스헌트 | 지원사업 사업계획서 작성 AI";
export const BLOG_AUTHOR_NAME = "독스헌트 마케팅팀";
export const BLOG_AUTHOR_PATH = "/about#editorial-policy";
export const BLOG_AUTHOR_URL = `${SITE_URL}${BLOG_AUTHOR_PATH}`;
export const DEFAULT_TITLE = "독스헌트 - 모든 지원사업, 사업계획서를 작성하는 AI";
export const DEFAULT_DESCRIPTION =
  "독스헌트는 공고별 문항과 평가 기준을 분석하고, AI가 필요한 질문을 한 뒤 지원사업 사업계획서 초안을 작성하는 서비스입니다. 작성할수록 아이템과 사업 정보가 AI 기억에 쌓여 다음 지원사업을 더 빠르게 준비할 수 있습니다.";
export const SEO_KEYWORDS = ["사업계획서", "사업계획서 예시", "사업계획서 AI", "사업계획서 작성", "창업", "독스헌트", "정부지원사업"];
export const OG_IMAGE = `${SITE_URL}/docshunt-assets/og-new-landing.jpg`;
export const NAVER_SITE_VERIFICATION = "8b95bd75264aba5160dbc5493c948c6059c20628";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KGH2N9HZ";
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-71LW9PVQGN";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1486344882633369";
export const POSTHOG_PROJECT_TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
export const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ? new URL(process.env.NEXT_PUBLIC_POSTHOG_HOST).origin : undefined;

export const BLOG_LIST_TITLE = "사업계획서 AI, 정부지원사업에 어떻게 활용할까요? | 독스헌트 실전 가이드";
export const BLOG_LIST_DESCRIPTION =
  "정부지원사업 공고를 읽는 법부터 사업계획서 문장·평가 기준·AI 활용까지, 예비·초기창업자가 신청 전에 확인할 실전 기준을 독스헌트 블로그에서 살펴보세요. 공고가 바뀌어도 적용할 수 있는 준비 방법을 안내합니다.";
export const UPDATES_TITLE = "독스헌트 업데이트 | 사업계획서 AI 새 기능과 개선 사항";
export const UPDATES_DESCRIPTION =
  "독스헌트의 새 기능, 서비스 개선 사항과 중요한 변경 내용을 확인하세요. 사업계획서 AI와 지원사업 준비 경험을 더 좋게 만드는 업데이트를 안내합니다.";
export const ABOUT_TITLE = "독스헌트 마케팅팀 | 지원사업 콘텐츠 작성자 소개";
export const ABOUT_DESCRIPTION =
  "정부지원사업과 사업계획서 작성 정보를 전하는 독스헌트 마케팅팀을 소개합니다. 글을 만드는 기준과 독스헌트의 공개 이력을 확인하세요.";
export const PRICING_TITLE = "독스헌트 요금제 비교 | 지원사업 사업계획서 작성 AI 기능·플랜·이용 조건 안내";
export const PRICING_DESCRIPTION =
  "지원사업 공고 분석부터 사업계획서 초안 작성까지, 독스헌트 요금제별 기능과 이용 조건을 비교해보세요. 준비 단계에 맞는 플랜, 작성 지원 범위와 크레딧 사용 방식을 한눈에 확인할 수 있습니다.";
export const REFUND_EVENT_TITLE = "2026 지원사업 합격 시 구독료 환급 | 독스헌트";
export const REFUND_EVENT_DESCRIPTION =
  "지원사업 합격을 준비하는 연간 Pro·Max 구독자를 위한 독스헌트 구독료 환급 조건과 최대 50% 환급 기준을 확인하세요.";
export const PRIVACY_POLICY_TITLE = "독스헌트 개인정보 처리방침 | 수집·이용·보관 안내";
export const PRIVACY_POLICY_DESCRIPTION =
  "독스헌트 서비스의 개인정보 수집·이용·보관·파기 기준과 정보주체의 권리, 데이터 보호 원칙을 안내합니다.";
export const BUSINESS_INFO_TITLE = "독스헌트 사업자 정보 | 사업자등록·통신판매업 신고";
export const BUSINESS_INFO_DESCRIPTION = "주식회사 사페레아우데의 사업자등록, 대표자, 주소, 통신판매업 신고 정보를 확인할 수 있습니다.";
export const TERMS_TITLE = "독스헌트 서비스 이용약관 | 회원·결제·콘텐츠 기준";
export const TERMS_DESCRIPTION = "독스헌트 서비스 이용 조건, 회원의 권리와 의무, 결제·환불 및 콘텐츠 관리 기준을 안내합니다.";
export const SAMPLE_TITLE = "사업계획서 예시와 PSST 작성법 · 지원사업 양식 4종 비교 | 독스헌트";
export const SAMPLE_DESCRIPTION =
  "숙소 공유 서비스의 사업계획서 예시를 PSST 네 문항으로 읽어보세요. 2026년 초기창업패키지 일정표와 청년창업사관학교 매출 목표 작성 예시, 영문 PDF 2종을 제공합니다.";
export const MARKETING_CONSENT_TITLE = "마케팅 정보 수집 및 이용동의 | 독스헌트";
export const MARKETING_CONSENT_DESCRIPTION = "독스헌트의 마케팅 정보 수집 목적, 수집 항목, 보유 기간과 동의 철회 방법을 안내합니다.";
export const MARKETING_CONSENT_EN_TITLE = "Marketing Consent | DocsHunt";
export const MARKETING_CONSENT_EN_DESCRIPTION =
  "Learn how DocsHunt collects and uses optional marketing information and how to withdraw your consent.";
export const PAYMENT_POLICY_TITLE = "독스헌트 결제·청약철회 정책 | 자동결제·환불 안내";
export const PAYMENT_POLICY_DESCRIPTION = "독스헌트 유료서비스의 결제, 자동결제 중단, 청약철회와 환불 기준을 자세히 안내합니다.";
export const HWPX_GUIDE_TITLE = "HWP를 HWPX로 변환하는 방법 | 한글 파일 변환 가이드";
export const HWPX_GUIDE_DESCRIPTION =
  "한컴오피스 한글에서 HWP를 HWPX로 저장하는 순서와 온라인 변환 시 주의점, 표와 글꼴 확인 방법, 독스헌트에서 사업계획서 양식을 올리고 받는 형식을 안내합니다.";
export const REVIEW_TITLE = "독스헌트 사용자 후기 | 정부지원사업 사업계획서 작성 AI 활용 과정과 경험";
export const REVIEW_DESCRIPTION =
  "사업계획서 작성과 정부지원사업 준비에 독스헌트를 활용한 사용자의 경험을 살펴보세요. 공고 분석, AI 초안 작성, 문항 보완과 제출 전 검토에 어떻게 활용했는지 실제 작성 흐름을 확인할 수 있습니다.";
export const SUPPORT_PROGRAMS_TITLE = "정부지원사업 공고 | 독스헌트";
export const SUPPORT_PROGRAMS_DESCRIPTION =
  "최신 정부지원사업과 창업지원사업 공고의 주관기관, 마감일, 지원금, 지역과 지원 내용을 확인하세요.";

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    const url = new URL(path);
    return url.origin === DEFAULT_SITE_ORIGIN ? `${SITE_URL}${url.pathname}${url.search}${url.hash}` : path;
  }
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
  type = "website",
  locale = "ko_KR",
  keywords = SEO_KEYWORDS,
  robots,
  rssPath = "/feed.xml",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  locale?: string;
  keywords?: string[];
  robots?: Metadata["robots"];
  rssPath?: string;
}): Metadata {
  const url = absoluteUrl(path);
  const absoluteImage = absoluteUrl(image);
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": absoluteUrl(rssPath),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale,
      images: [
        {
          url: absoluteImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
    ...(robots ? { robots } : {}),
    verification: {
      other: {
        "naver-site-verification": NAVER_SITE_VERIFICATION,
      },
    },
  };
}

export function dateToIso(date: string) {
  const [year, month, day] = date.split(".");
  if (!year || !month) return undefined;
  const yearMonth = `${year}-${month.padStart(2, "0")}`;
  return day ? `${yearMonth}-${day.padStart(2, "0")}` : yearMonth;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "독스헌트",
    legalName: "주식회사 사페레아우데",
    url: SITE_URL,
    logo: `${SITE_URL}/docshunt-assets/docshunt-logo-white.svg`,
    sameAs: ["https://www.instagram.com/docshunt.ai/"],
    contactPoint: {
      "@type": "ContactPoint",
      email: "documents@docshunt.ai",
      contactType: "customer support",
      availableLanguage: ["ko"],
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "KR",
      addressRegion: "서울특별시",
      streetAddress: "동작구 상도로 55길 8, 창의키움관 302호",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "독스헌트",
    alternateName: "DocsHunt",
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "ko-KR",
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software-application`,
    name: "독스헌트",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    image: OG_IMAGE,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "ko-KR",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
      url: APP_START_URL,
    },
  };
}

export function webPageJsonLd({
  name,
  description,
  path,
  type = "WebPage",
  inLanguage = "ko-KR",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ProfilePage";
  inLanguage?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function authorProfileJsonLd() {
  return {
    ...webPageJsonLd({
      name: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
      path: "/about",
      type: "ProfilePage",
    }),
    mainEntity: {
      "@type": "Organization",
      "@id": BLOG_AUTHOR_URL,
      name: BLOG_AUTHOR_NAME,
      url: BLOG_AUTHOR_URL,
      description: ABOUT_DESCRIPTION,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  };
}

export function blogListJsonLd(
  posts: BlogPost[],
  page = 1,
  path = page === 1 ? "/blog_list" : `/blog_list?page=${page}`,
  name = BLOG_LIST_TITLE,
  description = BLOG_LIST_DESCRIPTION,
) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    name,
    description,
    url,
    inLanguage: "ko-KR",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      ...(post.seo ? { keywords: [post.seo.mainKeyword, ...post.seo.supportKeywords] } : {}),
      url: absoluteUrl(post.sourceUrl),
      datePublished: dateToIso(post.date),
      ...(post.modifiedDate ? { dateModified: dateToIso(post.modifiedDate) } : {}),
      image: absoluteUrl(post.heroImage),
    })),
  };
}

export function articleJsonLd(post: BlogPost) {
  const url = absoluteUrl(post.sourceUrl);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    ...(post.seo ? { keywords: [post.seo.mainKeyword, ...post.seo.supportKeywords] } : {}),
    url,
    image: absoluteUrl(post.heroImage),
    datePublished: dateToIso(post.date),
    ...(post.modifiedDate ? { dateModified: dateToIso(post.modifiedDate) } : {}),
    ...(post.verification ? { citation: post.verification.sources.map(({ url }) => url) } : {}),
    inLanguage: "ko-KR",
    author: {
      "@type": "Organization",
      "@id": BLOG_AUTHOR_URL,
      name: post.author ?? BLOG_AUTHOR_NAME,
      url: BLOG_AUTHOR_URL,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function videoWatchPath(slug: string) {
  return `/video/${encodeURIComponent(slug)}`;
}

export function videoThumbnailUrl(post: BlogPost) {
  return absoluteUrl(post.heroImage);
}

export function videoDescription(post: BlogPost) {
  return post.videoDescription ?? post.description;
}

export function videoObjectJsonLd(post: BlogPost) {
  if (!post.videoEmbedUrl) return undefined;

  const uploadDate = dateToIso(post.date);
  if (!uploadDate) return undefined;

  const videoUrl = absoluteUrl(videoWatchPath(post.slug));

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${videoUrl}#video`,
    name: post.videoTitle ?? `${post.title} 영상`,
    description: videoDescription(post),
    thumbnailUrl: videoThumbnailUrl(post),
    uploadDate,
    embedUrl: post.videoEmbedUrl,
    url: videoUrl,
    inLanguage: "ko-KR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function guideArticleJsonLd(guide: GuidePage, path: string) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.heading,
    description: guide.description,
    keywords: guide.keywords,
    url,
    image: OG_IMAGE,
    datePublished: dateToIso(guide.datePublished),
    dateModified: dateToIso(guide.dateModified),
    citation: guide.verification.sources.map(({ url: sourceUrl }) => sourceUrl),
    inLanguage: "ko-KR",
    author: {
      "@type": "Organization",
      "@id": BLOG_AUTHOR_URL,
      name: BLOG_AUTHOR_NAME,
      url: BLOG_AUTHOR_URL,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

export function faqPageJsonLd(faqs: Array<{ question: string; answer: string }>, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
