/**
 * 해마다 같은 주소로 고쳐 쓰는 `/guides/<slug>` 안내 페이지의 데이터 형식.
 * 문장 안의 `[글자](/주소)`는 링크로 그린다. 내부 주소는 빌드 때 실제 페이지가 있는지 확인한다.
 */
export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "note"; title: string; text: string }
  | { type: "subheading"; text: string }
  /** 만든 예시 문장. 화면에는 '예시'와 실제 합격작이 아니라는 안내가 붙는다. */
  | { type: "example"; title: string; before: string; after: string };

export type GuideSection = {
  id: string;
  heading: string;
  blocks: GuideBlock[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuideSource = {
  label: string;
  url: string;
};

export type GuidePage = {
  slug: string;
  /** 검색 결과·탭에 쓰는 제목 */
  title: string;
  /** 화면 맨 위 제목 */
  heading: string;
  description: string;
  keywords: string[];
  /** "2026.12.15" 형식 */
  datePublished: string;
  dateModified: string;
  /** 맨 위 상태 상자. 공고 전에는 몇 년 기준인지, 공고 뒤에는 공고 번호·날짜를 쓴다. */
  status: {
    title: string;
    text: string;
    checkedAt: string;
  };
  lead: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  /** 함께 볼 블로그 글 slug. 없는 slug면 빌드가 실패한다. */
  relatedPostSlugs: string[];
  /** 아래 버튼 위 한 줄 */
  ctaText: string;
  verification: {
    note: string;
    sources: GuideSource[];
  };
};
