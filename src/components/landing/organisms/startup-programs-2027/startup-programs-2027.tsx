"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { trackStartupPrograms } from "@/components/landing/data/analytics";
import { matchPrograms, type Conditions, type MatchedProgram } from "@/data/startup-programs-2027/match";
import { matchNotices, type MatchedNotice, type OpenNotice } from "@/data/startup-programs-2027/open-notices";

import { ConditionForm } from "./condition-form";
import { ProgramResults } from "./program-results";
import styles from "./startup-programs-2027.module.css";

type Result = { conditions: Conditions; matches: MatchedProgram[]; notices: MatchedNotice[] | null; now: Date };

const NOTICES_TIMEOUT_MS = 10_000;

/** 모집 중인 공고를 못 불러와도 통합공고 결과는 보여 준다. */
async function loadOpenNotices(): Promise<OpenNotice[] | null> {
  try {
    const response = await fetch("/api/open-notices", { signal: AbortSignal.timeout(NOTICES_TIMEOUT_MS) });
    if (!response.ok) return null;
    const { notices } = (await response.json()) as { notices: OpenNotice[] };
    return notices;
  } catch {
    return null;
  }
}

type StartupPrograms2027Props = {
  /** 조건을 넣기 전에만 보이는 공고·사업 목록 */
  children: ReactNode;
  districts: Readonly<Record<string, readonly string[]>>;
  notice: ReactNode;
  /** 지금 모집 중인 공고 수. 불러오지 못했으면 0 */
  openCount: number;
  programCount: number;
};

export function StartupPrograms2027({ children, districts, notice, openCount, programCount }: StartupPrograms2027Props) {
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
      const [{ STARTUP_PROGRAMS }, notices] = await Promise.all([import("@/data/startup-programs-2027/programs"), loadOpenNotices()]);
      const now = new Date();
      setResult({
        conditions,
        matches: matchPrograms(STARTUP_PROGRAMS, conditions),
        notices: notices && matchNotices(notices, conditions, now),
        now,
      });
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
          notices={result.notices}
          now={result.now}
          onCheckNotice={() => trackStartupPrograms("notice_click")}
          onEdit={() => setEditing(true)}
          onPrepare={() => trackStartupPrograms("prepare_click")}
        />
      ) : (
        <>
          <h1 className={styles.title} ref={heading} tabIndex={-1}>
            내게 맞는
            <br />
            <em>지원사업 찾기</em>
          </h1>
          <p className={styles.lead}>
            {openCount > 0 && `지금 모집 중인 공고 ${openCount}개와 `}2027년 통합공고 사업 {programCount}개를 내 조건과 맞춰 봐요.
            로그인하지 않아도 돼요.
          </p>
          <ConditionForm districts={districts} failed={failed} initial={result?.conditions ?? null} pending={pending} onSubmit={submit} />
          {children}
        </>
      )}
      {notice}
    </div>
  );
}
