/**
 * 해마다 같은 주소로 고쳐 쓰는 `/guides/<slug>` 안내 페이지의 데이터 형식.
 * 문장 안의 `[글자](/주소)`는 링크로 그린다. 내부 주소는 빌드 때 실제 페이지가 있는지 확인한다.
 */
export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption: string; columns: string[]; rows: (string | { noticeId: string; label: string })[][]; note?: string }
  | { type: "note"; title: string; text: string }
  | { type: "subheading"; text: string }
  | { type: "programComparison"; items: { name: string; summary: string; links: { label: string; href: string }[] }[] }
  /** 만든 예시 문장. 화면에는 '예시'와 실제 합격작이 아니라는 안내가 붙는다. */
  | {
      type: "example";
      title: string;
      before: string;
      after: string;
      writingNotes?: { evidence: string; formLocation: string };
    }
  /** 공고 양식의 한 칸을 채운 예시. 누구나 틀리기 쉬운 점(check), 그렇게 쓴 까닭, 독자가 바꿀 곳을 함께 보여 준다. */
  | {
      type: "filledForm";
      title: string;
      content: (FilledFormPoints | Extract<GuideBlock, { type: "table" }>)[];
      check?: string;
      why: string;
      swap: string;
      /** 표 바로 아래에 두는 글 안 링크. 끝의 formLinks와 같은 값을 쓴다. */
      formLink?: FormLink & { until: string; note: string };
    }
  /** 앱에서 공고 양식을 여는 링크 묶음. until(시간대까지 쓴 ISO 8601)이 지나면 배포 없이 사라진다. */
  | { type: "formLinks"; text: string; until: string; links: FormLink[] }
  /** 공고 트랙별 2단 CTA 카드(/start?notice=... + /support-programs/...). until이 지나면 작성 CTA만 숨긴다. */
  | {
      type: "trackCards";
      until: string;
      pcNote?: string;
      cards: {
        title: string;
        badge?: string;
        summary: string;
        highlights: string[];
        caution?: string;
        /** 앱 공고 상세(/f/template?detailNoticeId=notice:{UUID})의 첨부 파일 탭으로 바로 여는 링크 문구 */
        attachmentLinkLabel?: string;
        noticeId: string;
        utmContent: string;
      }[];
    };

export type FormLink = { path: `/${string}`; label: string };

export type FilledFormPoints = { type: "points"; heading: string; items: string[] };

export type GuideSection = {
  id: string;
  heading: string;
  /** 상단 바로가기 링크 글자. 지정한 섹션이 있으면 공용 기본 맵 대신 이 순서대로 그린다. */
  shortcutLabel?: string;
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
    /** 이 시각(시간대까지 쓴 ISO 8601)부터 제목과 문구를 바꿔 보여 준다. 접수 마감처럼 정해진 시각에만 쓴다. */
    after?: { at: string; title: string; text: string };
  };
  /** 시작 버튼의 앱 안 도착지("/business-plan")와 글자. 없으면 앱 기본 사업계획서 버튼을 쓴다. */
  startButton?: { path: `/${string}`; label: string };
  /** 첫 표 바로 아래 버튼만 우리 사이트의 다른 페이지로 보낼 때 쓴다. startLabel은 그 아래에서 startButton 도착지로 바로 가는 작은 링크의 글자다. */
  topLink?: { href: `/${string}`; label: string; startLabel: string };
  /** 상단 기본 시작 버튼을 숨기고 본문 트랙 카드 CTA로 집중할 때 true */
  hideTopCta?: boolean;
  /** 상태 상자 아래에 두는 3초 자가 분기 묶음 */
  quickBranches?: {
    title: string;
    items: Extract<GuideBlock, { type: "programComparison" }>["items"];
  };
  /** 첫 화면에서 보이게 시작 버튼 위에 두는 짧은 요약표 */
  summary?: Extract<GuideBlock, { type: "table" }>;
  lead: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  /** 함께 볼 블로그 글 slug. 없는 slug면 빌드가 실패한다. */
  relatedPostSlugs: string[];
  /** 아래 버튼 위 한 줄 */
  ctaText: string;
  /** 아래 버튼 밑 보조 안내 한 줄 (예: PC 크롬 권장) */
  ctaNote?: string;
  verification: {
    note: string;
    sources: GuideSource[];
  };
};
