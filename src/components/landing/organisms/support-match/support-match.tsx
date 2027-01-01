"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { trackSupportMatch } from "@/components/landing/data/analytics";
import { landingStartUrl } from "@/components/landing/data/start-url";
import {
  alwaysOpen,
  buildListing,
  closingThisWeek,
  countByAgency,
  daysLeft,
  daysToSunday,
  distinctNames,
  isRolling,
  majorPrograms,
  recommend,
  SORTS,
  sortNotices,
  sortPrograms,
  type SortId,
} from "@/data/startup-programs-2027/listing/listing";
import { findAgencies } from "@/data/startup-programs-2027/listing/search";
import { stageOf, type Conditions } from "@/data/startup-programs-2027/match";
import { grantTotalLabel, type MatchedNotice, type OpenNotice } from "@/data/startup-programs-2027/open-notices";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { canReport, NOTICE_URL, reportQuery, shortWhenLabel, type ProgramDetails } from "@/data/startup-programs-2027/report";
import { APP_URL } from "@/seo/metadata";

import { AgencyStrip } from "./agency-logo";
import { MatchFilters, type FilterKey } from "./match-filters";
import { AlwaysRow, ClosingRow, ddayLabel, MajorRow, NoticeList, ProgramList } from "./notice-rows";
import { NoticeSearch, type Suggestions } from "./notice-search";
import { keepForReturn, takeMatchReturn, type Saved } from "./match-return";
import styles from "./support-match.module.css";

const EMPTY: Conditions = { region: "", district: "", stage: "", age: null, fields: [], restart: false, types: [] };
/** 처음에 보이는 줄 수. 한 줄로 쌓이는 좁은 화면에서는 아래 상시 모집까지 가깝게 줄인다. */
const WIDE_SIZE = 14;
const NARROW_SIZE = 10;
const PAGE_SIZE = 30;
const MAJOR_FIRST = 3;

function firstSize() {
  return window.matchMedia("(max-width: 1100px)").matches ? NARROW_SIZE : WIDE_SIZE;
}

const VIEWS = {
  week: { title: "이번 주 마감하는 지원사업", chip: "이번 주 마감" },
  always: { title: "상시 모집하는 지원사업", chip: "상시 모집" },
  soon: { title: "오픈 예정 공고", chip: "오픈 예정 공고" },
} as const;
type View = keyof typeof VIEWS | "";

/** 브라우저의 뒤로 가기로 왔을 때 되살릴 것은 방문 기록에 담아 둔다. */
function savedState() {
  return (window.history.state as { supportMatch?: Saved } | null)?.supportMatch;
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={16} height={16}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

type SupportMatchProps = {
  /** 공고가 올라온 기관 수 */
  agencyCount: number;
  /** PDF에서 돌아온 주소에 실린 조건 */
  initialConditions?: Conditions | undefined;
  /** 모집 중인 공고를 불러오지 못했으면 null */
  notices: readonly OpenNotice[] | null;
  /** 서버와 브라우저가 같은 시각으로 마감을 센다. */
  now: number;
};

export function SupportMatch({ agencyCount, initialConditions, notices, now: nowMs }: SupportMatchProps) {
  const router = useRouter();
  const list = useSearchParams().get("list") ?? "";
  const view: View = Object.hasOwn(VIEWS, list) ? (list as View) : "";
  const now = useMemo(() => new Date(nowMs), [nowMs]);

  const [conditions, setConditions] = useState(initialConditions ?? EMPTY);
  const [word, setWord] = useState("");
  const [agency, setAgency] = useState("");
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const [chosenSort, setChosenSort] = useState<SortId | null>(null);
  const [size, setSize] = useState(WIDE_SIZE);
  const [showsAllMajor, setShowsAllMajor] = useState(false);
  const [opened, setOpened] = useState<number | null>(null);
  const [linked, setLinked] = useState<number | null>(null);
  const [details, setDetails] = useState<ProgramDetails>({});
  // 조건을 비울 때 나이 입력칸에 쓰던 글자도 지운다.
  const [resetCount, setResetCount] = useState(0);

  const sort = chosenSort ?? (view === "week" ? "end" : "best");
  const { region, stage, age, fields, types } = conditions;
  const hasFilters = Boolean(region || stage || age !== null || fields.length > 0 || types.length > 0);
  const hasConditions = hasFilters || Boolean(word || agency);

  const listing = useMemo(
    () => buildListing({ notices: notices ?? [], programs: STARTUP_PROGRAMS, conditions, now, search: word, agency }),
    [agency, conditions, notices, now, word],
  );
  const { joint, open } = listing;
  const soon = useMemo(() => {
    const sorted = sortPrograms(listing.soon, conditions, now);
    if (linked === null || sorted.some(({ program }) => program.id === linked)) return sorted;
    // PDF를 받은 뒤 공고가 열렸거나 시기가 지난 사업도 링크로 오면 맨 위에 보인다.
    return [...STARTUP_PROGRAMS.filter(({ id }) => id === linked).map((program) => ({ program })), ...sorted];
  }, [conditions, linked, listing.soon, now]);

  const week = useMemo(() => closingThisWeek(open, now), [now, open]);
  const always = useMemo(() => alwaysOpen(open), [open]);
  const shown = useMemo(
    () => sortNotices(view === "week" ? week : view === "always" ? always : open, sort, conditions, now),
    [always, conditions, now, open, sort, view, week],
  );
  const shownJoint = view ? [] : joint;
  const urgent = useMemo(() => {
    // 오늘 마감을 두 개까지 먼저 넣고, 나머지는 추천순으로 골라 날짜순으로 보인다.
    const good = recommend(week, conditions, now);
    const isToday = ({ notice }: MatchedNotice) => daysLeft(notice.closesAt ?? 0, now) === 0;
    const picks = new Set([...good.filter(isToday).slice(0, 2), ...good.filter((match) => !isToday(match)), ...good]);
    return [...picks].slice(0, 5).sort((a, b) => (a.notice.closesAt ?? 0) - (b.notice.closesAt ?? 0));
  }, [conditions, now, week]);
  const alwaysPicks = useMemo(() => distinctNames(recommend(always, conditions, now), 3), [always, conditions, now]);
  const major = useMemo(() => majorPrograms(listing, conditions, now), [conditions, listing, now]);

  const rowCount = shown.length + shownJoint.length;
  const total = view === "soon" ? soon.length : view ? rowCount : rowCount + (hasConditions ? soon.length : 0);
  const showsSoon = soon.length > 0 && (view ? view === "soon" : Boolean(word) || rowCount === 0);
  const showsNow = view !== "soon" && (!notices || view !== "" || rowCount > 0 || soon.length === 0);
  const showsSide = !word && !view;

  const loadDetails = useCallback(() => {
    import("@/data/startup-programs-2027/details.json").then(
      (module) => setDetails(module.default),
      () => undefined,
    );
  }, []);

  /** 보던 목록과 조건을 방문 기록에 남긴다. `to`는 보러 가는 공고의 주소다. */
  const remember = (to?: string) => {
    const supportMatch: Saved = { agency, conditions, size, sort: chosenSort, word, y: window.scrollY };
    window.history.replaceState({ ...window.history.state, supportMatch }, "");
    if (to) keepForReturn(to, view, supportMatch);
  };

  /** 조건을 바꾼 뒤 새로고침했을 때 예전 조건이 되살아나지 않게 한다. */
  const forget = () => {
    if (savedState()) window.history.replaceState({ ...window.history.state, supportMatch: undefined }, "");
  };

  const restore = useCallback((saved: Saved) => {
    setOpened(null);
    setAgency(saved.agency);
    // 업력이 8단계이던 때 남긴 기록도 읽는다.
    setConditions({ ...saved.conditions, stage: stageOf(saved.conditions.stage) ?? "" });
    setChosenSort(saved.sort);
    setSize(saved.size);
    setWord(saved.word);
    requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, saved.y)));
  }, []);

  useEffect(() => {
    const start = () => {
      const returned = takeMatchReturn();
      if (returned) {
        const url = new URL(window.location.href);
        if (returned.list) url.searchParams.set("list", returned.list);
        // 기존 state를 넘기면 Next가 주소가 바뀐 것을 모른다.
        window.history.replaceState(null, "", url);
        window.history.replaceState({ ...window.history.state, supportMatch: returned.saved }, "");
      }
      const saved = savedState();
      const id = /^#program-(\d+)$/.exec(window.location.hash)?.[1];
      if (saved) {
        restore(saved);
      } else if (id && STARTUP_PROGRAMS.some((program) => String(program.id) === id)) {
        const url = new URL(window.location.href);
        url.searchParams.set("list", "soon");
        // 기존 state를 넘기면 Next가 주소가 바뀐 것을 모른다.
        window.history.replaceState(null, "", url);
        setLinked(Number(id));
        setOpened(Number(id));
        // 고른 사업이 접힌 줄에 있어도 보이게 한다.
        setSize(STARTUP_PROGRAMS.length);
        loadDetails();
      } else {
        setSize(firstSize());
      }
    };
    const frame = requestAnimationFrame(start);
    const onPopState = () => {
      const saved = savedState();
      if (saved) restore(saved);
      else setChosenSort(null);
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", start);
    };
  }, [loadDetails, restore]);

  const startOver = () => {
    forget();
    setSize(firstSize());
    setOpened(null);
    setLinked(null);
  };

  const show = (next: View) => {
    remember();
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("list", next);
    else url.searchParams.delete("list");
    url.hash = "";
    window.history.pushState(null, "", url);
    setChosenSort(null);
    startOver();
    if (next === "soon") setSize(PAGE_SIZE);
  };
  const openView = (next: View) => {
    show(next);
    window.scrollTo(0, 0);
  };

  const search = (next: { agency: string; word: string }) => {
    if (view) show("");
    setAgency(next.agency);
    setWord(next.word);
    startOver();
    window.scrollTo(0, 0);
  };

  const toggle = (id: number) => {
    setLinked(null);
    setOpened((current) => (current === id ? null : id));
    loadDetails();
  };

  const suggest = (query: string): Suggestions => {
    const input = { notices: notices ?? [], programs: STARTUP_PROGRAMS, conditions, now };
    const hits = buildListing({ ...input, search: query });
    return {
      agencies: findAgencies(query, countByAgency(input), 3),
      programs: [
        ...recommend(hits.open, conditions, now).map(({ notice }) => {
          const days = notice.closesAt ? daysLeft(notice.closesAt, now) : null;
          return {
            key: notice.id,
            title: notice.title,
            note: days === null ? "상시" : ddayLabel(days),
            isHot: days !== null && days < 4,
            open: () => {
              const path = `/support-programs/${encodeURIComponent(notice.id)}`;
              remember(path);
              router.push(path);
            },
          };
        }),
        ...hits.soon.map(({ program }) => ({
          key: `program-${program.id}`,
          title: program.name,
          note: shortWhenLabel(program),
          isHot: false,
          open: () => {
            search({ agency: "", word: program.name });
            setOpened(program.id);
            loadDetails();
          },
        })),
      ].slice(0, 5),
    };
  };

  const sunday = new Date(nowMs + 9 * 3_600_000 + daysToSunday(now) * 86_400_000);
  const grant = hasConditions ? "" : grantTotalLabel(open, stage);
  const title = word
    ? `‘${word}’ 검색 결과`
    : view
      ? VIEWS[view].title
      : agency
        ? `${agency} 지원사업`
        : hasConditions
          ? "내 조건에 맞는 지원사업"
          : "지금 신청할 수 있는 지원사업";
  const lead = word ? (
    total > 0 ? (
      "모집 중인 공고와 오픈 예정 공고에서 찾았어요"
    ) : (
      "검색어를 줄이거나 조건을 빼고 찾아보세요"
    )
  ) : view ? (
    {
      week: `${sunday.getUTCMonth() + 1}월 ${sunday.getUTCDate()}일(일)까지 신청을 받아요`,
      always: "예산 소진이나 모집 완료 시 종료돼요.",
      soon: "예정 시기는 바뀔 수 있어요",
    }[view]
  ) : grant ? (
    <>
      지원금 합계 <em>최대 {grant}</em>
    </>
  ) : null;
  const controls = { details, opened, onToggle: toggle };

  const chips = (
    <>
      {view && (
        <button type="button" className={styles.chip} aria-label={`${VIEWS[view].chip} 빼고 전체 보기`} onClick={() => openView("")}>
          <span>{VIEWS[view].chip}</span>
          <CloseIcon />
        </button>
      )}
      {agency && (
        <button
          type="button"
          className={styles.chip}
          aria-label={`${agency} 빼기`}
          onClick={() => {
            setAgency("");
            startOver();
          }}
        >
          <span>{agency}</span>
          <CloseIcon />
        </button>
      )}
    </>
  );
  // 검색어·기관·목록 보기는 PDF에 담지 않으므로, 화면과 PDF가 같을 때만 보인다.
  const pdf = canReport(conditions) && !word && !agency && !view && (
    <a className={styles.pdf} href={`/api/notice-2027?${reportQuery(conditions)}`} download onClick={() => trackSupportMatch("pdf_click")}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width={18} height={18}>
        <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
      </svg>
      PDF로 받기
    </a>
  );

  return (
    <div
      className={styles.page}
      onClickCapture={(event) => {
        const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="/support-programs/"]');
        if (link) remember(link.pathname);
      }}
    >
      <div className={styles.top}>
        <div>
          <h1 aria-live="polite">
            {title} {(notices || hasConditions || view === "soon") && <em>{total}개</em>}
          </h1>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
        <NoticeSearch
          key={`search-${resetCount}`}
          word={word}
          suggest={suggest}
          onAgency={(name) => search({ agency: name, word: "" })}
          onFocus={() => setOpenFilter(null)}
          // 제안은 기관을 가리지 않고 찾으므로, 새로 찾은 말도 고른 기관 밖까지 보인다.
          onSearch={(next) => search({ agency: next ? "" : agency, word: next })}
        />
      </div>

      <MatchFilters
        key={resetCount}
        action={pdf}
        canReset={hasConditions}
        chips={chips}
        conditions={conditions}
        open={openFilter}
        setOpen={setOpenFilter}
        resultLabel={total ? `지원사업 ${total}개 보기` : "맞는 사업이 없어요"}
        onChange={(patch) => {
          if (!hasFilters) trackSupportMatch("filter");
          setConditions((current) => ({ ...current, ...patch }));
          startOver();
        }}
        onReset={() => {
          if (view) show("");
          setConditions(EMPTY);
          setAgency("");
          setWord("");
          setResetCount((count) => count + 1);
          startOver();
        }}
      />

      {showsSide && <AgencyStrip count={agencyCount} />}

      <div className={`${styles.columns} ${showsSide && showsNow ? "" : styles.single}`}>
        {showsNow && (
          <section className={styles.now}>
            <div className={styles.heading}>
              <h2>모집 중인 공고 {notices && <em>{rowCount}개</em>}</h2>
              {rowCount > 0 && (
                <div className={styles.sorts} role="group" aria-label="정렬">
                  {SORTS.filter(({ id }) => !(view === "always" && id === "end")).map(({ id, label }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={sort === id}
                      onClick={() => {
                        forget();
                        setChosenSort(id);
                        setSize(firstSize());
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {notices ? (
              <NoticeList
                conditions={conditions}
                joint={shownJoint}
                matches={shown}
                now={now}
                isPlain={Boolean(word)}
                showReason={hasFilters}
                size={size}
                sort={sort}
              />
            ) : (
              <p className={styles.empty}>
                모집 중인 공고를 불러오지 못했어요.
                <br />
                잠시 뒤 새로고침해 주세요.
              </p>
            )}
            {notices && rowCount === 0 && <p className={styles.empty}>지금 모집 중인 공고 중에는 없어요.</p>}
            {rowCount > size && (
              <button type="button" className={styles.more} onClick={() => setSize((count) => count + PAGE_SIZE)}>
                더 보기 {rowCount - size}
              </button>
            )}
          </section>
        )}

        {showsSide && (
          <div className={styles.side}>
            {week.length > 0 && (
              <section className={`${styles.box} ${styles.week}`}>
                <div className={styles.heading}>
                  <h2>
                    이번 주 마감 <em>{week.length}개</em>
                  </h2>
                  <button type="button" onClick={() => openView("week")}>
                    모두 보기
                  </button>
                </div>
                <ul>
                  {urgent.map((match) => (
                    <ClosingRow key={match.notice.id} match={match} now={now} />
                  ))}
                </ul>
              </section>
            )}
            {major.length > 0 && (
              <section className={`${styles.box} ${styles.major} ${showsAllMajor ? styles.allMajor : ""}`}>
                <div className={styles.heading}>
                  <h2>주요 지원사업</h2>
                  <button type="button" onClick={() => openView("soon")}>
                    오픈 예정 공고 {soon.length}개 모두 보기
                  </button>
                </div>
                <ul>
                  {major.map((item) => (
                    <MajorRow key={"notice" in item ? item.notice.id : item.match.program.id} item={item} now={now} {...controls} />
                  ))}
                </ul>
                {!showsAllMajor && major.length > MAJOR_FIRST && (
                  <button type="button" className={styles.majorMore} onClick={() => setShowsAllMajor(true)}>
                    더 보기 {major.length - MAJOR_FIRST}
                  </button>
                )}
              </section>
            )}
            {alwaysPicks.length > 0 && (
              <section className={`${styles.box} ${styles.always}`}>
                <div className={styles.heading}>
                  <h2>
                    상시 모집 <em>{always.length}개</em>
                  </h2>
                  <button type="button" onClick={() => openView("always")}>
                    모두 보기
                  </button>
                </div>
                <ul>
                  {alwaysPicks.map((match) => (
                    <AlwaysRow key={match.notice.id} match={match} />
                  ))}
                </ul>
                <p className={styles.note}>예산 소진이나 모집 완료 시 종료돼요.</p>
              </section>
            )}
          </div>
        )}
      </div>

      {showsSoon && (
        <section className={styles.soon}>
          <div className={styles.heading}>
            <h2>
              오픈 예정 공고 <em>{soon.length}개</em>
            </h2>
            {view !== "soon" && <small>예정 시기는 바뀔 수 있어요</small>}
          </div>
          <ProgramList
            conditions={conditions}
            isRolling={({ program }) => isRolling(program)}
            linked={linked}
            matches={soon}
            size={size}
            {...controls}
          />
          {soon.length > size && (
            <button type="button" className={styles.more} onClick={() => setSize((count) => count + PAGE_SIZE)}>
              더 보기 {soon.length - size}
            </button>
          )}
          <aside className={styles.draft}>
            <p>공고가 나오기 전에 사업계획서 초안부터 만들어 두세요</p>
            <a href={landingStartUrl(APP_URL, "")} onClick={() => trackSupportMatch("prepare_click")}>
              사업계획서 만들기
            </a>
          </aside>
          <p className={styles.note}>
            출처:{" "}
            <a href={NOTICE_URL} target="_blank" rel="noreferrer">
              중소벤처기업부 2027년 창업지원사업 통합공고
            </a>{" "}
            (2026년 12월 24일). 일정과 자격은 바뀔 수 있어요.
          </p>
        </section>
      )}
    </div>
  );
}
