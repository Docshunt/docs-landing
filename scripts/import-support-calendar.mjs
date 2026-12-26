#!/usr/bin/env node
// 2027 지원사업 캘린더 자료를 화면이 쓰는 모양으로 옮긴다.
// 사용: node scripts/import-support-calendar.mjs <programs.json과 status.json이 있는 폴더>
// - programs.json: 통합공고 중앙부처 표. 창업기업 모집공고가 없는 사업(notRecruitingStartups)은 뺀다.
// - status.json(없어도 됨): 확인한 공고. {"<사업 id>": {"status": "모집 중", "url": "...", "opensAt": "...", "closesAt": "..."}} 또는 같은 칸의 배열
//   공고 주소도 접수 날짜도 없는 "공고 예정" 줄은 옮길 것이 없어 뺀다. note는 옮기지 않고, "예산 소진 시까지"인지 볼 때만 읽는다.
import fs from "node:fs";
import path from "node:path";

import prettier from "prettier";

const folder = process.argv[2];
if (!folder) {
  console.error("사용: node scripts/import-support-calendar.mjs <자료 폴더>");
  process.exit(1);
}

const read = (name) => JSON.parse(fs.readFileSync(path.join(folder, name), "utf8"));
const write = async (name, data) => {
  const target = new URL(`../src/data/support-calendar/${name}`, import.meta.url);
  fs.writeFileSync(target, await prettier.format(JSON.stringify(data), { parser: "json", printWidth: 140 }));
};

const programs = read("programs.json")
  .filter((row) => row.notRecruitingStartups !== true)
  .map((row) => ({
    id: row.id,
    name: row.name,
    noticeName: row.noticeName ?? null,
    ministry: row.ministry,
    category: row.category,
    plannedMonthText: row.plannedMonthText ?? null,
    plannedMonths: row.plannedMonths ?? [],
    targetText: row.targetText ?? null,
    stages: row.stages ?? [],
    unsure: (row.unsure ?? []).filter((key) => ["stages", "ageLimit", "regionLimit"].includes(key)),
    ageLimit: row.ageLimit ?? null,
    regionLimit: row.regionLimit ?? null,
    applicant: row.applicant,
    announcedBudget: row.announcedBudget?.value ?? null,
    isLoan: row.isLoan === true,
    hasGuarantee: row.isLoan === true && /보증/.test(row.supportText ?? ""),
    page: row.page,
  }));
const ids = new Set(programs.map(({ id }) => id));
if (ids.size !== programs.length) throw new Error("id가 겹치는 줄이 있습니다.");
await write("programs.json", programs);
console.log(`사업 ${programs.length}개를 옮겼습니다.`);

if (fs.existsSync(path.join(folder, "status.json"))) {
  const STATUS = { "공고 예정": "planned", planned: "planned", "모집 중": "open", open: "open", 마감: "closed", closed: "closed" };
  const source = read("status.json");
  const rows = Array.isArray(source) ? source : Object.entries(source).map(([id, row]) => ({ id, ...row }));
  // 날짜만 적힌 값은 한국 시각으로 그날의 처음(접수)이나 끝(마감)으로 본다.
  const withTime = (at, time) => (/^\d{4}-\d{2}-\d{2}$/.test(at) ? `${at}T${time}+09:00` : at);
  const notices = {};
  for (const { id, status, url, opensAt, closesAt, closesText, note = "" } of rows) {
    if (!STATUS[status]) throw new Error(`${id}: 모르는 상태 ${status}`);
    if (!ids.has(id)) {
      console.warn(`화면에 없는 사업이라 건너뜁니다: ${id}`);
      continue;
    }
    if (STATUS[status] === "open" && !url) throw new Error(`${id}: 모집 중이면 공고 주소(url)가 있어야 합니다.`);
    if (STATUS[status] === "planned" && !url && !opensAt) continue;
    const untilSpent = !closesAt && /예산이 다 쓰일 때까지|예산 ?소진 ?시까지/.test(note) ? "예산 소진 시까지" : null;
    notices[id] = {
      status: STATUS[status],
      ...(url && { url }),
      ...(opensAt && { opensAt: withTime(opensAt, "00:00:00") }),
      ...(closesAt && { closesAt: withTime(closesAt, "23:59:59") }),
      ...((closesText || untilSpent) && { closesText: closesText || untilSpent }),
    };
  }
  await write("status.json", notices);
  console.log(`공고 상태 ${Object.keys(notices).length}개를 옮겼습니다.`);
}
