import Link from "next/link";

import { CALENDAR_SOURCE_URL } from "@/data/support-calendar";

import styles from "./support-calendar-notes.module.css";

export function SupportCalendarHeader() {
  return (
    <header className={styles.header}>
      <h1>2027 지원사업 캘린더</h1>
      <p>
        2026.12.24 <a href={CALENDAR_SOURCE_URL}>통합공고</a> 기준 · 예정 월은 바뀔 수 있어요
      </p>
    </header>
  );
}

export function SupportCalendarNotes({ direct }: { direct: number }) {
  return (
    <section className={styles.notes} aria-labelledby="calendar-notes">
      <h2 id="calendar-notes">보기 전에 알아 두세요</h2>
      <ul>
        <li>
          예정 월은 바뀔 수 있어요. 2026년 초기창업패키지는 2025년 12월 예정이었지만 2026년 1월 23일에 공고가 나왔어요. 실제 공고가 확인된
          사업만 모집 중으로 바꿔요.
        </li>
        <li>
          통합공고의 중앙부처 사업 110개 가운데 창업기업과 예비창업자가 직접 신청하는 {direct}개를 먼저 보여 드려요. 주관기관·교육생 모집은
          위에서 켜면 함께 보여요. 2027년에 창업기업을 모집하지 않는 사업 7개와 지방정부 사업은 넣지 않았어요.
        </li>
        <li>중소벤처기업부 예비창업패키지는 2027 통합공고에 없어요.</li>
        <li>지원 자격과 금액은 사업별 모집공고에서 꼭 확인하세요.</li>
      </ul>
      <p className={styles.links}>
        <a href={CALENDAR_SOURCE_URL}>통합공고 원문 (중소벤처기업부 공고 제2026-693호)</a>
        <Link href="/guides/startup-integrated-notice">통합공고 예산과 바뀐 점 정리</Link>
        <Link href="/this-week">이번 주에 마감하는 공고</Link>
      </p>
    </section>
  );
}
