import { cache } from "react";

import { APP_URL } from "../seo/metadata.ts";

const PAGE_SIZE = 50;
const REVALIDATE_SECONDS = 86_400;
const REQUEST_TIMEOUT_MS = 8000;

type JsonObject = Record<string, unknown>;

export type SupportProgram = {
  productFileId: string;
  fileSourceId?: string | null | undefined;
  source?: string | null | undefined;
  title: string;
  organizingAgency?: string | null | undefined;
  applicationPeriodLabel?: string | undefined;
  deadline?: string | null | undefined;
  deadlineDateOnly?: boolean | undefined;
  createdAt?: string | null | undefined;
  postingUrl?: string | null | undefined;
  supportType?: string | null | undefined;
  supportTypes: string[];
  supportAmount?: string | null | undefined;
  region?: string | null | undefined;
  businessFields: string[];
  supportContent: string[];
  /** 신청 자격 조건(지원 대상·지역·업력 등). 공고에 없는 조건은 뺀다. */
  conditions?: SupportProgramCondition[] | undefined;
  /** 공고 첨부 파일 이름. 내려받기 주소는 만료되는 서명 주소라 쓰지 않는다. */
  attachmentNames?: string[] | undefined;
  /** 신청서(사업계획서) 양식이 있어 바로 초안을 만들 수 있는지 여부. */
  hasApplicationForm?: boolean | undefined;
  announcementSummary?:
    | {
        oneLine?: string | null | undefined;
        markdown?: string | null | undefined;
      }
    | null
    | undefined;
};

export type SupportProgramCondition = { label: string; value: string };

export type SupportProgramListPage = {
  items: SupportProgram[];
  totalItems: number;
  page: number;
  pageSize: number;
};

export class SupportProgramNotFoundError extends Error {
  constructor() {
    super("지원사업 공고를 찾을 수 없습니다.");
    this.name = "SupportProgramNotFoundError";
  }
}

export class SupportProgramUpstreamError extends Error {
  constructor(message = "지원사업 공고 API를 사용할 수 없습니다.") {
    super(message);
    this.name = "SupportProgramUpstreamError";
  }
}

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function optionalString(value: unknown) {
  return typeof value === "string" ? value : value === null ? null : undefined;
}

function stringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function parseConditions(...groups: unknown[]): SupportProgramCondition[] {
  const seen = new Set<string>();
  const conditions: SupportProgramCondition[] = [];
  for (const group of groups) {
    if (!Array.isArray(group)) continue;
    for (const item of group) {
      if (!isObject(item) || item.state === "absent") continue;
      const label = typeof item.label === "string" ? item.label.trim() : "";
      const value = typeof item.value === "string" ? item.value.trim() : "";
      if (!label || !value || value === "-") continue;
      const key = `${label}\u0000${value}`;
      if (seen.has(key)) continue;
      seen.add(key);
      conditions.push({ label, value });
    }
  }
  return conditions;
}

function parseAttachmentNames(value: unknown) {
  if (!Array.isArray(value)) return [];
  const names = value.map((item) => (isObject(item) && typeof item.filename === "string" ? item.filename.trim() : "")).filter(Boolean);
  return [...new Set(names)];
}

function applicationPeriodLabel(item: JsonObject) {
  if (item.source !== "bizinfo") return undefined;
  if (item.applicationPeriodCondition === "until_budget_exhausted") return "예산 소진 시까지";
  if (item.applicationPeriodCondition === "until_recruitment_filled") return "모집 완료 시까지";
  return undefined;
}

function parseSupportProgram(value: unknown): SupportProgram {
  if (
    !isObject(value) ||
    typeof value.productFileId !== "string" ||
    !value.productFileId.trim() ||
    typeof value.title !== "string" ||
    !value.title.trim()
  ) {
    throw new SupportProgramUpstreamError("지원사업 공고 응답 형식이 올바르지 않습니다.");
  }

  const summary = isObject(value.announcementSummary)
    ? {
        oneLine: optionalString(value.announcementSummary.oneLine),
        markdown: optionalString(value.announcementSummary.markdown),
      }
    : value.announcementSummary === null
      ? null
      : undefined;

  return {
    productFileId: value.productFileId,
    fileSourceId: optionalString(value.fileSourceId),
    source: optionalString(value.source),
    title: value.title,
    organizingAgency: optionalString(value.organizingAgency),
    applicationPeriodLabel: applicationPeriodLabel(value),
    deadline: optionalString(value.deadline),
    deadlineDateOnly: typeof value.deadlineDateOnly === "boolean" ? value.deadlineDateOnly : undefined,
    createdAt: optionalString(value.createdAt),
    postingUrl: optionalString(value.postingUrl),
    supportType: optionalString(value.supportType),
    supportTypes: stringArray(value.supportTypes),
    supportAmount: optionalString(value.supportAmount),
    region: optionalString(value.region),
    businessFields: stringArray(value.businessFields),
    supportContent: stringArray(value.supportContent),
    conditions: parseConditions(value.eligibilityConditions, value.directCheckConditions),
    attachmentNames: parseAttachmentNames(value.attachments),
    hasApplicationForm: typeof value.hasApplicationForm === "boolean" ? value.hasApplicationForm : undefined,
    announcementSummary: summary,
  };
}

async function fetchApi(url: URL, notFoundOn404 = false, cache?: "no-store") {
  let response: Response;
  try {
    response = await fetch(url, {
      ...(cache ? { cache } : { next: { revalidate: REVALIDATE_SECONDS } }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new SupportProgramUpstreamError();
  }

  if (response.status === 404 && notFoundOn404) throw new SupportProgramNotFoundError();
  if (!response.ok) throw new SupportProgramUpstreamError(`지원사업 공고 API가 ${response.status}로 응답했습니다.`);

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new SupportProgramUpstreamError("지원사업 공고 API가 올바른 JSON을 반환하지 않았습니다.");
  }

  if (!isObject(body) || !isObject(body.data) || body.error) {
    throw new SupportProgramUpstreamError("지원사업 공고 API 응답 형식이 올바르지 않습니다.");
  }
  return body.data;
}

export function supportProgramId(program: Pick<SupportProgram, "fileSourceId" | "productFileId">) {
  return program.fileSourceId?.trim() || program.productFileId.trim();
}

export function supportProgramPath(sourceId: string) {
  return `/support-programs/${encodeURIComponent(sourceId)}`;
}

export function supportProgramDescription(program: SupportProgram) {
  const value =
    program.announcementSummary?.oneLine?.trim() ||
    program.supportContent.find((item) => item.trim())?.trim() ||
    program.organizingAgency?.trim() ||
    program.title.trim();
  return value.replace(/\s+/g, " ").slice(0, 160);
}

const SOURCE_LABELS = new Map([
  ["kstartup", "K-Startup"],
  ["bizinfo", "기업마당"],
]);

/** 공고 출처를 화면에 보일 이름으로 바꾼다. 직접 올린 공고(manual_template)는 숨기고, 모르는 값은 그대로 돌려준다. */
export function supportProgramSourceLabel(source: SupportProgram["source"]) {
  if (!source || source === "manual_template") return undefined;
  return SOURCE_LABELS.get(source) ?? source;
}

const DAY_MS = 86_400_000;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

type Deadline = Pick<SupportProgram, "deadline" | "deadlineDateOnly">;

function parseDeadline({ deadline, deadlineDateOnly }: Deadline) {
  const match = deadline?.trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
  if (!match) return undefined;
  const [, year, month, day, hour, minute] = match;
  const midnight = Date.UTC(Number(year), Number(month) - 1, Number(day));
  const hasTime = deadlineDateOnly === false && hour && !(hour === "23" && minute === "59");
  return {
    year: Number(year),
    date: `${Number(month)}월 ${Number(day)}일(${WEEKDAYS[new Date(midnight).getUTCDay()]})`,
    time: hasTime ? `${hour}:${minute}` : undefined,
    day: midnight / DAY_MS,
  };
}

/** "2026-12-03T18:00" → "2026년 12월 3일(목) 18:00". 읽을 수 없으면 원래 값을 돌려준다. */
export function formatSupportProgramDeadline(program: Deadline) {
  const parsed = parseDeadline(program);
  if (!parsed) return program.deadline?.trim() || undefined;
  return [`${parsed.year}년 ${parsed.date}`, parsed.time].filter(Boolean).join(" ");
}

/** 공고 상세에서 마감일을 나눠 보일 값. 올해가 아니면 날짜에 연도를 붙이고, 남은 날은 한국 날짜로 센다. */
export function supportProgramDeadline(program: Deadline, now: Date) {
  const parsed = parseDeadline(program);
  if (!parsed) return undefined;
  const today = new Date(now.getTime() + 9 * 3_600_000);
  const daysLeft = parsed.day - Math.floor(today.getTime() / DAY_MS);
  return {
    date: parsed.year === today.getUTCFullYear() ? parsed.date : `${parsed.year}년 ${parsed.date}`,
    time: parsed.time,
    dday: daysLeft > 0 ? `D-${daysLeft}` : "오늘 마감",
    isToday: daysLeft === 0,
    isSoon: daysLeft <= 7,
  };
}

export function safePostingUrl(value: string | null | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export async function fetchSupportProgramListPage(page = 0, cache?: "no-store"): Promise<SupportProgramListPage> {
  const url = new URL("/api/products/business-plans", APP_URL);
  url.searchParams.set("sort", "LATEST");
  url.searchParams.set("page", String(page));
  url.searchParams.set("size", String(PAGE_SIZE));
  const data = await fetchApi(url, false, cache);

  if (
    !Array.isArray(data.items) ||
    typeof data.totalItems !== "number" ||
    !Number.isInteger(data.totalItems) ||
    data.totalItems < 0 ||
    typeof data.page !== "number" ||
    !Number.isInteger(data.page) ||
    data.page !== page ||
    typeof data.pageSize !== "number" ||
    !Number.isInteger(data.pageSize) ||
    data.pageSize < 1
  ) {
    throw new SupportProgramUpstreamError("지원사업 공고 목록 응답 형식이 올바르지 않습니다.");
  }

  return {
    items: data.items.map(parseSupportProgram),
    totalItems: data.totalItems,
    page: data.page,
    pageSize: data.pageSize,
  };
}

export const fetchSupportProgramDetail = cache(async (sourceId: string): Promise<SupportProgram> => {
  const url = new URL(`/api/products/business-plans/${encodeURIComponent(sourceId)}`, APP_URL);
  const data = await fetchApi(url, true);
  return parseSupportProgram(data.item);
});

async function loadAllSupportPrograms() {
  // Cache the completed sitemap, not independently revalidating API pages.
  const firstPage = await fetchSupportProgramListPage(0, "no-store");
  const pageCount = Math.ceil(firstPage.totalItems / firstPage.pageSize);
  const programs: SupportProgram[] = [];

  function appendPage(result: SupportProgramListPage) {
    const expectedItems = Math.min(firstPage.pageSize, firstPage.totalItems - result.page * firstPage.pageSize);
    if (result.totalItems !== firstPage.totalItems || result.pageSize !== firstPage.pageSize || result.items.length !== expectedItems) {
      throw new SupportProgramUpstreamError("지원사업 공고 전체 목록을 확인할 수 없습니다.");
    }
    programs.push(...result.items);
  }

  appendPage(firstPage);
  for (let startPage = 1; startPage < pageCount; startPage += 2) {
    // Drain both requests before rejecting so a retry cannot overlap a failed batch.
    const results = await Promise.allSettled(
      Array.from({ length: Math.min(2, pageCount - startPage) }, (_, index) => fetchSupportProgramListPage(startPage + index, "no-store")),
    );
    for (const result of results) {
      if (result.status === "rejected") throw result.reason;
      appendPage(result.value);
    }
  }

  const uniquePrograms = [...new Map(programs.map((program) => [supportProgramId(program), program])).values()];
  if (uniquePrograms.length !== firstPage.totalItems) {
    throw new SupportProgramUpstreamError("지원사업 공고 전체 목록을 확인할 수 없습니다.");
  }
  return uniquePrograms;
}

let pendingPrograms: Promise<SupportProgram[]> | undefined;

export function fetchAllSupportPrograms(): Promise<SupportProgram[]> {
  // Share one generation across simultaneous sitemap requests in this process.
  pendingPrograms ??= loadAllSupportPrograms().finally(() => {
    pendingPrograms = undefined;
  });
  return pendingPrograms;
}
