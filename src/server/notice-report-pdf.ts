import { join } from "node:path";
import PDFDocument from "pdfkit";

import type { Conditions, StartupProgram } from "../data/startup-programs-2027/match.ts";
import {
  budgetLabel,
  buildReport,
  conditionLabel,
  NOTICE_PAGES,
  NOTICE_URL,
  officeLabel,
  whenLabel,
  type ProgramDetails,
} from "../data/startup-programs-2027/report.ts";

const MARGIN = 44;
const BOTTOM = 56;
const COLOR = {
  text: "#191f28",
  body: "#333d4b",
  hint: "#6b7684",
  line: "#e5e8eb",
  surface: "#f2f4f6",
  accent: "#1b64da",
  check: "#b45309",
};
const fontPath = (weight: string) => join(process.cwd(), "src/server/fonts", `pyeojin-gothic-${weight}.ttf`);

type Doc = InstanceType<typeof PDFDocument>;
type Column = { title: string; width: number; bold?: boolean; color?: string };

function fits(doc: Doc, height: number) {
  return doc.y + height <= doc.page.height - BOTTOM;
}

function write(doc: Doc, text: string, size: number, options: { bold?: boolean; color?: string; gap?: number } = {}) {
  doc
    .font(options.bold ? "bold" : "regular")
    .fontSize(size)
    .fillColor(options.color ?? COLOR.body)
    .text(text, MARGIN, doc.y, { width: doc.page.width - MARGIN * 2, lineGap: options.gap ?? 3 });
}

function heading(doc: Doc, title: string, note = "") {
  if (!fits(doc, 110)) doc.addPage();
  else doc.y += 26;
  write(doc, title, 15, { bold: true, color: COLOR.text });
  if (note) write(doc, note, 9.5, { color: COLOR.hint });
  doc.y += 8;
}

function rule(doc: Doc, y: number, color = COLOR.line) {
  doc
    .moveTo(MARGIN, y)
    .lineTo(doc.page.width - MARGIN, y)
    .lineWidth(0.7)
    .strokeColor(color)
    .stroke();
}

/** 줄이 쪽을 넘으면 새 쪽에 제목 줄을 다시 그린다. */
function table(doc: Doc, columns: readonly Column[], rows: ReadonlyArray<readonly string[]>) {
  const pad = 6;
  const drawHeader = () => {
    const y = doc.y;
    doc.rect(MARGIN, y, doc.page.width - MARGIN * 2, 21).fill(COLOR.surface);
    let x = MARGIN;
    for (const { title, width } of columns) {
      doc
        .font("bold")
        .fontSize(8.5)
        .fillColor(COLOR.hint)
        .text(title, x + pad, y + 6, { width: width - pad * 2, lineBreak: false });
      x += width;
    }
    doc.y = y + 21;
  };
  const setCell = ({ bold, color }: Column) =>
    doc
      .font(bold ? "bold" : "regular")
      .fontSize(9)
      .fillColor(color ?? COLOR.body);

  drawHeader();
  for (const row of rows) {
    const height = Math.max(
      ...columns.map((column, index) => setCell(column).heightOfString(row[index] || " ", { width: column.width - pad * 2, lineGap: 2 })),
    );
    if (!fits(doc, height + 13)) {
      doc.addPage();
      drawHeader();
    }
    const y = doc.y;
    let x = MARGIN;
    columns.forEach((column, index) => {
      setCell(column).text(row[index] ?? "", x + pad, y + 6, { width: column.width - pad * 2, lineGap: 2 });
      x += column.width;
    });
    doc.y = y + height + 12;
    rule(doc, doc.y);
  }
}

function definition(doc: Doc, label: string, value: string) {
  const labelWidth = 58;
  const width = doc.page.width - MARGIN * 2 - 32 - labelWidth;
  const y = doc.y;
  doc
    .font("regular")
    .fontSize(9.5)
    .fillColor(COLOR.hint)
    .text(label, MARGIN + 16, y, { width: labelWidth, lineBreak: false });
  doc.fillColor(COLOR.body).text(value, MARGIN + 16 + labelWidth, y, { width, lineGap: 2 });
  doc.y += 3;
}

function definitionsHeight(doc: Doc, items: ReadonlyArray<readonly [string, string]>) {
  const width = doc.page.width - MARGIN * 2 - 32 - 58;
  doc.font("regular").fontSize(9.5);
  return items.reduce((sum, [, value]) => sum + doc.heightOfString(value, { width, lineGap: 2 }) + 3, 0);
}

export async function renderNoticeReport(
  programs: readonly StartupProgram[],
  details: ProgramDetails,
  conditions: Conditions,
  now: Date,
): Promise<Buffer> {
  const report = buildReport(programs, conditions, now);
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: MARGIN, left: MARGIN, right: MARGIN, bottom: 0 },
    bufferPages: true,
    font: fontPath("regular"),
    info: { Title: "내게 맞는 2027 창업지원사업", Author: "독스헌트" },
  });
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  doc.registerFont("regular", fontPath("regular")).registerFont("bold", fontPath("bold"));

  write(doc, "2027년 창업지원사업 통합공고", 10.5, { bold: true, color: COLOR.accent });
  doc.y += 4;
  write(doc, `내게 맞는 사업 ${report.fitCount}개`, 25, { bold: true, color: COLOR.text });
  doc.y += 2;
  write(doc, conditionLabel(conditions), 11.5);
  write(doc, `통합공고 ${NOTICE_PAGES}쪽, 사업 ${programs.length}개에서 골랐어요.`, 9.5, { color: COLOR.hint });

  if (report.calendar.length > 0) {
    heading(doc, "공고 일정");
    table(
      doc,
      [
        { title: "시기", width: 92, bold: true, color: COLOR.text },
        { title: "사업", width: 415 },
      ],
      report.calendar.map(({ title, items }) => [
        title.replace(" 공고 예정", ""),
        items.map(({ program }) => program.name.replaceAll(" ", " ")).join(", "),
      ]),
    );
  }

  if (report.picks.length > 0) {
    heading(doc, "먼저 볼 사업");
    for (const { program } of report.picks) {
      const detail = details[program.id];
      const budget = budgetLabel(program);
      const items = [
        ["개요", detail?.overview],
        ["지원내용", detail?.support],
        ["지원대상", program.target],
        ["공고 시기", whenLabel(program)],
        ["전체 예산", budget],
        ["담당", officeLabel(program, detail)],
      ].filter((item): item is [string, string] => Boolean(item[1]));
      const height = definitionsHeight(doc, items) + 58;
      if (!fits(doc, height)) doc.addPage();
      const top = doc.y;
      doc.roundedRect(MARGIN, top, doc.page.width - MARGIN * 2, height, 10).fill("#f9fafb");
      doc
        .font("bold")
        .fontSize(13)
        .fillColor(COLOR.text)
        .text(program.name, MARGIN + 16, top + 14, { width: doc.page.width - MARGIN * 2 - 32, height: 18, ellipsis: true });
      doc
        .font("regular")
        .fontSize(9)
        .fillColor(COLOR.accent)
        .text(`${program.region} · ${program.type}`, MARGIN + 16, top + 32, { lineBreak: false });
      doc.y = top + 50;
      for (const [label, value] of items) definition(doc, label, value);
      doc.y = top + height + 10;
    }
  }

  const rest = report.rest.flatMap(({ items }) => items);
  if (rest.length > 0) {
    heading(doc, `${report.picks.length > 0 ? "그 밖에 맞는 사업" : "맞는 사업"} ${rest.length}개`);
    table(
      doc,
      [
        { title: "시기", width: 62 },
        { title: "사업", width: 112, bold: true, color: COLOR.text },
        { title: "지원내용", width: 138 },
        { title: "지원대상", width: 105 },
        { title: "담당", width: 90 },
      ],
      rest.map(({ program }) => {
        const detail = details[program.id];
        return [whenLabel(program), program.name, detail?.support ?? "", program.target, officeLabel(program, detail)];
      }),
    );
  }

  if (report.checks.length > 0) {
    heading(doc, `조건을 확인할 사업 ${report.checks.length}개`, "확인할 조건까지 맞으면 지원할 수 있어요.");
    table(
      doc,
      [
        { title: "시기", width: 62 },
        { title: "사업", width: 175, bold: true, color: COLOR.text },
        { title: "확인할 조건", width: 160, color: COLOR.check },
        { title: "담당", width: 110 },
      ],
      report.checks.map(({ program, reason }) => [whenLabel(program), program.name, reason ?? "", program.agency]),
    );
  }

  const { start, count } = doc.bufferedPageRange();
  for (let index = start; index < start + count; index += 1) {
    doc.switchToPage(index);
    const y = doc.page.height - 34;
    doc
      .font("regular")
      .fontSize(8)
      .fillColor(COLOR.hint)
      .text("출처: 중소벤처기업부 공고 제2026-693호 (2026.12.24). 일정과 자격은 바뀔 수 있어요.", MARGIN, y, { lineBreak: false })
      .text(`독스헌트 docshunt.ai   ${index - start + 1} / ${count}`, doc.page.width - MARGIN - 170, y, {
        width: 170,
        align: "right",
        lineBreak: false,
      });
    doc.link(MARGIN, y - 2, 300, 14, NOTICE_URL);
  }
  doc.end();
  return done;
}
