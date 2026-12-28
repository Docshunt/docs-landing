import { useMemo, useState, type Ref } from "react";

import { landingStartUrl } from "@/components/landing/data/start-url";
import {
  FIELDS,
  STAGES,
  groupByMonth,
  monthLabel,
  noticeLabel,
  pickPrograms,
  type Conditions,
  type MatchedProgram,
} from "@/data/startup-programs-2027/match";
import { APP_URL } from "@/seo/metadata";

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
  now: Date;
  onEdit: () => void;
  onPrepare: () => void;
};

export function ProgramResults({ conditions, headingRef, matches, now, onEdit, onPrepare }: ProgramResultsProps) {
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

  return (
    <>
      <h1 className={styles.title} ref={headingRef} tabIndex={-1}>
        {picks.length > 0 ? (
          <>
            지금부터 준비할 사업
            <br />
            <em>{picks.length}개</em>를 골랐어요
          </>
        ) : matches.length > 0 ? (
          <>
            살펴볼 만한 사업
            <br />
            <em>{matches.length}개</em>를 찾았어요
          </>
        ) : (
          <>
            조건에 맞는 사업을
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

      {picks.length > 0 && (
        <ul className={styles.picks}>
          {picks.map(({ program, reason }) => (
            <li key={program.id}>
              <span className={styles.pickMonth}>{noticeLabel(program, now) ?? `${monthLabel(program.month ?? "")} 공고 예정`}</span>
              <h2>{program.name}</h2>
              <p>
                {program.type} · {program.agency}
              </p>
              <p className={styles.pickReason}>
                {reason}
                {reason.endsWith("자") ? "면" : "이면"} 지원할 수 있어요
              </p>
              {program.notice && (
                <a className={styles.noticeLink} href={program.notice.url} target="_blank" rel="noreferrer">
                  공고 원문 보기
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      {matches.length > 0 && (
        <div className={styles.cta}>
          <a className={styles.primary} href={landingStartUrl(APP_URL, "")} onClick={onPrepare}>
            사업계획서 미리 준비하기
          </a>
          <p>공고가 나오기 전에 초안부터 써 두세요</p>
        </div>
      )}

      {fit.length + check.length > 0 && (
        <section className={styles.rest} aria-labelledby="programs-rest-title">
          <h2 id="programs-rest-title">{picks.length > 0 ? "다른 사업도 살펴보세요" : "사업을 살펴보세요"}</h2>
          <div className={styles.tabs} role="group" aria-label="조건별로 보기">
            <button type="button" aria-pressed={active === "fit"} disabled={fit.length === 0} onClick={() => setTab("fit")}>
              조건이 맞아요 <span>{fit.length}</span>
            </button>
            <button type="button" aria-pressed={active === "check"} disabled={check.length === 0} onClick={() => setTab("check")}>
              확인이 필요해요 <span>{check.length}</span>
            </button>
          </div>
          <ProgramList key={active} groups={groupByMonth(active === "fit" ? fit : check, now)} now={now} />
        </section>
      )}
    </>
  );
}
