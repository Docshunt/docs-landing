import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { closingTimeLabel, type MatchedNotice } from "@/data/startup-programs-2027/open-notices";

import styles from "./month-calendar.module.css";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const NO_DATE = "마감일 없음";
const VISIBLE_TITLES = 2;

/** 한국 시간 기준 날짜(YYYY-MM-DD) */
const kstDate = (time: number) => new Date(time + 9 * 3_600_000).toISOString().slice(0, 10);

const shiftMonth = (month: string, by: number) =>
  new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5)) - 1 + by, 1)).toISOString().slice(0, 7);

function dayLabel(date: string) {
  return `${Number(date.slice(5, 7))}월 ${Number(date.slice(8))}일(${WEEKDAYS[new Date(date).getUTCDay()]})`;
}

/** 좁은 칸에서 사업 이름이 먼저 보이게 앞의 지역과 연도를 뺀다. */
const shortTitle = (title: string) => title.replace(/^\[[^\]]*\]\s*/, "").replace(/^20\d\d년도?\s*/, "");

type MonthCalendarProps = {
  /** 날짜별로 마감하는 모집 중 공고 */
  closings: ReadonlyMap<string, readonly MatchedNotice[]>;
  lastMonth: string;
  month: string;
  now: number;
  selectedDay: string;
  onMonth: (month: string) => void;
  onDay: (date: string) => void;
};

function MonthCalendar({ closings, lastMonth, month, now, selectedDay, onMonth, onDay }: MonthCalendarProps) {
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
        <button type="button" aria-label="다음 달" disabled={month >= lastMonth} onClick={() => onMonth(shiftMonth(month, 1))}>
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
              <div className={`${styles.day} ${date < today ? styles.past : ""}`} key={date} style={style}>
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
              aria-haspopup="dialog"
              aria-expanded={date === selectedDay}
              onClick={() => onDay(date)}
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

type ClosingDialogProps = { title: string; matches: readonly MatchedNotice[]; onClose: () => void };

/** 목록을 달력 아래에 두면 화면 밖에서 바뀌어 눌린 줄 모른다. 누른 자리에서 바로 띄운다. */
function ClosingDialog({ title, matches, onClose }: ClosingDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className={styles.sheet}>
        <header>
          <h3>
            {title} <span>{matches.length}개</span>
          </h3>
          <button type="button" aria-label="닫기" onClick={onClose}>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <ul>
          {matches.map(({ notice }) => (
            <li key={notice.id}>
              <Link prefetch={false} href={`/support-programs/${encodeURIComponent(notice.id)}`}>
                <strong>{notice.title}</strong>
                <span>
                  {[closingTimeLabel(notice), notice.regions.join("·") || "전국", notice.amount, notice.agency].filter(Boolean).join(" · ")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}

type ClosingCalendarProps = { matches: readonly MatchedNotice[]; now: number };

/** 모집 중인 공고를 마감일 달력으로 보여 준다. 날짜를 누르면 그날 마감하는 공고가 뜬다. */
export function ClosingCalendar({ matches, now }: ClosingCalendarProps) {
  const thisMonth = kstDate(now).slice(0, 7);
  const [month, setMonth] = useState(thisMonth);
  const [day, setDay] = useState("");
  const closings = useMemo(() => {
    const days = new Map<string, MatchedNotice[]>();
    for (const match of matches) {
      const key = match.notice.closesAt ? kstDate(match.notice.closesAt) : NO_DATE;
      days.set(key, [...(days.get(key) ?? []), match]);
    }
    return days;
  }, [matches]);
  const lastMonth = [...closings.keys()].reduce(
    (last, key) => (key !== NO_DATE && key.slice(0, 7) > last ? key.slice(0, 7) : last),
    thisMonth,
  );
  const noDate = closings.get(NO_DATE);
  const selected = closings.get(day);

  return (
    <>
      <MonthCalendar
        closings={closings}
        lastMonth={lastMonth}
        month={month}
        now={now}
        selectedDay={day}
        onDay={setDay}
        onMonth={setMonth}
      />
      {noDate && (
        <button type="button" className={styles.noDate} aria-haspopup="dialog" onClick={() => setDay(NO_DATE)}>
          마감일이 정해지지 않은 공고 <span>{noDate.length}개</span>
        </button>
      )}
      {selected && (
        <ClosingDialog
          title={day === NO_DATE ? "마감일이 정해지지 않은 공고" : `${dayLabel(day)} 마감`}
          matches={selected}
          onClose={() => setDay("")}
        />
      )}
    </>
  );
}
