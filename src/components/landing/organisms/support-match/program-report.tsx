import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { trackSupportMatch } from "@/components/landing/data/analytics";
import { landingStartUrl } from "@/components/landing/data/start-url";
import { upcomingMonth, type MatchedProgram, type ProgramGroup } from "@/data/startup-programs-2027/match";
import type { MatchedNotice } from "@/data/startup-programs-2027/open-notices";
import {
  budgetLabel,
  NOTICE_URL,
  PICK_NOTE,
  officeLabel,
  whenLabel,
  type ProgramDetails,
  type ProgramReport,
} from "@/data/startup-programs-2027/report";
import { APP_URL } from "@/seo/metadata";

import weekly from "../weekly-notices/weekly-notices-section.module.css";
import { dayLabel, kstDate, MonthCalendar } from "./month-calendar";
import styles from "./program-report.module.css";

const VISIBLE_ROWS = 10;
const isMonth = (key: string) => /^\d/.test(key);

function PickCard({ match: { program }, details }: { match: MatchedProgram; details: ProgramDetails }) {
  const detail = details[program.id];
  const budget = budgetLabel(program);
  const items = [
    ["지원내용", detail?.support],
    ["지원대상", program.target],
    ["공고 시기", whenLabel(program)],
    ["전체 예산", budget],
    ["담당", officeLabel(program, detail)],
  ].filter(([, value]) => value);
  return (
    <li className={styles.pick} id={`program-${program.id}`}>
      <details>
        <summary>
          <span>
            <strong>{program.name}</strong>
            {[whenLabel(program), program.type, budget && `예산 ${budget}`].filter(Boolean).join(" · ")}
          </span>
        </summary>
        <p>{detail?.overview ?? `${program.region} · ${program.type}`}</p>
        <dl>
          {items.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </details>
    </li>
  );
}

type ProgramRowProps = { match: MatchedProgram; details: ProgramDetails; isPicked?: boolean };

function ProgramRow({ match: { program, reason }, details, isPicked }: ProgramRowProps) {
  const support = details[program.id]?.support;
  return (
    <li className={styles.row} id={isPicked ? undefined : `program-${program.id}`}>
      <h4>{program.name}</h4>
      {reason ? <p className={styles.reason}>세부조건: {reason}</p> : support && <p>{support}</p>}
      <p className={styles.meta}>{[whenLabel(program), program.target, program.agency].join(" · ")}</p>
    </li>
  );
}

type MonthRowsProps = { group: ProgramGroup; details: ProgramDetails; expanded: boolean; pickedIds: ReadonlySet<number> };

function MonthRows({ group, details, expanded, pickedIds }: MonthRowsProps) {
  const [open, setOpen] = useState(expanded);
  const items = open ? group.items : group.items.slice(0, VISIBLE_ROWS);
  return (
    <section className={styles.month} aria-live="polite">
      <h3>
        {groupName(group)} <span>{group.items.length}개</span>
      </h3>
      <ul className={styles.list}>
        {items.map((match) => (
          <ProgramRow key={match.program.id} match={match} details={details} isPicked={pickedIds.has(match.program.id)} />
        ))}
      </ul>
      {group.items.length > items.length && (
        <button type="button" className={styles.more} onClick={() => setOpen(true)}>
          {group.items.length - items.length}개 더 보기
        </button>
      )}
    </section>
  );
}

const groupName = ({ key, title }: ProgramGroup) => (isMonth(key) ? `${title.replace(" 공고 예정", "")}에 나올 사업` : title);

function ClosingRows({ date, matches }: { date: string; matches: readonly MatchedNotice[] }) {
  return (
    <section className={styles.month} aria-live="polite">
      <h3>
        {dayLabel(date)} 마감 <span>{matches.length}개</span>
      </h3>
      <ul className={styles.list}>
        {matches.map(({ notice }) => (
          <li className={styles.row} key={notice.id}>
            <h4>
              <Link prefetch={false} href={`/support-programs/${encodeURIComponent(notice.id)}`}>
                {notice.title}
              </Link>
            </h4>
            <p className={styles.meta}>
              {[notice.closingTime, notice.regions.join("·") || "전국", notice.amount, notice.agency].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

type ProgramReportViewProps = {
  /** 주소의 #program-번호로 바로 갈 수 있게 모두 펼친다. */
  expanded: boolean;
  count: number;
  now: number;
  /** 모집 중인 공고. 달력에 마감일을 표시한다. */
  opened: readonly MatchedNotice[];
  report: ProgramReport;
};

/** 통합공고에서 내 조건에 맞는 사업만 추린 문서. PDF도 같은 순서로 만든다. */
export function ProgramReportView({ count, expanded, now, opened, report }: ProgramReportViewProps) {
  const [details, setDetails] = useState<ProgramDetails>({});
  const [allChecks, setAllChecks] = useState(expanded);
  const [month, setMonth] = useState(() => upcomingMonth(new Date(now)));
  // 고른 날짜나 달이 없는 묶음. 비어 있으면 보고 있는 달의 사업을 보여 준다.
  const [selected, setSelected] = useState("");
  const { calendar, checks, picks } = report;
  const group = calendar.find(({ key }) => key === (selected || month));
  const closings = useMemo(() => {
    const days = new Map<string, MatchedNotice[]>();
    for (const match of opened) {
      if (!match.notice.closesAt) continue;
      const date = kstDate(match.notice.closesAt);
      days.set(date, [...(days.get(date) ?? []), match]);
    }
    return days;
  }, [opened]);
  const selectedClosings = closings.get(selected);
  const pickedIds = new Set(picks.map(({ program }) => program.id));

  useEffect(() => {
    let active = true;
    // PDF에서 고른 사업이 들어 있는 달을 연다.
    const linked = expanded ? window.location.hash.replace("#program-", "") : "";
    const linkedMonth = calendar.find(({ items }) => items.some(({ program }) => String(program.id) === linked))?.key ?? "";
    import("@/data/startup-programs-2027/details.json").then(
      (module) => {
        if (!active) return;
        setDetails(module.default);
        if (isMonth(linkedMonth)) setMonth(linkedMonth);
        else setSelected(linkedMonth);
      },
      () => undefined,
    );
    return () => {
      active = false;
    };
  }, [calendar, expanded]);

  // 상세 내용이 들어와 길이가 달라진 뒤에 고른 사업으로 옮긴다.
  useEffect(() => {
    if (!expanded || !window.location.hash.startsWith("#program-")) return;
    const target = document.getElementById(window.location.hash.slice(1));
    target?.querySelector("details")?.setAttribute("open", "");
    target?.scrollIntoView({ block: "start" });
  }, [details, expanded]);

  const heading = (
    <header>
      <h2 className={styles.title}>곧 나올 사업 {count}개</h2>
      <a className={styles.origin} href={NOTICE_URL} target="_blank" rel="noreferrer" title="원문">
        <img src="/docshunt-assets/k-startup-logo.png" alt="K-Startup" width={184} height={41} />
        2027 통합공고
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" />
        </svg>
      </a>
    </header>
  );

  if (count === 0) {
    return (
      <>
        {heading}
        <div className={weekly.empty}>
          통합공고에는 고른 조건에 맞는 사업이 없어요.
          <br />
          조건을 하나 빼고 다시 찾아보세요.
        </div>
      </>
    );
  }

  return (
    <article className={styles.report}>
      {heading}

      {picks.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>
            추천 사업 <span>{PICK_NOTE}</span>
          </h2>
          <ul className={styles.list}>
            {picks.map((match) => (
              <PickCard key={match.program.id} match={match} details={details} />
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className={styles.sectionTitle}>공고 일정</h2>
        <MonthCalendar
          closings={closings}
          month={month}
          now={now}
          selectedDay={selected}
          onDay={setSelected}
          onMonth={(next) => {
            setMonth(next);
            setSelected("");
          }}
        />
        <div className={styles.others} role="group" aria-label="달이 정해지지 않은 공고">
          {calendar
            .filter(({ key }) => !isMonth(key))
            .map(({ key, title, items }) => (
              <button key={key} type="button" aria-pressed={selected === key} onClick={() => setSelected(selected === key ? "" : key)}>
                {title} <span>{items.length}개</span>
              </button>
            ))}
        </div>
        {selectedClosings && <ClosingRows date={selected} matches={selectedClosings} />}
        {!selectedClosings && group && (
          <MonthRows key={group.key} group={group} details={details} expanded={expanded} pickedIds={pickedIds} />
        )}
        {!selectedClosings && !group && <p className={styles.none}>{Number(month.slice(5))}월에 나올 사업이 없어요.</p>}
      </section>

      <aside className={styles.draft}>
        <p>공고가 나오기 전에 사업계획서 초안부터 만들어 두세요</p>
        <a href={landingStartUrl(APP_URL, "")} onClick={() => trackSupportMatch("prepare_click")}>
          초안 만들기
        </a>
      </aside>

      {checks.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>
            세부조건이 있는 사업 <span>{checks.length}개</span>
          </h2>
          <ul className={styles.list}>
            {(allChecks ? checks : checks.slice(0, VISIBLE_ROWS)).map((match) => (
              <ProgramRow key={match.program.id} match={match} details={details} />
            ))}
          </ul>
          {!allChecks && checks.length > VISIBLE_ROWS && (
            <button type="button" className={styles.more} onClick={() => setAllChecks(true)}>
              {checks.length - VISIBLE_ROWS}개 더 보기
            </button>
          )}
        </section>
      )}
      <p className={styles.source}>출처: 중소벤처기업부 2027년 창업지원사업 통합공고 (2026년 12월 24일). 일정과 자격은 바뀔 수 있어요.</p>
    </article>
  );
}
