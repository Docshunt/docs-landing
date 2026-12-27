import { useState } from "react";

import type { MatchedProgram, ProgramGroup } from "@/data/startup-programs-2027/match";

import styles from "./startup-programs-2027.module.css";

const VISIBLE_COUNT = 5;

function ProgramRow({ match: { program, status, reason } }: { match: MatchedProgram }) {
  return (
    <li className={styles.row}>
      <details>
        <summary>
          <span className={styles.rowName}>{program.name}</span>
          <span className={styles.rowMeta}>
            {program.type} · {program.agency}
          </span>
          <span className={status === "fit" ? styles.rowFit : styles.rowCheck}>
            {status === "fit" ? `조건이 맞아요 · ${reason}` : reason}
          </span>
        </summary>
        <dl className={styles.rowDetail}>
          <dt>지원대상</dt>
          <dd>{program.target}</dd>
          <dt>공고 시기</dt>
          <dd>{program.when || "아직 정해지지 않았어요"}</dd>
        </dl>
      </details>
    </li>
  );
}

function MonthGroup({ group }: { group: ProgramGroup }) {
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
          <ProgramRow key={match.program.id} match={match} />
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

export function ProgramList({ groups }: { groups: readonly ProgramGroup[] }) {
  return groups.map((group) => <MonthGroup key={group.key} group={group} />);
}
