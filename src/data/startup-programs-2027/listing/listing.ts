import { matchPrograms, programScore, upcomingMonth, type Conditions, type MatchedProgram, type StartupProgram } from "../match.ts";
import { grantOf, matchNotices, nameKey, topAmountOf, withoutOpened, type MatchedNotice, type OpenNotice } from "../open-notices.ts";
import { agenciesOf, programAgency } from "./agencies.ts";
import { textFinder } from "./search.ts";

const DAY_MS = 86_400_000;
const kstDay = (time: number) => Math.floor((time + 9 * 3_600_000) / DAY_MS);
const kstMonth = (now: Date) => new Date(now.getTime() + 9 * 3_600_000).toISOString().slice(0, 7);

export function daysLeft(closesAt: number, now: Date) {
  return kstDay(closesAt) - kstDay(now.getTime());
}

/** 같은 공고가 K-Startup과 기업마당에 함께 올라오면 한 번만 보인다. 지역이 다르면 다른 공고다. */
function withoutRepeats(matches: readonly MatchedNotice[]) {
  const seen = new Set<string>();
  return matches.filter(({ notice: { title, closesAt, closing, regions } }) => {
    const name = title.replace(/\[[^\]]*\]|[^0-9a-zA-Z가-힣Ⅰ-ⅿ①-⑳]/g, "");
    const key = [name, closesAt ? kstDay(closesAt) : closing, [...regions].sort().join()].join("|");
    return !seen.has(key) && seen.add(key);
  });
}

export type Listing = {
  /** 모집 중인 공고. 마감이 빠른 순서 */
  open: MatchedNotice[];
  /** 대학·연구소도 신청하는 연구과제. R&D나 기관을 골랐을 때만 따로 묶는다. */
  joint: MatchedNotice[];
  /** 아직 공고가 나오지 않은 통합공고 사업 */
  soon: MatchedProgram[];
};

type ListingInput = {
  notices: readonly OpenNotice[];
  programs: readonly StartupProgram[];
  conditions: Conditions;
  now: Date;
  search?: string;
  agency?: string;
};

/** 화면과 PDF가 같은 목록을 쓴다. */
export function buildListing({ notices, programs, conditions, now, search = "", agency = "" }: ListingInput): Listing {
  const noticeText = ({ title, agency: name = "" }: OpenNotice) => `${title}|${name}`;
  const programText = ({ name, agency: written }: StartupProgram) => `${name}|${programAgency(written)}`;
  const found = textFinder(search, () => [...notices.map(noticeText), ...programs.map(programText)]);
  const matches = withoutRepeats(matchNotices(notices, conditions, now));
  const shown = matches.filter(({ notice }) => (!agency || agenciesOf(notice.agency).includes(agency)) && found(noticeText(notice)));
  const month = kstMonth(now);
  const soon = matchPrograms(withoutOpened(programs, matches), conditions).filter(
    ({ program }) =>
      // 예정한 달이 지난 사업은 검색했을 때만 보인다.
      (search || !program.month || program.month >= month) &&
      (!agency || programAgency(program.agency) === agency) &&
      found(programText(program)),
  );
  if (search) return { open: shown, joint: [], soon };
  return {
    open: shown.filter(({ notice }) => !notice.isJointResearch),
    joint: agency || conditions.types.includes("R&D") ? shown.filter(({ notice }) => notice.isJointResearch) : [],
    soon,
  };
}

/** 기관을 골랐을 때 보일 공고와 오픈 예정 사업의 수. 모집 중인 공고가 있는 기관만 센다. */
export function countByAgency(input: Omit<ListingInput, "search" | "agency">): Map<string, number> {
  const matches = withoutRepeats(matchNotices(input.notices, input.conditions, input.now));
  const names = new Set(matches.flatMap(({ notice }) => agenciesOf(notice.agency)));
  const { soon } = buildListing(input);
  return new Map(
    [...names].map((name) => [
      name,
      matches.filter(({ notice }) => agenciesOf(notice.agency).includes(name)).length +
        soon.filter(({ program }) => programAgency(program.agency) === name).length,
    ]),
  );
}

/** 이번 주 일요일까지 남은 날 */
export function daysToSunday(now: Date) {
  return (7 - ((kstDay(now.getTime()) + 4) % 7)) % 7;
}

export function closingThisWeek(matches: readonly MatchedNotice[], now: Date) {
  return matches.filter(({ notice: { closesAt } }) => closesAt && daysLeft(closesAt, now) <= daysToSunday(now));
}

/** 마감일 없이 예산 소진이나 모집 완료 때까지 받는 공고 */
export function alwaysOpen(matches: readonly MatchedNotice[]) {
  return matches.filter(({ notice: { closesAt, closing } }) => !closesAt && /소진|완료|수시|상시/.test(closing));
}

const NARROW =
  /컨소시엄|제조|농공단지|의료|병원|물기업|연구기관|연구개발기관|해양|수산|농업|식품|출산|근로자|입주기업|추천받은|여행사|촬영|철강|안전|협력기업|거래관계|소상공인/;
const STARTUP = /창업|스타트업|예비/;
const TYPE_RATE: Readonly<Record<string, number>> = {
  "사업화 자금": 100,
  "R&D": 80,
  "투자·IR": 40,
  "해외 진출": 40,
  "융자·보증": 30,
};

/** 추천순: 사업계획서로 뽑는 사업화 자금·R&D, 창업기업 대상, 준비할 시간이 남은 공고를 앞에 둔다. */
export function recommend(matches: readonly MatchedNotice[], { region, stage }: Conditions, now: Date): MatchedNotice[] {
  const thisYear = kstMonth(now).slice(0, 4);
  const rate = ({ notice }: MatchedNotice) => {
    const { closesAt, pre, regions, target = "", title, type = "" } = notice;
    const days = closesAt ? daysLeft(closesAt, now) : 30;
    const text = `${title} ${target}`;
    return (
      (TYPE_RATE[type] ?? 0) +
      (STARTUP.test(text) ? 50 : 0) -
      (NARROW.test(text) ? 50 : 0) +
      (grantOf(notice) >= 1000 ? 25 : 0) +
      (days < 2 ? -120 : days < 5 ? -20 : closesAt ? 30 : 0) +
      (title.includes(thisYear) ? 30 : closesAt ? 0 : -40) +
      (stage === "pre" && pre ? 40 : 0) +
      (regions.length > 0 ? (region ? 30 : -60) : 0)
    );
  };
  const seen = new Map<string, number>();
  return matches
    .map((match) => ({ match, score: rate(match) }))
    .sort((a, b) => b.score - a.score)
    .map(({ match, score }) => {
      // 이름이 거의 같은 공고가 줄줄이 나오지 않게 뒤로 보낸다.
      const key = similarName(match.notice.title).slice(0, 7);
      const before = seen.get(key) ?? 0;
      seen.set(key, before + 1);
      return { match, score: score - before * 40 };
    })
    .sort((a, b) => b.score - a.score)
    .map(({ match }) => match);
}

const similarName = (title: string) => title.replace(/\[[^\]]*\]|\([^)]*\)|20\d\d년도?|\s/g, "");

/** 이름이 거의 같은 공고는 하나만 남긴다. */
export function distinctNames(matches: readonly MatchedNotice[], count: number) {
  const seen = new Set<string>();
  return matches
    .filter(({ notice }) => {
      const key = similarName(notice.title).slice(0, 6);
      return !seen.has(key) && seen.add(key);
    })
    .slice(0, count);
}

export const SORTS = [
  { id: "best", label: "추천순" },
  { id: "end", label: "마감순" },
  { id: "won", label: "지원금순" },
] as const;
export type SortId = (typeof SORTS)[number]["id"];

/** 고른 분야가 적힌 공고인가. 분야가 안 적힌 공고는 뒤에 둔다. */
export function namesField({ fields: written = [] }: { fields?: readonly string[] }, { fields }: Conditions) {
  return fields.some((field) => written.includes(field));
}

export function sortNotices(matches: readonly MatchedNotice[], sort: SortId, conditions: Conditions, now: Date): MatchedNotice[] {
  if (sort === "end") return [...matches];
  if (sort === "won") return [...matches].sort((a, b) => topAmountOf(b.notice) - topAmountOf(a.notice));
  // 여러 분야를 한꺼번에 받는 공고(제조업 전체 등)는 그 분야만 받는 공고 뒤에 둔다.
  const rank = ({ notice }: MatchedNotice) => (!namesField(notice, conditions) ? 2 : (notice.fields?.length ?? 0) > 3 ? 1 : 0);
  return recommend(matches, conditions, now).sort((a, b) => rank(a) - rank(b));
}

/** 정해진 시기 없이 그때그때 모집하는 사업 */
export const isRolling = ({ when, month }: StartupProgram) => !month && /상시|수시|연중/.test(when);

/** 고른 분야, 공고가 나올 달, 바로 맞는 사업, 사업화 자금과 예산 순서. 수시 모집은 맨 뒤 */
export function sortPrograms(matches: readonly MatchedProgram[], conditions: Conditions, now: Date): MatchedProgram[] {
  // 달 말에는 PDF의 "지난 일정"처럼 이번 달 사업을 뒤로 보낸다.
  const from = upcomingMonth(now);
  const month = ({ program: { month: first } }: MatchedProgram) => (!first ? "9998" : first < from ? "9999" : first);
  return [...matches].sort(
    (a, b) =>
      Number(isRolling(a.program)) - Number(isRolling(b.program)) ||
      Number(namesField(b.program, conditions)) - Number(namesField(a.program, conditions)) ||
      month(a).localeCompare(month(b)) ||
      Number(Boolean(a.reason)) - Number(Boolean(b.reason)) ||
      programScore(b.program, []) - programScore(a.program, []) ||
      a.program.id - b.program.id,
  );
}

const MAJOR_NAMES = ["모두의 창업", "초기창업패키지", "창업도약패키지", "창업중심대학", "청년창업사관학교", "재도전성공패키지"];
const MAJOR_COUNT = 6;

export type MajorItem = { name: string; notice: OpenNotice } | { name: string; match: MatchedProgram };

/** 주요 지원사업: 고른 분야의 사업, 공고가 열린 주요 사업, 곧 열릴 주요 사업, 예산이 큰 사업 순서 */
export function majorPrograms({ open, soon }: Listing, conditions: Conditions, now: Date): MajorItem[] {
  const ahead = soon.filter(({ program }) => (program.month ?? "") >= upcomingMonth(now));
  const byScore = (a: MatchedProgram, b: MatchedProgram) => programScore(b.program, []) - programScore(a.program, []);
  const rest = ahead.filter(({ program, reason }) => !reason && !MAJOR_NAMES.includes(program.name)).sort(byScore);
  const mine = rest
    .filter(({ program }) => namesField(program, conditions) && (conditions.region || program.region === "전국"))
    .slice(0, 3);
  const started = MAJOR_NAMES.flatMap((name) =>
    open
      .filter(
        ({ notice: { closesAt, regions, title, type } }) =>
          closesAt &&
          regions.length === 0 &&
          !title.includes("2026") &&
          (!type || type === "사업화 자금") &&
          nameKey(title).includes(nameKey(name)),
      )
      .map(({ notice }) => ({ name, notice })),
  ).sort((a, b) => (a.notice.closesAt ?? 0) - (b.notice.closesAt ?? 0));
  const names = MAJOR_NAMES.flatMap((name) => ahead.find(({ program }) => program.name === name && program.region === "전국") ?? []).sort(
    (a, b) => (a.program.month ?? "").localeCompare(b.program.month ?? ""),
  );
  const planned = (matches: readonly MatchedProgram[]) => matches.map((match) => ({ name: match.program.name, match }));
  return [...planned(mine), ...started, ...planned(names), ...planned(rest.filter((match) => !mine.includes(match)))].slice(0, MAJOR_COUNT);
}
