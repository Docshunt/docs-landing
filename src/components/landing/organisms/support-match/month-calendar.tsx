import type { MatchedNotice } from "@/data/startup-programs-2027/open-notices";

import styles from "./month-calendar.module.css";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const LAST_MONTH = "2027-12";
const VISIBLE_TITLES = 2;

/** 한국 시간 기준 날짜(YYYY-MM-DD) */
export const kstDate = (time: number) => new Date(time + 9 * 3_600_000).toISOString().slice(0, 10);

const shiftMonth = (month: string, by: number) =>
  new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)) - 1 + by, 1)).toISOString().slice(0, 7);

export function dayLabel(date: string) {
  return `${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일(${WEEKDAYS[new Date(date).getUTCDay()]})`;
}

/** 좁은 칸에서 사업 이름이 먼저 보이게 앞의 지역과 연도를 뺀다. */
const shortTitle = (title: string) => title.replace(/^\[[^\]]*\]\s*/, "").replace(/^20\d\d년도?\s*/, "");

type MonthCalendarProps = {
  /** 날짜별로 마감하는 모집 중 공고 */
  closings: ReadonlyMap<string, readonly MatchedNotice[]>;
  month: string;
  now: number;
  selectedDay: string;
  onMonth: (month: string) => void;
  onDay: (date: string) => void;
};

export function MonthCalendar({ closings, month, now, selectedDay, onMonth, onDay }: MonthCalendarProps) {
  const today = kstDate(now);
  const first = new Date(`${month}-01`);
  const size = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const days = Array.from({ length: size }, (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`);

  return (
    <div className={styles.calendar}>
      <div className={styles.nav}>
        <button type="button" aria-label="이전 달" disabled={month <= today.slice(0, 7)} onClick={() => onMonth(shiftMonth(month, -1))}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="m14 6-6 6 6 6" />
          </svg>
        </button>
        <h3 aria-live="polite">
          {first.getUTCFullYear()}년 {first.getUTCMonth() + 1}월
        </h3>
        <button type="button" aria-label="다음 달" disabled={month >= LAST_MONTH} onClick={() => onMonth(shiftMonth(month, 1))}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="m10 6 6 6-6 6" />
          </svg>
        </button>
      </div>
      <div className={styles.grid} aria-hidden="true">
        {WEEKDAYS.map((name) => (
          <span className={styles.weekday} key={name}>
            {name}
          </span>
        ))}
      </div>
      <div className={`${styles.grid} ${styles.days}`}>
        {days.map((date, index) => {
          const items = closings.get(date) ?? [];
          const style = index === 0 ? { gridColumnStart: first.getUTCDay() + 1 } : undefined;
          const number = <span className={date === today ? styles.today : styles.number}>{index + 1}</span>;
          if (items.length === 0)
            return (
              <div className={styles.day} key={date} style={style}>
                {number}
              </div>
            );
          return (
            <button
              type="button"
              className={styles.day}
              key={date}
              style={style}
              aria-label={`${dayLabel(date)} 마감 ${items.length}개`}
              aria-pressed={date === selectedDay}
              onClick={() => onDay(date === selectedDay ? "" : date)}
            >
              {number}
              <span className={styles.count}>
                마감 <b>{items.length}</b>
              </span>
              {items.slice(0, VISIBLE_TITLES).map(({ notice }) => (
                <span className={styles.name} key={notice.id}>
                  {shortTitle(notice.title)}
                </span>
              ))}
            </button>
          );
        })}
      </div>
    </div>
  );
}
