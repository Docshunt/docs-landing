"use client";

import { useState } from "react";

import { CalendarProgramAction } from "@/components/site/molecules/support-calendar/calendar-program-action";
import { calendarCautions } from "@/components/site/molecules/support-calendar/calendar-program-facts";
import { CalendarStatusLabel } from "@/components/site/molecules/support-calendar/calendar-status";
import type { groupByMonth } from "@/data/support-calendar/filters";
import type { CalendarItem } from "@/data/support-calendar/types";

import styles from "./support-calendar.module.css";

const FIRST_ROWS = 20;

type CalendarTableProps = {
  groups: ReturnType<typeof groupByMonth>;
  unsureIds: ReadonlySet<string>;
  appOrigin: string;
  campaign: string;
};

/** 월별 보기와 같은 순서의 표. 처음에는 스무 개만 보인다. 휴대폰에서는 월 · 사업 두 칸만 남기고 나머지는 사업 칸 아래로 접는다. */
export function CalendarTable({ groups, unsureIds, appOrigin, campaign }: CalendarTableProps) {
  const [showAll, setShowAll] = useState(false);
  // 두 달에 걸친 사업은 표에 한 번만 나온다.
  const rows = [...new Set<CalendarItem>(groups.flatMap(({ items }) => items))];
  const rest = rows.length - FIRST_ROWS;

  return (
    <>
      <table className={styles.table}>
        <caption className={styles.srOnly}>지금 모집 중인 사업부터 예정 월이 빠른 순서로 놓은 지원사업 목록</caption>
        <thead>
          <tr>
            <th scope="col">예정 월</th>
            <th scope="col">사업</th>
            <th scope="col">대상</th>
            <th scope="col">부처</th>
            <th scope="col">상태</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item, index) => (
            <tr key={item.id} hidden={!showAll && index >= FIRST_ROWS}>
              <td className={styles.cellMonth}>{item.monthLabel}</td>
              <th scope="row" className={styles.cellName}>
                {item.name}
                {item.noticeName ? <span className={styles.noticeName}>공고 이름: {item.noticeName}</span> : null}
                <CalendarProgramAction
                  item={item}
                  appOrigin={appOrigin}
                  campaign={campaign}
                  className={styles.cellActions}
                  buttonClassName={styles.cellAction}
                  linkClassName={styles.cellAction}
                />
              </th>
              <td className={styles.cellTarget}>
                {item.target ?? "-"}
                {calendarCautions(item, unsureIds.has(item.id)).map((text) => (
                  <strong className={styles.cellCaution} key={text}>
                    {text}
                  </strong>
                ))}
              </td>
              <td className={styles.cellMinistry}>{item.ministry}</td>
              <td className={styles.cellStatus}>
                <CalendarStatusLabel item={item} />
                {item.noticeUrl ? (
                  <a className={styles.cellAction} href={item.noticeUrl} target="_blank" rel="noreferrer">
                    공고 보기
                  </a>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rest > 0 ? (
        <button type="button" className={styles.more} aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>
          {showAll ? "접기" : `사업 ${rest}개 더 보기`}
        </button>
      ) : null}
    </>
  );
}
