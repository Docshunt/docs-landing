import { JsonLd } from "@/components/json-ld";
import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { SupportCalendar } from "@/components/site/organisms/support-calendar/support-calendar";
import {
  SupportCalendarHeader,
  SupportCalendarNotes,
  SupportCalendarStart,
} from "@/components/site/organisms/support-calendar/support-calendar-notes";
import { CALENDAR_PATH, startMonth } from "@/data/support-calendar";
import type { CalendarItem } from "@/data/support-calendar/types";
import { APP_URL, SUPPORT_CALENDAR_DESCRIPTION, SUPPORT_CALENDAR_TITLE, breadcrumbJsonLd, webPageJsonLd } from "@/seo/metadata";

import styles from "./support-calendar-template.module.css";

const CAMPAIGN = "support-calendar";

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
      <SupportCalendar items={items} initialSearch={initialSearch} startMonth={startMonth()} appOrigin={APP_URL} campaign={CAMPAIGN} />
      <SupportCalendarStart appOrigin={APP_URL} campaign={CAMPAIGN} />
      <SupportCalendarNotes direct={items.filter(({ direct }) => direct).length} />
    </BlogPageShell>
  );
}
