import { JsonLd } from "@/components/json-ld";
import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { SupportCalendar } from "@/components/site/organisms/support-calendar/support-calendar";
import { SupportCalendarHeader, SupportCalendarNotes } from "@/components/site/organisms/support-calendar/support-calendar-notes";
import { CALENDAR_PATH, thisMonth } from "@/data/support-calendar";
import type { CalendarItem } from "@/data/support-calendar/types";
import { APP_URL, SUPPORT_CALENDAR_DESCRIPTION, SUPPORT_CALENDAR_TITLE, breadcrumbJsonLd, webPageJsonLd } from "@/seo/metadata";

import styles from "./support-calendar-template.module.css";

export function SupportCalendarTemplate({ items, initialSearch }: { items: CalendarItem[]; initialSearch: string }) {
  return (
    <BlogPageShell mainClassName={styles.main ?? ""} pageClassName="support-calendar-page">
      <JsonLd data={webPageJsonLd({ name: SUPPORT_CALENDAR_TITLE, description: SUPPORT_CALENDAR_DESCRIPTION, path: CALENDAR_PATH })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "2027 지원사업 캘린더", path: CALENDAR_PATH },
        ])}
      />
      <SupportCalendarHeader />
      <SupportCalendar
        items={items}
        initialSearch={initialSearch}
        currentMonth={thisMonth()}
        appOrigin={APP_URL}
        campaign="support-calendar"
      />
      <SupportCalendarNotes direct={items.filter(({ direct }) => direct).length} />
    </BlogPageShell>
  );
}
