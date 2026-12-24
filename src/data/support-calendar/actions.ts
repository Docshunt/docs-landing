/**
 * 사업마다 버튼 하나. 안내 페이지가 있으면 그 페이지(href), 없고 앱에 지난 공고 양식이 있으면 그 양식(noticeId)으로 간다.
 * 둘 다 없는 사업은 적지 않는다. 그 사업에는 버튼이 나오지 않는다.
 */
export type CalendarAction = { href: `/guides/${string}` } | { noticeId: string };

export const CALENDAR_ACTIONS: Record<string, CalendarAction> = {
  "modoo-startup": { href: "/guides/startup-integrated-notice#pre-startup" },
  "early-startup-package": { href: "/guides/early-startup-package" },
  "startup-leap-package": { href: "/guides/startup-leap-package" },
  "youth-startup-academy": { href: "/guides/youth-startup-academy" },
  "startup-centered-university": { href: "/guides/startup-central-university" },
  "regional-startup-package": { href: "/guides/regional-startup-package" },
  "restart-package": { href: "/guides/restart-success-package" },
  "global-company-collab": { href: "/guides/global-corporate-collaboration" },
  // 2026년 초격차 스타트업 프로젝트(DIPS) 양식
  dips: { noticeId: "8e3e5f10-01ee-12fb-8a45-9bb433813ab3" },
};
