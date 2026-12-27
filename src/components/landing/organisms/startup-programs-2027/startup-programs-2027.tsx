"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { trackStartupPrograms } from "@/components/landing/data/analytics";
import { matchPrograms, type Conditions, type MatchedProgram } from "@/data/startup-programs-2027/match";

import { ConditionForm } from "./condition-form";
import { ProgramResults } from "./program-results";
import styles from "./startup-programs-2027.module.css";

type Result = { conditions: Conditions; matches: MatchedProgram[]; now: Date };

type StartupPrograms2027Props = {
  /** 조건을 넣기 전에만 보이는 주요 사업 표 */
  children: ReactNode;
  districts: Readonly<Record<string, readonly string[]>>;
  notice: ReactNode;
  programCount: number;
};

export function StartupPrograms2027({ children, districts, notice, programCount }: StartupPrograms2027Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [editing, setEditing] = useState(true);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!result) return;
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [editing, result]);

  const submit = async (conditions: Conditions) => {
    setPending(true);
    setFailed(false);
    try {
      const { STARTUP_PROGRAMS } = await import("@/data/startup-programs-2027/programs");
      const matches = matchPrograms(STARTUP_PROGRAMS, conditions);
      setResult({ conditions, matches, now: new Date() });
      setEditing(false);
      trackStartupPrograms("submit");
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className={styles.page}>
      {result && !editing ? (
        <ProgramResults
          conditions={result.conditions}
          headingRef={heading}
          matches={result.matches}
          now={result.now}
          onEdit={() => setEditing(true)}
          onPrepare={() => trackStartupPrograms("prepare_click")}
        />
      ) : (
        <>
          <h1 className={styles.title} ref={heading} tabIndex={-1}>
            2027년 창업지원사업,
            <br />
            <em>내게 맞는 것만</em> 골라드려요
          </h1>
          <p className={styles.lead}>통합공고에 실린 사업 {programCount}개를 내 조건과 맞춰 봐요. 로그인하지 않아도 돼요.</p>
          <ConditionForm districts={districts} failed={failed} initial={result?.conditions ?? null} pending={pending} onSubmit={submit} />
          {children}
        </>
      )}
      {notice}
    </div>
  );
}
