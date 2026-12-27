import { readFileSync } from "node:fs";
import { join } from "node:path";
import PDFDocument from "pdfkit";

import { matchPrograms, type Conditions, type StartupProgram } from "../data/startup-programs-2027/match.ts";
import { matchNotices, withoutOpened, type MatchedNotice, type OpenNotice } from "../data/startup-programs-2027/open-notices.ts";
import {
  budgetLabel,
  buildReport,
  conditionLabel,
  NOTICE_URL,
  officeLabel,
  PICK_NOTE,
  reportQuery,
  whenLabel,
  type ProgramDetails,
} from "../data/startup-programs-2027/report.ts";
import { APP_URL, SITE_URL } from "../seo/metadata.ts";

const MARGIN = 44;
const TOP = 62;
const BOTTOM = 56;
const BAND_HEIGHT = 122;
const COLOR = {
  text: "#191f28",
  body: "#333d4b",
  hint: "#6b7684",
  line: "#e5e8eb",
  surface: "#f2f4f6",
  accent: "#1b64da",
  brand: "#1e6df6",
  tint: "#e8f1ff",
  check: "#b45309",
};
const fontPath = (weight: string) => join(process.cwd(), "src/server/fonts", `pyeojin-gothic-${weight}.ttf`);

const LOGO_WIDTH = 128;
let logoPath: string | undefined;

function drawLogo(doc: Doc, x: number, y: number, width: number, color: string) {
  logoPath ??= / d="([^"]+)"/.exec(readFileSync(join(process.cwd(), "public/docshunt-assets/docshunt-logo.svg"), "utf8"))?.[1] ?? "";
  doc
    .save()
    .translate(x, y)
    .scale(width / LOGO_WIDTH)
    .path(logoPath)
    .fill(color)
    .restore();
}

/** 문서의 모든 링크는 독스헌트로 간다. 어느 자리에서 눌렀는지 utm_content로 나눈다. */
function reportLinks(conditions: Conditions) {
  const tag = (address: string, content: string, hash = "") => {
    const url = new URL(address);
    url.searchParams.set("utm_source", "notice_2027_pdf");
    url.searchParams.set("utm_medium", "owned");
    url.searchParams.set("utm_campaign", "notice_2027");
    url.searchParams.set("utm_content", content);
    url.hash = hash;
    return url.toString();
  };
  const report = `${SITE_URL}/match?${reportQuery(conditions)}`;
  return {
    home: tag(SITE_URL, "logo"),
    report: tag(report, "report"),
    notice: ({ id }: OpenNotice) => tag(`${SITE_URL}/support-programs/${encodeURIComponent(id)}`, "notice"),
    program: ({ id }: StartupProgram) => tag(report, "program", `program-${id}`),
    draft: tag(`${APP_URL}/start?mode=basic`, "draft"),
  };
}

type Doc = InstanceType<typeof PDFDocument>;
type Column = { title: string; width: number; bold?: boolean; color?: string };
type Row = { cells: readonly string[]; link?: string };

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

function heading(doc: Doc, title: string) {
  if (!fits(doc, 110)) doc.addPage();
  else doc.y += 26;
  write(doc, title, 15, { bold: true, color: COLOR.text });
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
function table(doc: Doc, columns: readonly Column[], rows: readonly Row[]) {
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
  for (const { cells: row, link } of rows) {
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
      if (link && column.bold) doc.link(x, y, column.width, height + 12, link);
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

function button(doc: Doc, label: string, link: string, x: number, y: number, width: number, colors: { fill: string; text: string }) {
  doc.roundedRect(x, y, width, 30, 8).fill(colors.fill);
  doc
    .font("bold")
    .fontSize(10)
    .fillColor(colors.text)
    .text(label, x, y + 9.5, { width, align: "center", lineBreak: false });
  doc.link(x, y, width, 30, link);
}

function draftPanel(doc: Doc, link: string) {
  if (!fits(doc, 70)) doc.addPage();
  else doc.y += 10;
  const top = doc.y;
  const width = doc.page.width - MARGIN * 2;
  doc.roundedRect(MARGIN, top, width, 58, 10).fill(COLOR.tint);
  doc
    .font("bold")
    .fontSize(11.5)
    .fillColor(COLOR.text)
    .text("공고가 나오기 전에 사업계획서 초안부터 만들어 두세요", MARGIN + 16, top + 14, { lineBreak: false });
  doc
    .font("regular")
    .fontSize(9)
    .fillColor(COLOR.hint)
    .text("독스헌트가 질문 몇 개로 사업계획서 초안을 써 드려요.", MARGIN + 16, top + 32, { lineBreak: false });
  button(doc, "초안 만들기", link, MARGIN + width - 116, top + 14, 100, { fill: COLOR.brand, text: "#ffffff" });
  doc.y = top + 58;
}

function heading1(doc: Doc, title: string, note: string) {
  if (!fits(doc, 260)) doc.addPage();
  else doc.y += 26;
  write(doc, title, 18, { bold: true, color: COLOR.text });
  write(doc, note, 9.5, { color: COLOR.hint });
}

/** 지원 대상이 한 문단을 넘는 공고가 있어 앞부분만 싣는다. 전체는 링크에 있다. */
const shorten = (text: string) => (text.length > 90 ? `${text.slice(0, 89).trimEnd()}…` : text);

function noticeTable(doc: Doc, matches: readonly MatchedNotice[], linkOf: (notice: OpenNotice) => string) {
  table(
    doc,
    [
      { title: "마감", width: 84 },
      { title: "사업", width: 152, bold: true, color: COLOR.accent },
      { title: "지원대상", width: 126 },
      { title: "지원금", width: 62 },
      { title: "기관", width: 83 },
    ],
    matches.map(({ notice, reason }) => ({
      cells: [
        [notice.closing, notice.closingTime].filter(Boolean).join("\n"),
        notice.title,
        [shorten(notice.target ?? ""), reason && `세부조건: ${reason}`].filter(Boolean).join("\n"),
        notice.amount ?? "",
        [notice.agency, notice.source].filter(Boolean).join(" · "),
      ],
      link: linkOf(notice),
    })),
  );
}

/** `notices`는 모집 중인 공고. 불러오지 못했으면 null */
export async function renderNoticeReport(
  notices: readonly OpenNotice[] | null,
  programs: readonly StartupProgram[],
  details: ProgramDetails,
  conditions: Conditions,
  now: Date,
): Promise<Buffer> {
  const opened = matchNotices(notices ?? [], conditions, now);
  const upcoming = withoutOpened(programs, opened);
  const upcomingCount = matchPrograms(upcoming, conditions).length;
  const report = buildReport(upcoming, conditions, now);
  const today = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric" }).format(now);
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: TOP, left: MARGIN, right: MARGIN, bottom: 0 },
    bufferPages: true,
    font: fontPath("regular"),
    info: { Title: "내게 맞는 지원사업", Author: "독스헌트" },
  });
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  doc.registerFont("regular", fontPath("regular")).registerFont("bold", fontPath("bold"));

  const links = reportLinks(conditions);
  const pageWidth = doc.page.width;

  doc.rect(0, 0, pageWidth, BAND_HEIGHT).fill(COLOR.brand);
  drawLogo(doc, MARGIN, 28, 104, "#ffffff");
  doc.link(MARGIN, 22, 112, 28, links.home);
  button(doc, "독스헌트에서 보기", links.report, pageWidth - MARGIN - 118, 21, 118, { fill: "#ffffff", text: COLOR.accent });
  doc.y = 68;
  write(doc, `내게 맞는 지원사업 ${opened.length + upcomingCount}개`, 22, { bold: true, color: "#ffffff" });
  doc.y += 1;
  write(doc, `${conditionLabel(conditions)}   |   ${today} 기준`, 10, {
    color: "#dbe8ff",
  });
  doc.y = BAND_HEIGHT;

  heading1(
    doc,
    `지금 신청할 수 있는 사업${notices ? ` ${opened.length}개` : ""}`,
    !notices
      ? "모집 중인 공고를 불러오지 못했어요. 독스헌트에서 확인해 주세요."
      : opened.length > 0
        ? "마감이 빠른 순서예요. 사업 이름을 누르면 공고가 열려요."
        : "지금은 조건에 맞는 공고가 없어요.",
  );
  if (opened.length > 0) {
    doc.y += 8;
    noticeTable(doc, opened, links.notice);
  }

  heading1(
    doc,
    `곧 나올 사업 ${upcomingCount}개`,
    upcomingCount > 0 ? "2027년 창업지원사업 통합공고에서 골랐어요." : "2027년 창업지원사업 통합공고에는 조건에 맞는 사업이 없어요.",
  );

  if (report.calendar.length > 0) {
    heading(doc, "공고 일정");
    table(
      doc,
      [
        { title: "시기", width: 92, bold: true, color: COLOR.text },
        { title: "사업", width: 415 },
      ],
      report.calendar.map(({ title, items }) => ({
        cells: [title.replace(" 공고 예정", ""), items.map(({ program }) => program.name.replaceAll(" ", " ")).join(", ")],
      })),
    );
  }

  if (report.picks.length > 0) {
    heading(doc, "추천 사업");
    doc.y -= 6;
    write(doc, PICK_NOTE, 9.5, { color: COLOR.hint });
    doc.y += 6;
    for (const { program } of report.picks) {
      const detail = details[program.id];
      const budget = budgetLabel(program);
      const items = [
        ["개요", detail?.overview],
        ["지원내용", detail?.support],
        ["지원대상", program.target],
        ["공고 시기", budget ? `${whenLabel(program)}   |   전체 예산 ${budget}` : whenLabel(program)],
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
        .text(program.name, MARGIN + 16, top + 14, { width: doc.page.width - MARGIN * 2 - 130, height: 18, ellipsis: true });
      doc
        .font("regular")
        .fontSize(9)
        .fillColor(COLOR.accent)
        .text(`${program.region} · ${program.type}`, MARGIN + 16, top + 32, { lineBreak: false });
      doc
        .font("bold")
        .fontSize(9)
        .fillColor(COLOR.accent)
        .text("독스헌트에서 보기 >", pageWidth - MARGIN - 116, top + 17, { width: 100, align: "right", lineBreak: false });
      doc.link(MARGIN, top, pageWidth - MARGIN * 2, 48, links.program(program));
      doc.y = top + 50;
      for (const [label, value] of items) definition(doc, label, value);
      doc.y = top + height + 10;
    }
  }
  if (upcomingCount > 0) draftPanel(doc, links.draft);

  const rest = report.rest.flatMap(({ items }) => items);
  if (rest.length > 0) {
    heading(doc, `${report.picks.length > 0 ? "그 밖에 맞는 사업" : "맞는 사업"} ${rest.length}개`);
    table(
      doc,
      [
        { title: "시기", width: 62 },
        { title: "사업", width: 112, bold: true, color: COLOR.accent },
        { title: "지원내용", width: 138 },
        { title: "지원대상", width: 105 },
        { title: "담당", width: 90 },
      ],
      rest.map(({ program }) => {
        const detail = details[program.id];
        return {
          cells: [whenLabel(program), program.name, detail?.support ?? "", program.target, officeLabel(program, detail)],
          link: links.program(program),
        };
      }),
    );
  }

  if (report.checks.length > 0) {
    heading(doc, `세부조건이 있는 사업 ${report.checks.length}개`);
    table(
      doc,
      [
        { title: "시기", width: 62 },
        { title: "사업", width: 175, bold: true, color: COLOR.accent },
        { title: "세부조건", width: 160, color: COLOR.check },
        { title: "담당", width: 110 },
      ],
      report.checks.map(({ program, reason }) => ({
        cells: [whenLabel(program), program.name, reason ?? "", program.agency],
        link: links.program(program),
      })),
    );
  }

  if (rest.length + report.checks.length > 0) {
    doc.y += 10;
    draftPanel(doc, links.draft);
  }

  const { start, count } = doc.bufferedPageRange();
  for (let index = start; index < start + count; index += 1) {
    doc.switchToPage(index);
    const y = doc.page.height - 34;
    doc
      .font("regular")
      .fontSize(8)
      .fillColor(COLOR.hint)
      .text(`출처: K-Startup·기업마당·각 기관 공고, 2027 창업지원사업 통합공고. ${today} 기준이며 바뀔 수 있어요.`, MARGIN, y, {
        lineBreak: false,
      })
      .text(`독스헌트 docshunt.ai   ${index - start + 1} / ${count}`, doc.page.width - MARGIN - 170, y, {
        width: 170,
        align: "right",
        lineBreak: false,
      });
    doc.link(MARGIN, y - 2, 300, 14, NOTICE_URL);
    doc.link(pageWidth - MARGIN - 170, y - 2, 170, 14, links.home);
    if (index === start) continue;
    drawLogo(doc, MARGIN, 26, 74, COLOR.brand);
    doc.link(MARGIN, 20, 80, 24, links.home);
    doc
      .fontSize(8.5)
      .fillColor(COLOR.hint)
      .text("내게 맞는 지원사업", pageWidth - MARGIN - 200, 28, { width: 200, align: "right", lineBreak: false });
  }
  doc.end();
  return done;
}
