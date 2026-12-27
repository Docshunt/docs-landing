import { STAGES, type Conditions, type FieldId } from "./match.ts";

/** 지금 모집 중인 공고 하나. 서버가 공고 문구를 읽어 비교할 수 있는 값으로 바꿔 보낸다. */
export type OpenNotice = {
  id: string;
  title: string;
  agency?: string;
  type?: string;
  amount?: string;
  target?: string;
  /** 마감 시각(ms). 예산 소진·모집 완료 시까지면 없다. */
  closesAt?: number;
  closing: string;
  /** 비어 있으면 전국 */
  regions: string[];
  excludeRegions?: string[];
  districts?: string[];
  fields?: FieldId[];
  pre: boolean | null;
  biz: boolean | null;
  minYears?: number;
  maxYears?: number;
  ageMin?: number;
  ageMax?: number;
  /** 값으로 바꾸지 못해 직접 확인해야 하는 조건 */
  check?: string;
};

export type MatchedNotice = { notice: OpenNotice; status: "fit" | "check"; reason: string };

export function matchNotice(notice: OpenNotice, { region, district, stage, age, field }: Conditions): MatchedNotice | null {
  const years = STAGES.find(({ id }) => id === stage)?.years ?? null;
  const allowed = years === null ? notice.pre : notice.biz;
  const checks: string[] = [];

  if (notice.regions.length > 0 && !notice.regions.includes(region)) return null;
  if (notice.excludeRegions?.includes(region)) return null;
  if (allowed === false) return null;
  if (notice.fields && !notice.fields.includes(field)) return null;
  if (years !== null && notice.minYears && years < notice.minYears) return null;
  if (years !== null && notice.maxYears && years >= notice.maxYears) return null;
  if (notice.ageMin && age < notice.ageMin) return null;
  if (notice.ageMax && age > notice.ageMax) return null;

  if (notice.districts && !notice.districts.some((name) => name === district)) {
    // 입주 공고의 시·군·구는 신청할 회사가 아니라 들어갈 곳의 위치다.
    const isSpace = notice.type === "공간·입주";
    if (!isSpace && district && district !== "그 외") return null;
    const [first, ...others] = notice.districts;
    const place = `${first}${others.length > 0 ? ` 등 ${notice.districts.length}개 지역` : ""}`;
    checks.push(isSpace ? `${place}에 입주하는 공고예요` : `${place}에 있어야 해요`);
  }
  if (notice.check) checks.push(notice.check);
  if (allowed === null) checks.push(years === null ? "예비창업자도 되는지 확인해 주세요" : "지원 대상을 확인해 주세요");

  const [reason] = checks;
  return reason ? { notice, status: "check", reason } : { notice, status: "fit", reason: "입력한 조건과 맞아요" };
}

/** 마감이 지난 공고는 빼고, 조건이 맞는 것부터 마감이 빠른 순서로 둔다. */
export function matchNotices(notices: readonly OpenNotice[], conditions: Conditions, now: Date) {
  return notices
    .filter(({ closesAt }) => !closesAt || closesAt > now.getTime())
    .flatMap((notice) => matchNotice(notice, conditions) ?? [])
    .sort(
      (a, b) =>
        Number(b.status === "fit") - Number(a.status === "fit") ||
        (a.notice.closesAt ?? Infinity) - (b.notice.closesAt ?? Infinity) ||
        a.notice.title.localeCompare(b.notice.title, "ko"),
    );
}

const DAY_MS = 86_400_000;
const TYPE_WEIGHT: Record<string, number> = {
  "사업화 자금": 60,
  "R&D": 40,
  "융자·보증": 30,
  "공간·입주": 25,
  "판로·마케팅": 25,
  "투자·IR": 25,
};

/** 신청서를 쓸 시간이 닷새는 남은 공고 중 먼저 볼 것을 고른다. */
export function pickNotices(matches: readonly MatchedNotice[], now: Date, count = 3) {
  const score = ({ notice }: MatchedNotice) =>
    (TYPE_WEIGHT[notice.type ?? ""] ?? 0) + (notice.regions.length > 0 ? 15 : 0) + (notice.fields ? 40 : 0) + (notice.closesAt ? 5 : 0);
  return matches
    .filter(({ status, notice }) => status === "fit" && (!notice.closesAt || notice.closesAt - now.getTime() > 5 * DAY_MS))
    .toSorted((a, b) => score(b) - score(a))
    .slice(0, count);
}
