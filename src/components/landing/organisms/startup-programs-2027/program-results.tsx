import { useMemo, useState, type Ref } from "react";

import { landingStartUrl } from "@/components/landing/data/start-url";
import {
  FIELDS,
  STAGES,
  groupByMonth,
  monthLabel,
  pickPrograms,
  type Conditions,
  type MatchedProgram,
} from "@/data/startup-programs-2027/match";
import type { MatchedNotice } from "@/data/startup-programs-2027/open-notices";
import { APP_URL } from "@/seo/metadata";

import { OpenNoticeResults } from "./open-notice-results";
import { ProgramList } from "./program-list";
import styles from "./startup-programs-2027.module.css";

function summarize({ region, district, stage, age, field, restart }: Conditions) {
  return [
    district && district !== "그 외" ? `${region} ${district}` : region,
    STAGES.find(({ id }) => id === stage)?.short,
    `만 ${age}세`,
    FIELDS.find(({ id }) => id === field)?.label,
    restart && "재창업",
  ]
    .filter(Boolean)
    .join(" · ");
}

type ProgramResultsProps = {
  conditions: Conditions;
  headingRef: Ref<HTMLHeadingElement>;
  matches: readonly MatchedProgram[];
  notices: readonly MatchedNotice[] | null;
  now: Date;
  onCheckNotice: () => void;
  onEdit: () => void;
  onPrepare: () => void;
};

export function ProgramResults({ conditions, headingRef, matches, notices, now, onCheckNotice, onEdit, onPrepare }: ProgramResultsProps) {
  const [tab, setTab] = useState<"fit" | "check">("fit");
  const { picks, fit, check } = useMemo(() => {
    const picks = pickPrograms(matches, now);
    const picked = new Set(picks.map(({ program }) => program.id));
    return {
      picks,
      fit: matches.filter(({ status, program }) => status === "fit" && !picked.has(program.id)),
      check: matches.filter(({ status }) => status === "check"),
    };
  }, [matches, now]);
  const active = tab === "fit" && fit.length > 0 ? "fit" : check.length > 0 ? "check" : "fit";
  const openCount = notices?.filter(({ status }) => status === "fit").length ?? 0;
  const upcomingCount = picks.length + fit.length;

  return (
    <>
      <h1 className={styles.title} ref={headingRef} tabIndex={-1}>
        {openCount + upcomingCount > 0 ? (
          <>
            내게 맞는 지원사업
            <br />
            <em>{openCount + upcomingCount}개</em>를 찾았어요
          </>
        ) : (
          <>
            조건에 꼭 맞는 사업을
            <br />
            찾지 못했어요
          </>
        )}
      </h1>
      <p className={styles.summary}>
        <span>{summarize(conditions)}</span>
        <button type="button" onClick={onEdit}>
          조건 바꾸기
        </button>
      </p>
      <nav className={styles.jump} aria-label="결과 바로가기">
        <a href="#open-notices">
          지금 신청 <strong>{notices ? `${openCount}개` : "확인 안 됨"}</strong>
        </a>
        <a href="#upcoming-programs">
          곧 나올 사업 <strong>{upcomingCount}개</strong>
        </a>
      </nav>

      <OpenNoticeResults matches={notices} now={now} onCheck={onCheckNotice} />

      <section className={styles.block} id="upcoming-programs" aria-labelledby="upcoming-programs-title">
        <h2 id="upcoming-programs-title">곧 공고가 나와요</h2>
        <p className={styles.blockLead}>
          {matches.length > 0
            ? "2027년 통합공고에서 골랐어요. 공고가 나오기 전에 초안부터 써 두세요."
            : "2027년 통합공고에는 조건에 맞는 사업이 없어요."}
        </p>

        {picks.length > 0 && (
          <ul className={styles.picks}>
            {picks.map(({ program, reason }) => (
              <li key={program.id}>
                <span className={styles.pickMonth}>{monthLabel(program.month ?? "")} 공고 예정</span>
                <h3>{program.name}</h3>
                <p>
                  {program.type} · {program.agency}
                </p>
                <p className={styles.pickReason}>
                  {reason}
                  {reason.endsWith("자") ? "면" : "이면"} 지원할 수 있어요
                </p>
              </li>
            ))}
          </ul>
        )}

        {matches.length > 0 && (
          <a className={`${styles.primary} ${styles.prepare}`} href={landingStartUrl(APP_URL, "")} onClick={onPrepare}>
            사업계획서 미리 준비하기
          </a>
        )}

        {fit.length + check.length > 0 && (
          <>
            <div className={styles.tabs} role="group" aria-label="나올 사업을 조건별로 보기">
              <button type="button" aria-pressed={active === "fit"} disabled={fit.length === 0} onClick={() => setTab("fit")}>
                {picks.length > 0 ? "더 볼 사업" : "조건이 맞아요"} <span>{fit.length}</span>
              </button>
              <button type="button" aria-pressed={active === "check"} disabled={check.length === 0} onClick={() => setTab("check")}>
                확인이 필요해요 <span>{check.length}</span>
              </button>
            </div>
            <ProgramList key={active} groups={groupByMonth(active === "fit" ? fit : check, now)} />
          </>
        )}
      </section>
    </>
  );
}
