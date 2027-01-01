import { REGIONS, type FieldId } from "../data/startup-programs-2027/match.ts";
import type { OpenNotice } from "../data/startup-programs-2027/open-notices.ts";
import { formatSupportProgramDeadline, supportProgramId, supportProgramSourceLabel, type SupportProgram } from "./support-programs.ts";
import { isJointResearch, supportTypeOf } from "./support-type.ts";
import { parseDeadlineKst } from "./weekly-support-programs-model.ts";

const FIELD_MAP: Record<string, readonly FieldId[]> = {
  "IT · 소프트웨어": ["it"],
  "제조 · 하드웨어": ["make"],
  "모빌리티 · 물류 · 우주": ["make", "etc"],
  "의료 · 바이오 · 헬스케어": ["bio"],
  "농림수산 · 식품": ["food", "sea"],
  "에너지 · 환경 · 자원": ["env"],
  "콘텐츠 · 미디어 · 엔터테인먼트": ["cult"],
  "문화예술 · 스포츠 · 레저": ["cult"],
  "관광 · 여행 · 숙박": ["tour"],
  "공공 · 국방 · 안전 · 국제협력": ["defense", "etc"],
  "선박·해양모빌리티": ["sea"],
  "생활 · 패션 · 뷰티 · 반려동물": ["make", "etc"],
};
const ANY_FIELD = "사업분야 무관";
/** 분야가 비어 있는 공고는 지원 대상 문구로 가늠한다. */
const TARGET_FIELDS: ReadonlyArray<[RegExp, readonly FieldId[]]> = [
  [/의료기기|디지털헬스/, ["bio", "make", "it"]],
  [/제조\s*(업|기업|사업)/, ["make", "bio", "food", "env", "sea", "defense", "etc"]],
  [/영화|드라마|영상물|방송사|콘텐츠/, ["cult"]],
  // "서울 소재 기업"의 소재는 재료가 아니라 위치다.
  [/(?:첨단|친환경|나노|바이오|탄소|복합) ?소재|신소재|소재[·ㆍ] ?장비|부품|로봇|디스플레이/, ["make"]],
  [/여행사|여행업|관광/, ["tour"]],
  [/농업|농지|농식품/, ["food"]],
];

const BUSINESS = /기업|업체|사업자|소상공인|사업장|법인|농가|농업경영체|제조사|제작사|여행사|자영업|업소(?![가-힣])|허가 보유/;
const INSTITUTION = /기관|대학|협회|단체|연구소/;
const HOST_NOTICE = /(주관|운영|멘토|수행|전담)기관\s*(모집|선정)/;

const PRE = /예비(?!\)?\s*(사회적|마을))/;
const PRE_REJECTED = /예비창업자[^,.]*(불가|제외)/;
const YEARS =
  /^(예비창업자 또는 )?(?:(?:사업 ?개시일부터|창업 후|창업|업력) )?(\d+)년 (미만|이내|이하|이상)(?: (?:창업)?기업)?(?:\([\d.~ ]+창업\))?$/;
/** 창업한 햇수가 아니라 그 분야에서 사업한 햇수다. 적어도 그만큼은 된 기업이어야 한다. 다른 자격이 함께 적힌 문구에는 쓰지 않는다. */
const HISTORY = /^(?!.*(?:또는|혹은|예비|미만|이내|이하)).*사업 이력 (\d+)년 이상$/;
const PRE_ONLY = /^(?!.*(?:또는|혹은|초기|기창업))예비창업자(?:\([^)]*사업자 ?등록[^)]*없[^)]*\))?$/;
const UNREGISTERED = /사업자 ?등록[이을]? ?없는|사업자 ?미등록/;
const PRE_AND_BUSINESS = /^(전체|예비창업자 또는 기창업자)$/;
const BUSINESS_ONLY = /^(기창업|창업기업$|기존 사업자$|사업자등록)/;

type Eligibility = Pick<OpenNotice, "pre" | "biz" | "minYears" | "maxYears"> & { check?: string };

function audienceOf(target: string): Pick<OpenNotice, "pre" | "biz"> {
  const pre = PRE.test(target) && !PRE_REJECTED.test(target);
  const unregistered = UNREGISTERED.test(target);
  const biz =
    BUSINESS.test(target.replace(/예비\s*창업기업/g, "").replace(UNREGISTERED, "")) ||
    PRE_REJECTED.test(target) ||
    (unregistered && /창업자|\d+년/.test(target.replace(/예비\s*창업자/g, "")));
  if (!pre && !biz) return { pre: null, biz: null };
  return { pre, biz: biz || (unregistered ? false : null) };
}

export function parseYears(value: string | undefined, target: string): Eligibility {
  if (!value) return audienceOf(target);
  if (PRE_AND_BUSINESS.test(value)) return value === "전체" ? audienceOf(target) : { pre: true, biz: true };
  if (PRE_ONLY.test(value)) return { pre: true, biz: false };
  const match = value.match(YEARS);
  if (match) {
    const years = Number(match[2]);
    return { pre: Boolean(match[1]), biz: true, ...(match[3] === "이상" ? { minYears: years } : { maxYears: years }) };
  }
  if (BUSINESS_ONLY.test(value)) return { pre: false, biz: true };
  const history = value.match(HISTORY);
  if (history) return { pre: false, biz: true, minYears: Number(history[1]), check: `업력(${value})` };
  const audience = audienceOf(target);
  return {
    pre: PRE.test(value) && !PRE_REJECTED.test(value) ? true : audience.pre,
    biz: audience.biz || audienceOf(value).biz,
    check: `업력(${value})`,
  };
}

export function parseAge(value: string | undefined): Pick<OpenNotice, "ageMin" | "ageMax" | "check"> {
  if (!value || value === "전체") return {};
  const range = value.match(/^만 (\d+)(?:세? ?~ ?|세 이상 ?~? ?)(?:만 )?(\d+)세(?: 이하)?$/);
  if (range) return { ageMin: Number(range[1]), ageMax: Number(range[2]) };
  const single = value.match(/^만 (\d+)세 (이상|이하)$/);
  if (single) return single[2] === "이상" ? { ageMin: Number(single[1]) } : { ageMax: Number(single[1]) };
  return { check: `나이(${value})` };
}

const REGION_HINT = new RegExp(`(?:^|[\\s[(])(${[...REGIONS, "전남", "광주"].join("|")})(?=$|[\\s\\])·,]|도|시|에|내)`);

function regionOf(name: string) {
  if (name === "전남" || name === "광주" || name.startsWith("전남광주")) return "전남광주";
  return REGIONS.find((region) => region === name);
}

/** `hints`는 지역 값이 비어 있을 때 대신 읽을 문구(지역 조건, 제목, 지원 대상)다. */
export function parseRegion(
  value: string | null | undefined,
  hints: readonly string[],
): Pick<OpenNotice, "regions" | "excludeRegions" | "districts"> & { known: boolean } {
  const raw = value?.trim() ?? "";
  if (raw.startsWith("전국")) {
    const excluded = (raw.match(/제외:\s*([^)]+)/)?.[1] ?? "").split(/[,·]\s*/).flatMap((name) => regionOf(name.trim()) ?? []);
    return { regions: [], known: true, ...(excluded.length > 0 && { excludeRegions: excluded }) };
  }
  const regions = new Set<string>();
  const districts = new Set<string>();
  for (const part of raw.split(/,\s*/)) {
    const [name = "", district] = part.split(" ");
    const region = regionOf(name);
    if (!region) continue;
    regions.add(region);
    if (district && /[시군구]$/.test(district)) districts.add(district);
  }
  if (regions.size === 0) {
    const hinted = hints.map((hint) => hint.match(REGION_HINT)?.[1]).find(Boolean);
    const region = hinted && regionOf(hinted);
    return { regions: region ? [region] : [], known: Boolean(region) };
  }
  return { regions: [...regions], known: true, ...(districts.size > 0 && { districts: [...districts] }) };
}

function parseFields(values: readonly string[], target: string): FieldId[] | undefined {
  if (values.includes(ANY_FIELD)) return undefined;
  if (values.length === 0) {
    const inferred = TARGET_FIELDS.find(([pattern]) => pattern.test(target))?.[1];
    return inferred && [...inferred];
  }
  // 큰 분야는 "제조 · 하드웨어"처럼 가운뎃점 양옆을 띄우고, 세부 분야는 붙여 쓴다.
  const fields = values.flatMap((value): readonly FieldId[] => FIELD_MAP[value] ?? (value.includes(" · ") ? ["etc"] : []));
  return fields.length > 0 ? [...new Set(fields)] : undefined;
}

/** 창업자가 아니라 사업을 맡아 운영할 기관을 뽑는 공고 */
function isForInstitution(title: string, target: string) {
  return HOST_NOTICE.test(title) || (INSTITUTION.test(target) && !BUSINESS.test(target) && !/창업|개인|팀/.test(target));
}

/** 반년 안에 끝나면 연도를 뺀다. */
function closingDate(program: SupportProgram, closesAt: number) {
  const date = formatSupportProgramDeadline({ deadline: program.deadline, deadlineDateOnly: true }) ?? "";
  return closesAt - Date.now() < 180 * 86_400_000 ? date.replace(/^\d+년 /, "") : date;
}

/** 같은 공고를 여러 곳에서 가져오면 "2027년도 『…』"처럼 연도 표기와 문장 부호만 다르다. 지역이나 시·군·구가 다르면 다른 공고로 본다. */
export function sameNoticeKey({ title, regions, districts = [] }: Pick<OpenNotice, "title" | "regions" | "districts">) {
  return `${title.replace(/(20\d\d)년도/g, "$1년").replace(/[^0-9a-z가-힣\p{Script=Han}Ⅰ-ⅿ①-⑳]/giu, "")} ${regions.join()} ${districts.join()}`;
}

/** `detail`은 아직 못 읽었을 수 있다. 그때는 목록에 있는 지역·분야만으로 고른다. */
export function toOpenNotice(program: SupportProgram, detail: Pick<SupportProgram, "conditions"> | undefined): OpenNotice | undefined {
  const title = program.title.trim();
  const condition = (label: string) => detail?.conditions?.find((item) => item.label === label)?.value;
  const target = condition("지원 대상") ?? "";
  // 지원 대상이 비어 있으면 컨소시엄이나 신청 자격 조건에 누가 신청하는지 적혀 있다. 예비창업자·기업 여부에만 쓰고 분야·지역·기관 판단에는 쓰지 않는다.
  const applicant = target || (detail?.conditions?.find(({ label }) => /컨소시엄|자격/.test(label))?.value ?? "");
  const type = supportTypeOf(program);
  const isJoint = isJointResearch(type, target);
  if (!isJoint && isForInstitution(title, target)) return undefined;
  // 공고 없이 신청서 양식만 올려 둔 항목
  if (detail && program.source === "manual_template" && !program.deadline && (!applicant || /서식|양식/.test(target))) return undefined;

  const { check: yearsCheck, ...years } = parseYears(condition("업력"), applicant);
  // 연구개발기관은 이미 세워진 기관이나 기업이다.
  const eligibility = isJoint ? { ...years, pre: false, biz: true } : years;
  const { check: ageCheck, ...age } = parseAge(condition("창업자 연령"));
  const regionText = condition("지역");
  const { known, ...region } = parseRegion(program.region, [regionText ?? "", title, target]);
  // 지역 값이 비어 문구에서 시·도만 찾았다면, 긴 문구에는 다른 조건이 더 있을 수 있다.
  const isUnlisted = !program.region || program.region.trim() === "-";
  const isAnywhere = region.regions.length === 0;
  const regionCheck =
    regionText && !regionText.startsWith("국내") && (!known || (isUnlisted && regionText.length > 10))
      ? `지역(${regionText})`
      : isAnywhere && type === "공간·입주"
        ? "입주 위치"
        : undefined;
  const check = regionCheck ?? yearsCheck ?? ageCheck;
  const deadline = parseDeadlineKst(program.deadline, program.deadlineDateOnly);
  const fields = parseFields(program.businessFields, target);
  const agency = program.organizingAgency?.trim();
  const source = supportProgramSourceLabel(program.source);
  const amount = program.supportAmount?.trim();

  return {
    id: supportProgramId(program),
    title,
    ...(agency && { agency }),
    ...(source && { source }),
    ...(type && { type }),
    ...(isJoint && { isJointResearch: true }),
    ...(amount && amount !== "-" && { amount }),
    ...(applicant && { target: applicant }),
    ...(deadline && { closesAt: deadline.epochMs }),
    closing: deadline ? closingDate(program, deadline.epochMs) : (program.applicationPeriodLabel ?? "마감일 미정"),
    ...(deadline?.timeLabel && { closingTime: deadline.timeLabel }),
    ...region,
    ...(fields && { fields }),
    ...eligibility,
    ...age,
    ...(check && { check }),
  };
}
