import { useState } from "react";

import { noticeLabel, noticePeriod, type MatchedProgram, type ProgramGroup } from "@/data/startup-programs-2027/match";

import styles from "./startup-programs-2027.module.css";

const VISIBLE_COUNT = 5;

function ProgramRow({ match: { program, status, reason }, now }: { match: MatchedProgram; now: Date }) {
  const { notice } = program;
  const recruiting = noticeLabel(program, now);
  const period = notice && noticePeriod(notice);
  return (
    <li className={styles.row}>
      <details>
        <summary>
          <span className={styles.rowName}>{program.name}</span>
          <span className={styles.rowMeta}>
            {program.type} · {program.agency}
          </span>
          {recruiting && <span className={styles.rowNotice}>{recruiting}</span>}
          <span className={status === "fit" ? styles.rowFit : styles.rowCheck}>
            {status === "fit" ? `조건이 맞아요 · ${reason}` : reason}
          </span>
        </summary>
        <dl className={styles.rowDetail}>
          <dt>지원대상</dt>
          <dd>{program.target}</dd>
          <dt>공고 시기</dt>
          <dd>{program.when || "아직 정해지지 않았어요"}</dd>
          {period && (
            <>
              <dt>접수 기간</dt>
              <dd>
                {period}
                {notice.periodNote && (
                  <>
                    <br />
                    {notice.periodNote}
                  </>
                )}
              </dd>
            </>
          )}
          {notice && (
            <>
              <dt>공고</dt>
              <dd>
                <a className={styles.noticeLink} href={notice.url} target="_blank" rel="noreferrer">
                  공고 원문 보기
                </a>
              </dd>
            </>
          )}
        </dl>
      </details>
    </li>
  );
}

function MonthGroup({ group, now }: { group: ProgramGroup; now: Date }) {
  const [expanded, setExpanded] = useState(false);
  const items = expanded ? group.items : group.items.slice(0, VISIBLE_COUNT);
  const hidden = group.items.length - items.length;
  return (
    <section className={styles.month}>
      <h3>
        {group.title} <span>{group.items.length}개</span>
      </h3>
      <ul>
        {items.map((match) => (
          <ProgramRow key={match.program.id} match={match} now={now} />
        ))}
      </ul>
      {hidden > 0 && (
        <button className={styles.more} type="button" onClick={() => setExpanded(true)}>
          {hidden}개 더 보기
        </button>
      )}
    </section>
  );
}

export function ProgramList({ groups, now }: { groups: readonly ProgramGroup[]; now: Date }) {
  return groups.map((group) => <MonthGroup key={group.key} group={group} now={now} />);
}
