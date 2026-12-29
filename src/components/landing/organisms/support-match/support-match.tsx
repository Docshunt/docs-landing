"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { trackSupportMatch } from "@/components/landing/data/analytics";
import { districtsOf, matchPrograms, type Conditions } from "@/data/startup-programs-2027/match";
import {
  closingTimeLabel,
  groupByClosing,
  matchNotices,
  noticeDistricts,
  withoutOpened,
  type OpenNotice,
} from "@/data/startup-programs-2027/open-notices";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { buildReport, canReport, reportQuery } from "@/data/startup-programs-2027/report";

import weekly from "../weekly-notices/weekly-notices-section.module.css";
import { MatchFilters, type FilterKey } from "./match-filters";
import { MatchList, MatchRow } from "./match-list";
import { ClosingCalendar } from "./month-calendar";
import { ProgramReportView } from "./program-report";
import reportStyles from "./program-report.module.css";
import styles from "./support-match.module.css";

const EMPTY: Conditions = { region: "", district: "", stage: "", age: null, field: "", restart: false, types: [] };

type SupportMatchProps = {
  /** PDF에서 돌아온 주소에 실린 조건 */
  initialConditions?: Conditions | undefined;
  /** 모집 중인 공고를 불러오지 못했으면 null */
  notices: readonly OpenNotice[] | null;
  /** 서버와 브라우저가 같은 시각으로 마감을 센다. */
  now: number;
};

export function SupportMatch({ initialConditions, notices, now: nowMs }: SupportMatchProps) {
  const [conditions, setConditions] = useState(initialConditions ?? EMPTY);
  const [view, setView] = useState<"list" | "calendar">("list");
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const { region, stage, age, field, types } = conditions;
  const hasConditions = Boolean(region || stage || age !== null || field || types.length > 0);

  const { open, report, upcomingCount } = useMemo(() => {
    const now = new Date(nowMs);
    const openMatches = matchNotices(notices ?? [], conditions, now);
    const upcoming = withoutOpened(STARTUP_PROGRAMS, openMatches);
    return {
      open: { matches: openMatches, count: openMatches.length, groups: groupByClosing(openMatches, now) },
      report: buildReport(upcoming, conditions, now),
      upcomingCount: matchPrograms(upcoming, conditions).length,
    };
  }, [conditions, notices, nowMs]);
  const districts = useMemo(
    () =>
      region
        ? [...new Set([...districtsOf(STARTUP_PROGRAMS, region), ...noticeDistricts(notices ?? [], region)])].sort((a, b) =>
            a.localeCompare(b, "ko"),
          )
        : [],
    [notices, region],
  );

  const count = open.count + upcomingCount;
  const listKey = JSON.stringify(conditions);

  const pdfHint = `${region ? "업력을" : stage ? "지역을" : "지역과 업력을"} 고르면 받을 수 있어요`;

  // 지역과 업력을 고르기 전에는 꺼진 모습으로 두고, 누르면 빠진 조건을 고르게 한다.
  const pdfButton = canReport(conditions) ? (
    <a className={styles.pdf} href={`/api/notice-2027?${reportQuery(conditions)}`} download onClick={() => trackSupportMatch("pdf_click")}>
      맞춤 공고 PDF 받기
    </a>
  ) : (
    <button
      type="button"
      className={`${styles.pdf} ${styles.pdfOff}`}
      aria-label={`맞춤 공고 PDF 받기, ${pdfHint}`}
      onClick={() => setOpenFilter(region ? "stage" : "region")}
    >
      맞춤 공고 PDF 받기
      <span className={styles.pdfHint} aria-hidden="true">
        {pdfHint}
      </span>
    </button>
  );

  return (
    <div className={weekly.wk}>
      <h1 className={weekly.title}>
        내게 맞는 지원사업 <em>{count}개</em>
      </h1>

      <nav className={styles.jump} aria-label="바로 가기">
        {notices && (
          <a href="#open">
            모집 중 <span>{open.count}</span>
          </a>
        )}
        <a href="#upcoming">
          2027 통합공고 <span>{upcomingCount}</span>
        </a>
      </nav>

      <MatchFilters
        action={pdfButton}
        conditions={conditions}
        districts={districts}
        hasConditions={hasConditions}
        open={openFilter}
        setOpen={setOpenFilter}
        resultLabel={count ? `사업 ${count}개 보기` : "맞는 사업이 없어요"}
        onChange={(patch) => {
          if (!hasConditions) trackSupportMatch("filter");
          setConditions((current) => ({ ...current, ...patch }));
        }}
        onReset={() => setConditions(EMPTY)}
      />

      <div className={styles.belowBar}>{pdfButton}</div>

      <section className={styles.part} id="open">
        <header className={styles.partHeader}>
          <h2 className={reportStyles.title}>지금 신청할 수 있는 사업{notices && ` ${open.count}개`}</h2>
          {open.count > 0 && (
            <div className={styles.views} role="group" aria-label="보기 방식">
              <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 5h.01M7 5h10M3 10h.01M7 10h10M3 15h.01M7 15h10" />
                </svg>
                리스트
              </button>
              <button type="button" aria-pressed={view === "calendar"} onClick={() => setView("calendar")}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5 4h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 8.5h14M7 2.5v3M13 2.5v3" />
                </svg>
                캘린더
              </button>
            </div>
          )}
        </header>
        {!notices && (
          <div className={weekly.empty}>
            모집 중인 공고를 불러오지 못했어요.
            <br />
            잠시 뒤 새로고침해 주세요.
          </div>
        )}
        {open.count > 0 && view === "calendar" && <ClosingCalendar key={`calendar-${listKey}`} matches={open.matches} now={nowMs} />}
        {notices && (open.count === 0 || view === "list") && (
          <MatchList
            key={`open-${listKey}`}
            groups={open.groups}
            renderItem={({ notice, reason }, isToday) => {
              const href = `/support-programs/${encodeURIComponent(notice.id)}`;
              return (
                <MatchRow
                  key={notice.id}
                  title={
                    <Link prefetch={false} href={href}>
                      {notice.title}
                    </Link>
                  }
                  source={notice.source}
                  target={notice.target}
                  meta={[notice.regions.join("·") || "전국", notice.type, notice.agency].filter(Boolean).join(" · ")}
                  reason={hasConditions ? reason : undefined}
                  amount={notice.amount}
                  time={closingTimeLabel(notice)}
                  isToday={isToday}
                  action={
                    <Link className={weekly.make} prefetch={false} href={href} aria-label={`${notice.title} 공고 보기`}>
                      공고 보기
                    </Link>
                  }
                />
              );
            }}
          />
        )}
      </section>
      <section className={styles.part} id="upcoming">
        <ProgramReportView key={listKey} count={upcomingCount} expanded={conditions === initialConditions} report={report} />
      </section>
    </div>
  );
}
