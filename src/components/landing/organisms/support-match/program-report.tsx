import { useEffect, useState } from "react";

import { trackSupportMatch } from "@/components/landing/data/analytics";
import { landingStartUrl } from "@/components/landing/data/start-url";
import type { Conditions, MatchedProgram, ProgramGroup } from "@/data/startup-programs-2027/match";
import {
  budgetLabel,
  canReport,
  NOTICE_URL,
  officeLabel,
  reportQuery,
  whenLabel,
  type ProgramDetails,
  type ProgramReport,
} from "@/data/startup-programs-2027/report";
import { APP_URL } from "@/seo/metadata";

import weekly from "../weekly-notices/weekly-notices-section.module.css";
import styles from "./program-report.module.css";

const VISIBLE_CHECKS = 10;

function PickCard({ match: { program }, details }: { match: MatchedProgram; details: ProgramDetails }) {
  const detail = details[program.id];
  const items = [
    ["지원내용", detail?.support],
    ["지원대상", program.target],
    ["공고 시기", whenLabel(program)],
    ["전체 예산", budgetLabel(program)],
    ["담당", officeLabel(program, detail)],
  ].filter(([, value]) => value);
  return (
    <li className={styles.pick} id={`program-${program.id}`}>
      <h3>{program.name}</h3>
      <p>{detail?.overview ?? `${program.region} · ${program.type}`}</p>
      <dl>
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

function ProgramRow({ match: { program, reason }, details }: { match: MatchedProgram; details: ProgramDetails }) {
  const support = details[program.id]?.support;
  return (
    <li className={styles.row} id={`program-${program.id}`}>
      <h4>{program.name}</h4>
      {reason ? <p className={styles.reason}>세부조건: {reason}</p> : support && <p>{support}</p>}
      <p className={styles.meta}>{[whenLabel(program), program.target, program.agency].join(" · ")}</p>
    </li>
  );
}

function MonthRows({ group, details, limit }: { group: ProgramGroup; details: ProgramDetails; limit: number }) {
  const [open, setOpen] = useState(false);
  const items = open ? group.items : group.items.slice(0, limit);
  return (
    <section className={styles.month}>
      <h3>{group.title.replace(" 공고 예정", "")}</h3>
      <ul className={styles.list}>
        {items.map((match) => (
          <ProgramRow key={match.program.id} match={match} details={details} />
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

type ProgramReportViewProps = {
  conditions: Conditions;
  /** 주소의 #program-번호로 바로 갈 수 있게 모두 펼친다. */
  expanded: boolean;
  hasConditions: boolean;
  report: ProgramReport;
  /** 지역이나 업력을 고르지 않고 PDF를 눌렀을 때 */
  onMissing: () => void;
};

/** 통합공고에서 내 조건에 맞는 사업만 추린 문서. PDF도 같은 순서로 만든다. */
export function ProgramReportView({ conditions, expanded, hasConditions, report, onMissing }: ProgramReportViewProps) {
  const [details, setDetails] = useState<ProgramDetails>({});
  const [allChecks, setAllChecks] = useState(expanded);
  const ready = canReport(conditions);
  const limit = expanded ? Infinity : ready ? 10 : 5;
  const { calendar, checks, fitCount, picks, rest } = report;

  useEffect(() => {
    let active = true;
    import("@/data/startup-programs-2027/details.json").then(
      (module) => active && setDetails(module.default),
      () => undefined,
    );
    return () => {
      active = false;
    };
  }, []);

  // 상세 내용이 들어와 길이가 달라진 뒤에 고른 사업으로 옮긴다.
  useEffect(() => {
    if (expanded && window.location.hash.startsWith("#program-"))
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [details, expanded]);

  if (fitCount + checks.length === 0) {
    return (
      <div className={weekly.empty}>
        통합공고에는 고른 조건에 맞는 사업이 없어요.
        <br />
        조건을 하나 빼고 다시 찾아보세요.
      </div>
    );
  }

  return (
    <article className={styles.report}>
      <header className={`${styles.header} ${hasConditions ? "" : styles.plain}`}>
        <div className={styles.titleRow}>
          <h2>{hasConditions ? `내게 맞는 사업 ${fitCount}개` : "공고 일정"}</h2>
          <a href={NOTICE_URL} target="_blank" rel="noreferrer" aria-label="K-Startup 통합공고 원문 새 창으로 열기" title="원문">
            <img src="/docshunt-assets/k-startup-logo.png" alt="" width={184} height={41} />
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" />
            </svg>
          </a>
        </div>
        {ready ? (
          <a
            className={styles.download}
            href={`/api/notice-2027?${reportQuery(conditions)}`}
            download
            onClick={() => trackSupportMatch("pdf_click")}
          >
            맞춤 PDF 받기
          </a>
        ) : (
          <button type="button" className={styles.download} onClick={onMissing}>
            맞춤 PDF 받기
          </button>
        )}
      </header>

      {calendar.length > 0 && (
        <section>
          {hasConditions && <h2 className={styles.sectionTitle}>공고 일정</h2>}
          <dl className={styles.calendar}>
            {calendar.map(({ key, title, items }) => (
              <div key={key}>
                <dt>{title.replace(" 공고 예정", "")}</dt>
                <dd>
                  {(ready ? items : items.slice(0, 5)).map(({ program }) => (
                    <span key={program.id}>{program.name}</span>
                  ))}
                  {!ready && items.length > 5 && <span>외 {items.length - 5}개</span>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {picks.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>먼저 볼 사업</h2>
          <ul className={styles.list}>
            {picks.map((match) => (
              <PickCard key={match.program.id} match={match} details={details} />
            ))}
          </ul>
        </section>
      )}

      <aside className={styles.draft}>
        <p>공고가 나오기 전에 사업계획서 초안부터 만들어 두세요</p>
        <a href={landingStartUrl(APP_URL, "")} onClick={() => trackSupportMatch("prepare_click")}>
          초안 만들기
        </a>
      </aside>

      {rest.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>
            {!hasConditions ? "월별 사업" : picks.length > 0 ? "그 밖에 맞는 사업" : "맞는 사업"}{" "}
            <span>{rest.reduce((sum, { items }) => sum + items.length, 0)}개</span>
          </h2>
          {rest.map((group) => (
            <MonthRows key={group.key} group={group} details={details} limit={limit} />
          ))}
        </section>
      )}

      {checks.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>
            세부조건이 있는 사업 <span>{checks.length}개</span>
          </h2>
          <ul className={styles.list}>
            {(allChecks ? checks : checks.slice(0, VISIBLE_CHECKS)).map((match) => (
              <ProgramRow key={match.program.id} match={match} details={details} />
            ))}
          </ul>
          {!allChecks && checks.length > VISIBLE_CHECKS && (
            <button type="button" className={styles.more} onClick={() => setAllChecks(true)}>
              {checks.length - VISIBLE_CHECKS}개 더 보기
            </button>
          )}
        </section>
      )}
      <p className={styles.source}>출처: 중소벤처기업부 2027년 창업지원사업 통합공고 (2026년 12월 24일). 일정과 자격은 바뀔 수 있어요.</p>
    </article>
  );
}
