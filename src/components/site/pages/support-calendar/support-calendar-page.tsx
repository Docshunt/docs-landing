import { SupportCalendarTemplate } from "@/components/site/templates/support-calendar/support-calendar-template";
import { CALENDAR_PATH, calendarItems } from "@/data/support-calendar";
import { SUPPORT_CALENDAR_DESCRIPTION, SUPPORT_CALENDAR_KEYWORDS, SUPPORT_CALENDAR_TITLE, buildPageMetadata } from "@/seo/metadata";

type SupportCalendarPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** 거른 주소(?stage=pre)도 대표 주소는 하나다. */
export const metadata = buildPageMetadata({
  title: SUPPORT_CALENDAR_TITLE,
  description: SUPPORT_CALENDAR_DESCRIPTION,
  path: CALENDAR_PATH,
  keywords: SUPPORT_CALENDAR_KEYWORDS,
});

export default async function SupportCalendarPage({ searchParams }: SupportCalendarPageProps) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    for (const text of [value ?? []].flat()) search.append(key, text);
  }
  return <SupportCalendarTemplate items={calendarItems()} initialSearch={search.toString()} />;
}
