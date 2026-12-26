"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { subscribeLocationSearch } from "@/components/landing/data/attribution";
import { CalendarSelect } from "@/components/site/molecules/support-calendar/calendar-select";
import {
  AGE_OPTIONS,
  FIELD_OPTIONS,
  REGION_OPTIONS,
  STAGE_OPTIONS,
  calendarSummary,
  filterCalendar,
  groupByMonth,
  initiallyOpen,
  readCalendarFilters,
  writeCalendarFilters,
  type CalendarFilters,
} from "@/data/support-calendar/filters";
import type { CalendarItem } from "@/data/support-calendar/types";

import { CalendarTable } from "./calendar-list-view";
import { CalendarMonth } from "./calendar-month-view";
import styles from "./support-calendar.module.css";

type SupportCalendarProps = {
  items: CalendarItem[];
  /** 서버가 받은 주소의 물음표 뒤. 링크로 들어온 사람에게 처음부터 거른 화면을 보여 준다. */
  initialSearch: string;
  /** "2027-01" 형식의 시작하는 달. 이 달과 그다음 달을 펴 둔다. */
  startMonth: string;
  appOrigin: string;
  campaign: string;
};

/** 재창업 화면에서 업력으로 다시 보게 잇는 단계 */
const YEAR_STAGES: string[] = ["y3", "y7", "y7plus"];

/** 월로 옮겨 간다. 누를 때마다 방문 기록이 쌓이면 뒤로 가기로 나갈 수 없어, 주소만 바꾸고 기록은 늘리지 않는다. */
function goToMonth(month: string) {
  const section = document.getElementById(month);
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${month}`);
  section?.scrollIntoView();
  section?.querySelector("button")?.focus({ preventScroll: true });
}

const readSearch = () => window.location.search;

/** 화면에 보이는 달을 월 줄에 표시하고, 그 단추가 보이도록 줄을 옆으로 민다. 맨 위에서는 처음 펴 둔 묶음(first)을 고른 것으로 둔다. */
function useActiveMonth(months: string, first: string | undefined) {
  const barRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = months.split(" ").flatMap((month) => document.getElementById(month) ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find(({ isIntersecting }) => isIntersecting);
        if (entered) setActive(window.scrollY > 0 ? entered.target.id : "");
      },
      { rootMargin: "-140px 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    // 맨 위로 돌아오면 마지막에 지나온 달이 아니라 처음 상태로 되돌린다.
    const resetAtTop = () => {
      if (window.scrollY <= 0) setActive("");
    };
    window.addEventListener("scroll", resetAtTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", resetAtTop);
    };
  }, [months]);

  useEffect(() => {
    const bar = barRef.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current="true"]');
    bar?.scrollTo({ left: active && link ? link.offsetLeft - 16 : 0, behavior: "smooth" });
  }, [active]);

  return { barRef, active: active && months.split(" ").includes(active) ? active : first };
}

export function SupportCalendar({ items, initialSearch, startMonth, appOrigin, campaign }: SupportCalendarProps) {
  const search = useSyncExternalStore(
    subscribeLocationSearch,
    readSearch,
    useCallback(() => initialSearch, [initialSearch]),
  );
  const filters = useMemo(() => readCalendarFilters(search), [search]);
  const { matched, unsure } = useMemo(() => filterCalendar(items, filters), [items, filters]);
  const shown = useMemo(() => [...matched, ...unsure], [matched, unsure]);
  const unsureIds = useMemo(() => new Set(unsure.map(({ id }) => id)), [unsure]);
  const groups = useMemo(() => groupByMonth(shown, startMonth), [shown, startMonth]);
  const firstOpen = useMemo(() => initiallyOpen(groups), [groups]);
  /** 직접 펴거나 접은 달 */
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const { barRef, active } = useActiveMonth(filters.view === "month" ? groups.map(({ month }) => month).join(" ") : "", firstOpen[0]);

  const stageLabel = STAGE_OPTIONS.find(({ value }) => value === filters.stage)?.label;
  const filtered = Boolean(filters.stage || filters.age || filters.region || filters.field || filters.all);
  const update = (patch: Partial<CalendarFilters>) => {
    window.history.replaceState(null, "", `${window.location.pathname}${writeCalendarFilters(window.location.search, patch)}`);
  };

  return (
    <div className={styles.calendar}>
      <div className={styles.filters} role="group" aria-label="창업 단계 고르기">
        {[{ value: "", label: "전체" }, ...STAGE_OPTIONS].map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={styles.chip}
            aria-pressed={filters.stage === value}
            onClick={() => update({ stage: value })}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.filters} role="group" aria-label="나이·지역·분야로 거르기">
        <CalendarSelect label="나이" value={filters.age} options={AGE_OPTIONS} onChange={(age) => update({ age })} />
        <CalendarSelect label="지역" value={filters.region} options={REGION_OPTIONS} onChange={(region) => update({ region })} />
        <CalendarSelect label="분야" value={filters.field} options={FIELD_OPTIONS} onChange={(field) => update({ field })} />
        <button type="button" className={styles.chip} aria-pressed={filters.all} onClick={() => update({ all: !filters.all })}>
          주관기관·교육생·행사·펀드 포함
        </button>
        {filtered ? (
          <button type="button" className={styles.reset} onClick={() => update({ stage: "", age: "", region: "", field: "", all: false })}>
            초기화
          </button>
        ) : null}
      </div>

      <div className={styles.summary}>
        <p aria-live="polite">{calendarSummary(groups)}</p>
        <div className={styles.views} role="group" aria-label="보기 방식">
          <button type="button" aria-pressed={filters.view === "month"} onClick={() => update({ view: "month" })}>
            월별
          </button>
          <button type="button" aria-pressed={filters.view === "list"} onClick={() => update({ view: "list" })}>
            목록
          </button>
        </div>
      </div>

      {filters.view === "month" && groups.length ? (
        <nav className={styles.months} aria-label="월로 가기" ref={barRef}>
          {groups.map(({ month, shortTitle, items: monthItems }) => (
            <a
              key={month}
              href={`#${month}`}
              aria-current={active === month}
              onClick={(event) => {
                setToggled((value) => ({ ...value, [month]: true }));
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                goToMonth(month);
              }}
            >
              {shortTitle}
              <span>{monthItems.length}</span>
            </a>
          ))}
        </nav>
      ) : null}

      {filters.stage === "restart" ? (
        <p className={styles.unsure}>
          재창업 기업을 뽑는 사업을 먼저 보여 드려요. 일반 창업 사업도 업력 조건이 맞으면 신청할 수 있는 경우가 있어요. 자격은 모집공고에서
          확인하세요.
          <span className={styles.byYears}>
            업력으로 보기
            {STAGE_OPTIONS.filter(({ value }) => YEAR_STAGES.includes(value)).map(({ value, label }) => (
              <a
                key={value}
                href={writeCalendarFilters(search, { stage: value })}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  update({ stage: value });
                }}
              >
                {label}
              </a>
            ))}
          </span>
        </p>
      ) : null}
      {unsure.length ? (
        <p className={styles.unsure}>
          ‘대상은 원문 확인’으로 적은 {unsure.length}개는{" "}
          {stageLabel && !filters.age && !filters.region
            ? `${stageLabel}${filters.stage === "restart" ? " 기업" : ""}도 되는지`
            : "고른 조건에 맞는지"}{" "}
          통합공고만으로 알 수 없는 사업이에요.
        </p>
      ) : null}
      {!shown.length ? <p className={styles.empty}>고른 조건에 맞는 사업이 없어요. 조건을 하나 빼고 다시 찾아보세요.</p> : null}
      {filters.view === "month"
        ? groups.map((group) => {
            const open = toggled[group.month] ?? firstOpen.includes(group.month);
            return (
              <CalendarMonth
                key={group.month}
                group={group}
                unsureIds={unsureIds}
                open={open}
                onToggle={() => setToggled((value) => ({ ...value, [group.month]: !open }))}
                appOrigin={appOrigin}
                campaign={campaign}
              />
            );
          })
        : shown.length > 0 && <CalendarTable groups={groups} unsureIds={unsureIds} appOrigin={appOrigin} campaign={campaign} />}
    </div>
  );
}
