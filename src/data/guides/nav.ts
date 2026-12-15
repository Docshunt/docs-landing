/**
 * 푸터와 목록 상자에 쓰는 안내 페이지 링크. 홈·가격 푸터는 브라우저로 내려가는 코드라서
 * 본문 데이터(index.ts)를 불러오지 않는다. 안내 페이지를 더하면 여기에도 한 줄 더한다(test:seo가 확인).
 */
export const GUIDE_NAV = [
  { href: "/guides/startup-integrated-notice", label: "창업지원사업 통합공고 정리" },
  { href: "/guides/early-startup-package", label: "초기창업패키지 사업계획서 작성법" },
];
