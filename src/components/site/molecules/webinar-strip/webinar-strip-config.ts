// 서버 컴포넌트에서도 값을 읽어야 하므로 "use client" 파일과 분리한다.
export const WEBINAR_POST_SLUG = "docshunt-loudmakers-free-webinar";
export const WEBINAR_POST_PATH = `/blog_detail/${WEBINAR_POST_SLUG}`;
// 웨비나가 끝나는 2026-12-15 21:00(KST) 이후에는 띠배너를 숨긴다.
export const WEBINAR_END = Date.parse("2026-12-15T21:00:00+09:00");
