"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { trackSupportMatch } from "@/components/landing/data/analytics";
import { landingStartUrl } from "@/components/landing/data/start-url";
import { districtsOf, groupByMonth, matchPrograms, type Conditions } from "@/data/startup-programs-2027/match";
import { groupByClosing, matchNotices, noticeDistricts, type OpenNotice } from "@/data/startup-programs-2027/open-notices";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { APP_URL } from "@/seo/metadata";

import weekly from "../weekly-notices/weekly-notices-section.module.css";
import { MatchFilters } from "./match-filters";
import { MatchList, MatchRow } from "./match-list";
import styles from "./support-match.module.css";

const NOTICE_URL = "https://www.k-startup.go.kr/web/s/7GYEpiYhmL";
const EMPTY: Conditions = { region: "", district: "", stage: "", age: null, field: "", restart: false, types: [] };

type SupportMatchProps = {
  /** 모집 중인 공고를 불러오지 못했으면 null */
  notices: readonly OpenNotice[] | null;
  /** 서버와 브라우저가 같은 시각으로 마감을 센다. */
  now: number;
};

export function SupportMatch({ notices, now: nowMs }: SupportMatchProps) {
  const [tab, setTab] = useState<"open" | "upcoming">(notices ? "open" : "upcoming");
  const [conditions, setConditions] = useState(EMPTY);
  const { region, stage, age, field, types } = conditions;
  const hasConditions = Boolean(region || stage || age !== null || field || types.length > 0);

  const { open, upcoming } = useMemo(() => {
    const now = new Date(nowMs);
    const openMatches = matchNotices(notices ?? [], conditions, now);
    const upcomingMatches = matchPrograms(STARTUP_PROGRAMS, conditions);
    return {
      open: { count: openMatches.length, groups: groupByClosing(openMatches, now) },
      upcoming: { count: upcomingMatches.length, groups: groupByMonth(upcomingMatches, now) },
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

  const count = tab === "open" ? open.count : upcoming.count;
  const listKey = JSON.stringify(conditions);

  return (
    <div className={weekly.wk}>
      <h1 className={weekly.title}>
        내게 맞는
        <br />
        지원사업 <em>{open.count + upcoming.count}개</em>
      </h1>

      <div className={styles.tabs} role="group" aria-label="모집 상태">
        <button type="button" aria-pressed={tab === "open"} onClick={() => setTab("open")}>
          모집 중 {notices && <span>{open.count}</span>}
        </button>
        <button type="button" aria-pressed={tab === "upcoming"} onClick={() => setTab("upcoming")}>
          2027 통합공고 <span>{upcoming.count}</span>
        </button>
      </div>

      <MatchFilters
        conditions={conditions}
        districts={districts}
        hasConditions={hasConditions}
        resultLabel={count ? `공고 ${count}개 보기` : "맞는 공고가 없어요"}
        onChange={(patch) => {
          if (!hasConditions) trackSupportMatch("filter");
          setConditions((current) => ({ ...current, ...patch }));
        }}
        onReset={() => setConditions(EMPTY)}
      />

      {tab === "open" && !notices && (
        <div className={weekly.empty}>
          모집 중인 공고를 불러오지 못했어요.
          <br />
          잠시 뒤 새로고침해 주세요.
        </div>
      )}
      {tab === "open" && notices && (
        <MatchList
          key={`open-${listKey}`}
          groups={open.groups}
          renderItem={({ notice, reason }) => {
            const href = `/support-programs/${encodeURIComponent(notice.id)}`;
            return (
              <MatchRow
                key={notice.id}
                title={
                  <Link prefetch={false} href={href}>
                    {notice.title}
                  </Link>
                }
                target={notice.target}
                meta={[notice.regions.join("·") || "전국", notice.type, notice.agency].filter(Boolean).join(" · ")}
                reason={hasConditions ? reason : undefined}
                amount={notice.amount}
                time={notice.closingTime}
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
      {tab === "upcoming" && (
        <>
          <div className={styles.source}>
            <p>
              <strong>2027년 창업지원사업 통합공고</strong>
              <a href={NOTICE_URL} target="_blank" rel="noreferrer" aria-label="통합공고 원문 새 창으로 열기" title="원문">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" />
                </svg>
              </a>
            </p>
            <span>중소벤처기업부 · 2026년 12월 24일 발표 · 일정과 자격은 바뀔 수 있어요</span>
          </div>
          <MatchList
            key={`upcoming-${listKey}`}
            groups={upcoming.groups}
            renderItem={({ program, reason }) => (
              <MatchRow
                key={program.id}
                title={program.name}
                target={program.target}
                meta={[...new Set([program.region, program.type, program.agency])].join(" · ")}
                reason={hasConditions ? reason : undefined}
                action={
                  <a
                    className={weekly.make}
                    href={landingStartUrl(APP_URL, "")}
                    aria-label={`${program.name} 초안 만들기`}
                    onClick={() => trackSupportMatch("prepare_click")}
                  >
                    초안 만들기
                  </a>
                }
              />
            )}
          />
        </>
      )}
    </div>
  );
}
