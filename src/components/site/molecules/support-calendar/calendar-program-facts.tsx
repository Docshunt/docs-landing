import type { CalendarItem } from "@/data/support-calendar/types";

import styles from "./support-calendar-parts.module.css";

const APPLICANT_NOTE: Record<string, string> = { 주관기관: "주관기관 모집", "학생·교육생": "학생·교육생 모집" };

/** 놓치면 안 되는 조건. unsure는 고른 조건이 되는지 원문만으로 알 수 없는 사업이다. */
export function calendarCautions(item: CalendarItem, unsure: boolean) {
  return [
    unsure ? "대상은 원문 확인" : null,
    item.isLoan ? (item.hasGuarantee ? "융자·보증" : "갚아야 하는 융자") : null,
    item.regionNote ? `지역 조건: ${item.regionNote}` : null,
    item.direct ? null : (APPLICANT_NOTE[item.applicant] ?? "창업기업 모집 아님"),
  ].filter((text) => text !== null);
}

/** 부처·분야·주의할 조건·원문 쪽. 공고문이 나왔으면 통합공고 쪽 대신 그 공고로 잇는다. */
export function CalendarProgramFacts({ item, unsure }: { item: CalendarItem; unsure: boolean }) {
  const cautions = calendarCautions(item, unsure);
  return (
    <p className={styles.facts}>
      <span>{item.ministry}</span>
      {cautions.includes(item.field) ? null : <span>{item.field}</span>}
      {cautions.map((text) => (
        <strong key={text}>{text}</strong>
      ))}
      {item.noticeUrl ? (
        <a href={item.noticeUrl} target="_blank" rel="noreferrer">
          공고 보기
        </a>
      ) : (
        <span>통합공고 {item.page}쪽</span>
      )}
    </p>
  );
}
