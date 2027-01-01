/**
 * 푸터와 목록 상자에 쓰는 안내 페이지 링크. 홈·가격 푸터는 브라우저로 내려가는 코드라서
 * 본문 데이터(index.ts)를 불러오지 않는다. 짧은 이름(footer*)은 푸터에서만 쓴다. 안내 페이지를 더하면 맞는 묶음에 한 줄 더한다(test:seo가 확인).
 */
export const GUIDE_NAV_GROUPS = [
  {
    title: "창업지원사업 안내",
    footerTitle: "창업지원사업",
    links: [
      { href: "/guides/startup-integrated-notice", label: "창업지원사업 통합공고 정리", footerLabel: "통합공고 정리" },
      { href: "/guides/early-startup-package", label: "2027 초기창업패키지 일정·사업계획서", footerLabel: "초기창업패키지" },
      { href: "/guides/startup-leap-package", label: "2027 창업도약패키지 자격·사업계획서", footerLabel: "창업도약패키지" },
      { href: "/guides/youth-startup-academy", label: "청년창업사관학교 사업계획서 작성법", footerLabel: "청년창업사관학교" },
      { href: "/guides/startup-central-university", label: "창업중심대학 사업계획서 작성법", footerLabel: "창업중심대학" },
      { href: "/guides/restart-success-package", label: "재도전성공패키지 자격·사업계획서 정리", footerLabel: "재도전성공패키지" },
      { href: "/guides/regional-startup-package", label: "지역창업패키지 자격·사업계획서 정리", footerLabel: "지역창업패키지" },
    ],
  },
  {
    title: "수출지원사업 안내",
    footerTitle: "수출지원사업",
    links: [
      { href: "/guides/export-support-programs", label: "중소기업 수출지원사업 통합공고 정리", footerLabel: "통합공고 정리" },
      { href: "/guides/export-voucher", label: "수출바우처 신청·제출서류 정리", footerLabel: "수출바우처" },
      { href: "/guides/global-strong-smes", label: "글로벌 강소기업 1,000+ 자격·혜택 정리", footerLabel: "글로벌 강소기업 1,000+" },
      { href: "/guides/global-corporate-collaboration", label: "글로벌 기업 협업(창구·엔업) 정리", footerLabel: "글로벌 기업 협업" },
    ],
  },
  {
    title: "제조혁신·스마트공장 안내",
    footerTitle: "제조혁신",
    links: [
      { href: "/guides/smart-factory-2027", label: "2027 스마트공장 양식·트랙 선택 가이드", footerLabel: "스마트공장" },
      {
        href: "/guides/manufacturing-robot-automation-2027",
        label: "2027 로봇활용 제조혁신·공정자동화 가이드",
        footerLabel: "로봇·공정자동화",
      },
    ],
  },
];

export const GUIDE_NAV = GUIDE_NAV_GROUPS.flatMap(({ links }) => links);
