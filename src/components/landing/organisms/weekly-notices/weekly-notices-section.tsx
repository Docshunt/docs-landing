"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { APP_URL } from "@/seo/metadata";
import {
  WEEKLY_REGIONS,
  WEEKLY_SUPPORT_TYPES,
  type AudienceKind,
  type WeeklyDayGroup,
  type WeeklyNoticeItem,
  type WeeklyNoticesData,
} from "@/server/weekly-support-programs-model";
import { appendAttribution, attributionFromSearch, currentAttribution } from "../../data/attribution";
import styles from "./weekly-notices-section.module.css";

type FilterKey = "w" | "r" | "t";

type WeeklyNoticesSectionProps = {
  data: WeeklyNoticesData;
  headingAs?: "h1" | "h2";
  embedded?: boolean;
  showFreeBanner?: boolean;
  customHeading?: {
    line1: string;
    line2: string;
    leadSuffix?: string;
  };
};

const AUDIENCE_OPTIONS: readonly { value: "" | AudienceKind; label: string }[] = [
  { value: "", label: "전체" },
  { value: "pre", label: "예비창업자" },
  { value: "biz", label: "이미 사업 중" },
];

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

const browserAttribution = () => new URLSearchParams(currentAttribution()).toString();
const serverAttribution = () => "";

function matchesFilters(item: WeeklyNoticeItem, audience: AudienceKind | null, regions: string[], types: string[]) {
  if (audience && !item.audience.includes(audience)) return false;
  if (regions.length > 0 && !item.regions.includes("전국") && !regions.some((r) => item.regions.includes(r))) {
    return false;
  }
  if (types.length > 0 && !types.some((t) => item.supportTypes.includes(t))) {
    return false;
  }
  return true;
}

function filterGroups(groups: WeeklyDayGroup[], audience: AudienceKind | null, regions: string[], types: string[]) {
  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => matchesFilters(item, audience, regions, types)),
    }))
    .filter((group) => group.items.length > 0);
}

function NoticeDayGroups({ groups, draftHref }: { groups: WeeklyDayGroup[]; draftHref: (id: string) => string }) {
  return (
    <>
      {groups.map((group) => (
        <section className={`${styles.day} ${group.isToday ? styles.dayToday : ""}`} key={group.dateKey}>
          <h3 className={styles.dayHeading}>
            {group.heading}
            <span>{group.subLabel}</span>
            <em>{group.items.length}</em>
          </h3>
          <ul className={styles.list}>
            {group.items.map((item) => {
              const metaParts = [item.regionLabel, item.supportTypeLabel, item.agency].filter(Boolean);
              return (
                <li className={styles.item} key={item.id}>
                  <div className={styles.txt}>
                    <h4 className={styles.itemTitle}>
                      <Link href={item.detailPath}>{item.title}</Link>
                    </h4>
                    {item.who ? <p className={styles.who}>{item.who}</p> : null}
                    {metaParts.length ? <p className={styles.meta}>{metaParts.join(" · ")}</p> : null}
                  </div>
                  <div className={styles.side}>
                    {item.supportAmount ? <b>{item.supportAmount}</b> : null}
                    {item.timeLabel ? <span>{item.timeLabel}</span> : null}
                  </div>
                  {item.hasApplicationForm ? (
                    <a className={styles.make} href={draftHref(item.id)} aria-label={`${item.title} 초안 만들기`}>
                      초안 만들기
                    </a>
                  ) : (
                    <Link className={`${styles.make} ${styles.makeView}`} href={item.detailPath} aria-label={`${item.title} 공고 보기`}>
                      공고 보기
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}

export function WeeklyNoticesSection({
  data,
  headingAs = "h1",
  embedded = false,
  showFreeBanner = true,
  customHeading,
}: WeeklyNoticesSectionProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const [audience, setAudience] = useState<AudienceKind | null>(null);
  const [regions, setRegions] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [nextOpen, setNextOpen] = useState(data.thisWeekCount === 0);

  const attribution = attributionFromSearch(useSyncExternalStore(subscribeToLocation, browserAttribution, serverAttribution));

  const draftHref = (id: string) => {
    const url = new URL("/start", APP_URL);
    url.searchParams.set("notice", id);
    return appendAttribution(url.toString(), attribution);
  };

  const filteredThisWeek = useMemo(() => filterGroups(data.thisWeek, audience, regions, types), [data.thisWeek, audience, regions, types]);
  const filteredNextWeek = useMemo(() => filterGroups(data.nextWeek, audience, regions, types), [data.nextWeek, audience, regions, types]);

  const thisWeekCount = useMemo(() => filteredThisWeek.reduce((sum, g) => sum + g.items.length, 0), [filteredThisWeek]);
  const nextWeekCount = useMemo(() => filteredNextWeek.reduce((sum, g) => sum + g.items.length, 0), [filteredNextWeek]);

  const hasFilters = Boolean(audience || regions.length || types.length);

  useEffect(() => {
    if (!openFilter) return;
    const onPointerDown = (event: MouseEvent) => {
      if (event.target instanceof Node && barRef.current?.contains(event.target)) return;
      setOpenFilter(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenFilter(null);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openFilter]);

  const toggleRegion = (value: string) => {
    setRegions((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const toggleType = (value: string) => {
    setTypes((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const resetFilters = () => {
    setAudience(null);
    setRegions([]);
    setTypes([]);
    setOpenFilter(null);
  };

  const okLabel = thisWeekCount
    ? `이번 주 공고 ${thisWeekCount}개 보기`
    : nextWeekCount
      ? `다음 주 공고 ${nextWeekCount}개 보기`
      : "맞는 공고가 없어요";

  const audienceLabel = audience === "pre" ? "예비창업자" : audience === "biz" ? "이미 사업 중" : "신청 대상";
  const regionLabel = regions.length === 0 ? "지역" : regions.length === 1 ? regions[0]! : `${regions[0]} 외 ${regions.length - 1}`;
  const typeLabel = types.length === 0 ? "지원 종류" : types.length === 1 ? types[0]! : `${types[0]} 외 ${types.length - 1}`;

  const Heading = headingAs;

  return (
    <div className={`${styles.wk} ${embedded ? styles.wkEmbedded : ""}`}>
      <Heading className={styles.title}>
        {customHeading ? (
          <>
            {customHeading.line1}
            <br />
            {customHeading.line2}
          </>
        ) : (
          <>
            이번 주 마감하는
            <br />
            지원사업 <em>{thisWeekCount}개</em>
          </>
        )}
      </Heading>
      <p className={styles.lead}>
        {customHeading?.leadSuffix
          ? `${data.thisWeekEndLabel}까지 마감 공고 ${thisWeekCount}개 · ${customHeading.leadSuffix}`
          : `${data.thisWeekEndLabel}까지, 마감이 가까운 순서예요.`}
      </p>

      <div ref={barRef} className={`${styles.bar} ${openFilter ? styles.barOpen : ""}`} role="group" aria-label="공고 조건 고르기">
        {openFilter ? <div className={styles.backdrop} aria-hidden="true" onClick={() => setOpenFilter(null)} /> : null}

        <div className={`${styles.filterGroup} ${audience ? styles.filterOn : ""}`}>
          <button
            type="button"
            className={styles.filterBtn}
            aria-expanded={openFilter === "w"}
            onClick={() => setOpenFilter((prev) => (prev === "w" ? null : "w"))}
          >
            <span>{audienceLabel}</span>
          </button>
          {openFilter === "w" ? (
            <div className={styles.pop} role="dialog" aria-label="신청 대상 고르기">
              <div className={styles.popTitle}>신청 대상</div>
              <div className={styles.opts}>
                {AUDIENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={styles.optBtn}
                    aria-pressed={opt.value === "" ? audience === null : audience === opt.value}
                    onClick={() => setAudience(opt.value === "" ? null : opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.okBtn} onClick={() => setOpenFilter(null)}>
                {okLabel}
              </button>
            </div>
          ) : null}
        </div>

        <div className={`${styles.filterGroup} ${regions.length > 0 ? styles.filterOn : ""}`}>
          <button
            type="button"
            className={styles.filterBtn}
            aria-expanded={openFilter === "r"}
            onClick={() => setOpenFilter((prev) => (prev === "r" ? null : "r"))}
          >
            <span>{regionLabel}</span>
          </button>
          {openFilter === "r" ? (
            <div className={styles.pop} role="dialog" aria-label="지역 고르기">
              <div className={styles.popTitle}>지역</div>
              <div className={styles.opts}>
                <button type="button" className={styles.optBtn} aria-pressed={regions.length === 0} onClick={() => setRegions([])}>
                  전체
                </button>
                {WEEKLY_REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    className={styles.optBtn}
                    aria-pressed={regions.includes(region)}
                    onClick={() => toggleRegion(region)}
                  >
                    {region}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.okBtn} onClick={() => setOpenFilter(null)}>
                {okLabel}
              </button>
            </div>
          ) : null}
        </div>

        <div className={`${styles.filterGroup} ${types.length > 0 ? styles.filterOn : ""}`}>
          <button
            type="button"
            className={styles.filterBtn}
            aria-expanded={openFilter === "t"}
            onClick={() => setOpenFilter((prev) => (prev === "t" ? null : "t"))}
          >
            <span>{typeLabel}</span>
          </button>
          {openFilter === "t" ? (
            <div className={styles.pop} role="dialog" aria-label="지원 종류 고르기">
              <div className={styles.popTitle}>지원 종류</div>
              <div className={styles.opts}>
                <button type="button" className={styles.optBtn} aria-pressed={types.length === 0} onClick={() => setTypes([])}>
                  전체
                </button>
                {WEEKLY_SUPPORT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={styles.optBtn}
                    aria-pressed={types.includes(type)}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <button type="button" className={styles.okBtn} onClick={() => setOpenFilter(null)}>
                {okLabel}
              </button>
            </div>
          ) : null}
        </div>

        {hasFilters ? (
          <button type="button" className={styles.resetBtn} onClick={resetFilters}>
            초기화
          </button>
        ) : null}
      </div>

      {thisWeekCount > 0 ? (
        <NoticeDayGroups groups={filteredThisWeek} draftHref={draftHref} />
      ) : (
        <div className={styles.empty}>
          {nextWeekCount > 0 ? (
            <>
              고른 조건에 맞는 공고가 이번 주에는 없어요.
              <br />
              다음 주 마감 공고를 먼저 보여 드릴게요.
            </>
          ) : (
            <>
              고른 조건에 맞는 공고가 없어요.
              <br />
              조건을 하나 빼고 다시 찾아보세요.
            </>
          )}
        </div>
      )}

      {nextWeekCount > 0 ? (
        <details className={styles.next} open={thisWeekCount === 0 || nextOpen} onToggle={(event) => setNextOpen(event.currentTarget.open)}>
          <summary className={styles.nextSummary}>
            다음 주 마감 공고 <b>{nextWeekCount}개</b>
          </summary>
          <NoticeDayGroups groups={filteredNextWeek} draftHref={draftHref} />
        </details>
      ) : null}

      {showFreeBanner ? (
        <div className={styles.freeBanner}>
          <div>
            <b>맞는 공고가 없나요?</b>
            <span>사업을 한 줄만 적으면 기본 사업계획서 초안을 무료로 써 드려요.</span>
          </div>
          <Link className={styles.freeBannerLink} href="/">
            무료로 초안 만들기
          </Link>
        </div>
      ) : null}
    </div>
  );
}
