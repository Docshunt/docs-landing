import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { agenciesOf, countAgencies } from "../src/data/startup-programs-2027/listing/agencies.ts";
import { districtsIn, isSameDistrict } from "../src/data/startup-programs-2027/listing/districts.ts";
import {
  alwaysOpen,
  buildListing,
  closingThisWeek,
  countByAgency,
  daysToSunday,
  majorPrograms,
  sortNotices,
  sortPrograms,
} from "../src/data/startup-programs-2027/listing/listing.ts";
import { cleanWord, findAgencies, textFinder } from "../src/data/startup-programs-2027/listing/search.ts";
import { REGIONS, type Conditions, type StartupProgram } from "../src/data/startup-programs-2027/match.ts";
import type { OpenNotice } from "../src/data/startup-programs-2027/open-notices.ts";
import { supportTypeOf } from "../src/server/support-type.ts";

const programs = JSON.parse(
  readFileSync(new URL("../src/data/startup-programs-2027/programs.json", import.meta.url), "utf8"),
) as StartupProgram[];
const none: Conditions = { region: "", district: "", stage: "", age: null, fields: [], restart: false, types: [] };
const now = new Date("2027-01-01T10:00:00+09:00");
const notice = (id: string, patch: Partial<OpenNotice> = {}): OpenNotice => ({
  id,
  title: `공고 ${id}`,
  closing: "예산 소진 시까지",
  regions: [],
  pre: true,
  biz: true,
  ...patch,
});
const closes = (date: string) => ({ closing: date, closesAt: Date.parse(`${date}T18:00:00+09:00`) });
const listing = (notices: OpenNotice[], patch: Partial<Parameters<typeof buildListing>[0]> = {}) =>
  buildListing({ notices, programs, conditions: none, now, ...patch });
const ids = (matches: ReadonlyArray<{ notice: OpenNotice }>) => matches.map((match) => match.notice.id);

test("시·군·구는 229곳이고 통합공고에 적힌 곳이 모두 들어 있다", () => {
  assert.equal(REGIONS.flatMap(districtsIn).length, 229);
  assert.deepEqual(districtsIn("세종"), []);
  for (const { region, district } of programs) {
    if (district)
      assert.ok(
        districtsIn(region).some((chosen) => isSameDistrict(region, district, chosen)),
        district,
      );
  }
});

test("인천의 옛 구 이름은 나뉜 구에서 모두 보인다", () => {
  assert.ok(isSameDistrict("인천", "서구", "검단구"));
  assert.ok(isSameDistrict("인천", "중구", "영종구"));
  assert.ok(!isSameDistrict("부산", "서구", "검단구"));
});

test("함께 낸 공고는 기관을 나누고 표기만 다른 이름은 합친다", () => {
  assert.deepEqual(agenciesOf("중소벤처기업부 장관, (재)서울경제진흥원"), ["중소벤처기업부", "서울경제진흥원"]);
  assert.deepEqual(agenciesOf("19개 테크노파크 공통"), []);
  assert.deepEqual(agenciesOf("국립대학법인 서울대학교, 국립대학법인 인천대학교"), ["서울대학교", "인천대학교"]);
  assert.deepEqual(agenciesOf("부산광역시장, 화성시장, 성남시 시장, 양평군수, 경기도지사"), [
    "부산광역시",
    "화성시",
    "성남시",
    "양평군",
    "경기도",
  ]);
  const count = countAgencies([]);
  assert.equal(countAgencies([{ agency: "창업진흥원장" }, { agency: undefined }]), count);
  assert.equal(countAgencies([{ agency: "처음보는진흥원" }]), count + 1);
});

test("이름과 기관으로 찾고, 치는 중인 글자와 줄임말도 알아본다", () => {
  const find = textFinder("예빛", () => ["예비창업패키지"]);
  assert.ok(find("예비창업패키지"));
  assert.ok(!find("초기창업패키지"));
  assert.equal(cleanWord("창업ㅈ "), "창업");
  const counts = new Map([
    ["중소벤처기업부", 3],
    ["중소벤처기업진흥공단", 9],
  ]);
  assert.deepEqual(
    findAgencies("중기부", counts, 3).map(({ name }) => name),
    ["중소벤처기업부"],
  );
});

test("대학·연구소도 신청하는 과제는 R&D나 기관을 골랐을 때만 따로 묶고 검색하면 섞는다", () => {
  const notices = [notice("a"), notice("b", { agency: "한국연구원", isJointResearch: true, type: "R&D" })];
  assert.deepEqual(ids(listing(notices).open), ["a"]);
  assert.deepEqual(ids(listing(notices).joint), []);
  assert.deepEqual(ids(listing(notices, { conditions: { ...none, types: ["R&D"] } }).joint), ["b"]);
  assert.deepEqual(ids(listing(notices, { agency: "한국연구원" }).joint), ["b"]);
  assert.deepEqual(ids(listing(notices, { search: "공고" }).open), ["a", "b"]);
});

test("기관 제안에 적는 수는 그 기관을 골랐을 때 보이는 수와 같다", () => {
  const soonAgency = programs.find(({ month }) => month === "2027-02")?.agency ?? "";
  const notices = [notice("a", { agency: soonAgency }), notice("b", { agency: "산림청", isJointResearch: true, type: "R&D" })];
  const counts = countByAgency({ notices, programs, conditions: none, now });
  assert.ok(counts.has("산림청"));
  for (const [agency, count] of counts) {
    const { open, joint, soon } = listing(notices, { agency });
    assert.equal(count, open.length + joint.length + soon.length, agency);
  }
});

test("달 말에는 이번 달 사업을 PDF처럼 뒤로 보내고 주요 지원사업에서 뺀다", () => {
  const late = new Date("2027-01-25T10:00:00+09:00");
  const all = listing([], { now: late });
  assert.ok(all.soon.some(({ program }) => program.month === "2027-01"));
  assert.notEqual(sortPrograms(all.soon, none, late)[0]?.program.month, "2027-01");
  assert.ok(majorPrograms(all, none, late).every((item) => !("match" in item) || item.match.program.month !== "2027-01"));
});

test("예정한 달이 지난 사업은 검색했을 때만 보인다", () => {
  const past = programs.find(({ month }) => month && month < "2027-01");
  assert.ok(past);
  const has = (search: string) => listing([], { search }).soon.some(({ program }) => program.id === past.id);
  assert.equal(has(""), false);
  assert.equal(has(past.name), true);
});

test("이번 주 마감은 일요일까지, 상시 모집은 마감일이 없는 공고다", () => {
  assert.equal(daysToSunday(now), 2);
  assert.equal(daysToSunday(new Date("2027-01-03T23:00:00+09:00")), 0);
  assert.equal(daysToSunday(new Date("2027-01-04T00:00:00+09:00")), 6);
  const { open } = listing([notice("sun", closes("2027-01-03")), notice("mon", closes("2027-01-04")), notice("always")]);
  assert.deepEqual(ids(closingThisWeek(open, now)), ["sun"]);
  assert.deepEqual(ids(alwaysOpen(open)), ["always"]);
});

test("지원금순은 기업당 최대 금액으로, 추천순은 고른 분야가 적힌 공고부터 둔다", () => {
  const { open } = listing([
    notice("small", { amount: "최대 500만원" }),
    notice("big", { amount: "총 10억원 · 최대 1억원" }),
    notice("food", { fields: ["food"] }),
  ]);
  assert.deepEqual(ids(sortNotices(open, "won", none, now)), ["big", "small", "food"]);
  assert.equal(ids(sortNotices(open, "best", { ...none, fields: ["food"] }, now))[0], "food");
});

test("오픈 예정 공고는 수시 모집을 맨 뒤에 두고, 주요 지원사업은 공고가 열리면 공고로 바뀐다", () => {
  const soon = sortPrograms(listing([]).soon, none, now);
  assert.equal(soon[0]?.program.month, "2027-01");
  assert.match(soon.at(-1)?.program.when ?? "", /수시|상시|연중/);
  const opened = notice("early", { title: "2027년 초기창업패키지 창업기업 모집", ...closes("2027-01-20") });
  const major = majorPrograms(listing([opened]), none, now);
  assert.equal(major.length, 6);
  assert.ok(major[0] && "notice" in major[0] && major[0].notice.id === "early");
  assert.equal(major.filter(({ name }) => name === "초기창업패키지").length, 1);
});

test("연구개발비로 과제를 하는 공고만 R&D다", () => {
  const typeOf = (title: string, content: string, type = "R&D") =>
    supportTypeOf({ title, supportTypes: [type], supportContent: [content] });
  assert.equal(typeOf("기술개발사업 신규과제 공고", "연구개발비 최대 5억원"), "R&D");
  assert.equal(typeOf("부품 시험·인증 지원", "시험 수수료 지원"), "시험·장비");
  assert.equal(typeOf("R&D 과제 기획 지원", "컨설팅"), "교육·멘토링");
  assert.equal(typeOf("기술 지원 기업 모집", "기술 지원"), "R&D", "분명하지 않으면 그대로 둔다");
  assert.equal(typeOf("시제품 제작 지원", "제작비", "사업화 자금"), "사업화 자금");
});
