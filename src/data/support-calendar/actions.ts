import { GUIDE_PAGES } from "@/data/guides";

/** 사업마다 잇는 곳. form은 앱의 지난 공고 양식, guide는 준비 방법을 적은 안내 페이지다. 둘 다 없는 사업에는 아무것도 그리지 않는다. */
export type CalendarAction = { form: { path: string; label: string } | null; guide: string | null };

/** 사업 id → 안내 페이지. 뒤에 #위치를 붙일 수 있다. */
export const CALENDAR_GUIDES: Record<string, `/guides/${string}`> = {
  "modoo-startup": "/guides/startup-integrated-notice#pre-startup",
  "early-startup-package": "/guides/early-startup-package",
  "startup-leap-package": "/guides/startup-leap-package",
  "youth-startup-academy": "/guides/youth-startup-academy",
  "startup-centered-university": "/guides/startup-central-university",
  "regional-startup-package": "/guides/regional-startup-package",
  "restart-package": "/guides/restart-success-package",
  "global-company-collab": "/guides/global-corporate-collaboration",
};

/** 안내 페이지 없이 앱에 지난 공고 양식만 있는 사업 */
const FORMS_WITHOUT_GUIDE: Record<string, string> = {
  // 2026년 초격차 스타트업 프로젝트(DIPS) 양식
  dips: "/f/template?detailNoticeId=8e3e5f10-01ee-12fb-8a45-9bb433813ab3",
};

const PAST_FORM_LABEL = "지난 공고 양식으로 미리 써 보기";

/**
 * 양식 링크는 안내 페이지의 시작 버튼(startButton)을 그대로 따른다. 2027 공고가 나와 그 버튼을 새 양식으로 바꾸면 여기도 함께 바뀐다.
 * 버튼 글자에 2026이 있을 때만 지난 공고 양식이라고 적는다.
 */
export function calendarAction(id: string): CalendarAction | null {
  const guide = CALENDAR_GUIDES[id] ?? null;
  const start = GUIDE_PAGES.find(({ slug }) => guide?.split("#")[0] === `/guides/${slug}`)?.startButton;
  if (start?.path.startsWith("/f/template")) {
    return { guide, form: { path: start.path, label: start.label.includes("2026") ? PAST_FORM_LABEL : "공고 양식으로 쓰기" } };
  }
  const path = FORMS_WITHOUT_GUIDE[id];
  if (!guide && !path) return null;
  return { guide, form: path ? { path, label: PAST_FORM_LABEL } : null };
}
