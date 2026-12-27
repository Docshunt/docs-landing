import { useEffect, useState } from "react";

import { trackSupportMatch } from "@/components/landing/data/analytics";
import { landingStartUrl } from "@/components/landing/data/start-url";
import type { Conditions, MatchedProgram } from "@/data/startup-programs-2027/match";
import {
  budgetLabel,
  conditionLabel,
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
    <li className={styles.pick}>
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
    <li className={styles.row}>
      <h4>{program.name}</h4>
      {reason ? <p className={styles.reason}>확인할 조건: {reason}</p> : support && <p>{support}</p>}
      <p className={styles.meta}>{[whenLabel(program), program.target, program.agency].join(" · ")}</p>
    </li>
  );
}

type ProgramReportViewProps = { conditions: Conditions; report: ProgramReport };

/** 통합공고에서 내 조건에 맞는 사업만 추린 문서. PDF도 같은 순서로 만든다. */
export function ProgramReportView({ conditions, report }: ProgramReportViewProps) {
  const [details, setDetails] = useState<ProgramDetails>({});
  const [allChecks, setAllChecks] = useState(false);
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
      <header className={styles.header}>
        <div>
          <h2>내게 맞는 사업 {fitCount}개</h2>
          <p>{conditionLabel(conditions)}</p>
        </div>
        <a
          className={styles.download}
          href={`/api/notice-2027?${reportQuery(conditions)}`}
          download
          onClick={() => trackSupportMatch("pdf_click")}
        >
          PDF로 받기
        </a>
      </header>

      {calendar.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>공고 일정</h2>
          <dl className={styles.calendar}>
            {calendar.map(({ key, title, items }) => (
              <div key={key}>
                <dt>{title.replace(" 공고 예정", "")}</dt>
                <dd>
                  {items.map(({ program }) => (
                    <span key={program.id}>{program.name}</span>
                  ))}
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
            {picks.length > 0 ? "그 밖에 맞는 사업" : "맞는 사업"} <span>{rest.reduce((sum, { items }) => sum + items.length, 0)}개</span>
          </h2>
          {rest.map(({ key, title, items }) => (
            <section className={styles.month} key={key}>
              <h3>{title.replace(" 공고 예정", "")}</h3>
              <ul className={styles.list}>
                {items.map((match) => (
                  <ProgramRow key={match.program.id} match={match} details={details} />
                ))}
              </ul>
            </section>
          ))}
        </section>
      )}

      {checks.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>
            조건을 확인할 사업 <span>{checks.length}개</span>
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
    </article>
  );
}
