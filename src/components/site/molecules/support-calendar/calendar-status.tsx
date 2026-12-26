import type { CalendarItem } from "@/data/support-calendar/types";

import styles from "./support-calendar-parts.module.css";

const STATUS_LABEL = {
  planned: "공고 예정",
  checking: "공고 확인 중",
  announced: "공고 나옴, 신청 날짜는 따로 안내",
  scheduled: "접수 예정",
  open: "모집 중",
  closed: "마감",
} as const;

/** 상시·미정처럼 예정 월이 없는 사업은 월 칸이 곧 상태라 아무것도 그리지 않는다. */
export function CalendarStatusLabel({ item }: { item: CalendarItem }) {
  if (item.status === "planned" && !item.months.length) return null;
  return (
    <span className={styles.status} data-status={item.status}>
      {(item.status === "scheduled" && item.opensLabel) || STATUS_LABEL[item.status]}
      {(item.status === "open" || item.status === "scheduled") && item.closesLabel ? (
        <span className={styles.closes}>{item.closesLabel}</span>
      ) : null}
    </span>
  );
}
