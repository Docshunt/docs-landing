"use client";

import { useState } from "react";

import { CalendarProgramAction } from "@/components/site/molecules/support-calendar/calendar-program-action";
import { CalendarProgramFacts } from "@/components/site/molecules/support-calendar/calendar-program-facts";
import { CalendarStatusLabel } from "@/components/site/molecules/support-calendar/calendar-status";
import type { groupByMonth } from "@/data/support-calendar/filters";

import styles from "./support-calendar.module.css";

const FIRST_ROWS = 6;

type CalendarMonthProps = {
  group: ReturnType<typeof groupByMonth>[number];
  unsureIds: ReadonlySet<string>;
  open: boolean;
  onToggle: () => void;
  appOrigin: string;
  campaign: string;
};

/** 한 달 묶음. 접힌 달과 여섯 개를 넘는 사업도 HTML에는 있어 검색 로봇이 읽는다. */
export function CalendarMonth({ group, unsureIds, open, onToggle, appOrigin, campaign }: CalendarMonthProps) {
  const [showAll, setShowAll] = useState(false);
  const rest = group.items.length - FIRST_ROWS;
  const openCount = group.items.filter(({ status }) => status === "open").length;
  const listId = `${group.month}-list`;

  return (
    <section className={styles.month} id={group.month} aria-labelledby={`${group.month}-title`}>
      <h2 className={styles.monthTitle} id={`${group.month}-title`}>
        <button type="button" aria-expanded={open} aria-controls={listId} onClick={onToggle}>
          {group.title}
          <span>{`${group.items.length}개${openCount ? `, 모집 중 ${openCount}개` : ""}`}</span>
        </button>
      </h2>
      {open ? null : (
        <p className={styles.preview} aria-hidden="true">
          {group.items
            .slice(0, 3)
            .map(({ name }) => name)
            .join(", ")}
        </p>
      )}
      <div id={listId} hidden={!open}>
        <ul className={styles.rows}>
          {group.items.map((item, index) => (
            <li className={styles.row} key={item.id} hidden={!showAll && index >= FIRST_ROWS}>
              <p className={styles.when}>
                <b>{item.monthLabel}</b>
                <CalendarStatusLabel item={item} />
              </p>
              <div className={styles.what}>
                <h3>{item.name}</h3>
                {item.noticeName ? <p className={styles.noticeName}>공고 이름: {item.noticeName}</p> : null}
                {item.target ? <p className={styles.target}>{item.target}</p> : null}
                <CalendarProgramFacts item={item} unsure={unsureIds.has(item.id)} />
              </div>
              <CalendarProgramAction
                item={item}
                appOrigin={appOrigin}
                campaign={campaign}
                className={styles.actions}
                buttonClassName={styles.action}
                linkClassName={styles.actionLink}
              />
            </li>
          ))}
        </ul>
        {rest > 0 ? (
          <button type="button" className={styles.more} aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>
            {showAll ? "접기" : `${group.title} 사업 ${rest}개 더 보기`}
          </button>
        ) : null}
      </div>
    </section>
  );
}
