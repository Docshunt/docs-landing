import { readFileSync } from "node:fs";
import { join } from "node:path";
import PDFDocument from "pdfkit";

import { buildListing } from "../data/startup-programs-2027/listing/listing.ts";
import type { Conditions, StartupProgram } from "../data/startup-programs-2027/match.ts";
import type { MatchedNotice, OpenNotice } from "../data/startup-programs-2027/open-notices.ts";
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
const TOP = 44;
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
  reason: "#b45309",
};

const fonts = new Map<string, Buffer>();

/**
 * 글꼴을 한 번만 읽어 둔다. 글자 모양을 바꾸는 표(GSUB·GPOS)는 한글 문서에 필요 없는데 글을 놓을 때마다 풀어서
 * PDF 하나에 1초 넘게 걸리고 그동안 다른 화면도 멈춘다. 표 이름을 바꿔 두면 읽지 않는다.
 */
function fontFile(weight: "regular" | "bold") {
  const loaded = fonts.get(weight);
  if (loaded) return loaded;
  const file = readFileSync(join(process.cwd(), "src/server/fonts", `pyeojin-gothic-${weight}.ttf`));
  const tableCount = file.readUInt16BE(4);
  for (let index = 0; index < tableCount; index += 1) {
    const at = 12 + index * 16;
    if (["GSUB", "GPOS"].includes(file.toString("latin1", at, at + 4))) file.write("x", at, "latin1");
  }
  fonts.set(weight, file);
  return file;
}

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
    intro: tag(`${APP_URL}/start?mode=basic`, "intro"),
  };
}

type Doc = InstanceType<typeof PDFDocument>;
type Column = { title: string; width: number; bold?: boolean; color?: string };
type Row = { cells: readonly string[] };
type Entry = {
  when: string;
  title: string;
  link: string;
  description?: string | undefined;
  reason?: string | undefined;
  source?: string | undefined;
  meta: string;
  amount?: string | undefined;
};

const SOURCE_LOGOS: Record<string, { file: string; width: number; height: number; top: number }> = {
  "K-Startup": { file: "k-startup-logo.png", width: 38, height: 8.5, top: 0.5 },
  기업마당: { file: "bizinfo-logo.png", width: 30, height: 11, top: -1 },
};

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
  for (const { cells: row } of rows) {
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

/** 웹 목록과 같은 모양. 긴 글이 좁은 칸에서 잘게 꺾이지 않게 한 사업이 줄 전체를 쓴다. */
function entries(doc: Doc, items: readonly Entry[]) {
  const whenWidth = 78;
  const amountWidth = items.some(({ amount }) => amount) ? 92 : 0;
  const left = MARGIN + whenWidth;
  const width = doc.page.width - MARGIN - left - amountWidth;
  rule(doc, doc.y);
  for (const { when, title, link, description, reason, source, meta, amount } of items) {
    const logo = source ? SOURCE_LOGOS[source] : undefined;
    const indent = logo ? logo.width + 6 : 0;
    const lines = [
      { text: title, font: "bold", size: 10.5, color: COLOR.accent, indent: 0 },
      { text: description, font: "regular", size: 9, color: COLOR.body, indent: 0 },
      { text: reason && `세부조건: ${reason}`, font: "regular", size: 9, color: COLOR.reason, indent: 0 },
      { text: !logo && source ? `${source} · ${meta}` : meta, font: "regular", size: 8.5, color: COLOR.hint, indent },
    ].flatMap(({ text, ...line }) => {
      if (!text) return [];
      const options = { width: width - line.indent, lineGap: 1.5 };
      return [{ ...line, text, options, height: doc.font(line.font).fontSize(line.size).heightOfString(text, options) + 2 }];
    });
    const whenHeight = doc
      .font("regular")
      .fontSize(9)
      .heightOfString(when, { width: whenWidth - 10, lineGap: 2 });
    const height = Math.max(
      whenHeight,
      lines.reduce((sum, line) => sum + line.height, 0),
    );
    if (!fits(doc, height + 15)) doc.addPage();
    const top = doc.y;
    let y = top + 7;
    doc
      .fontSize(9)
      .fillColor(COLOR.body)
      .font("regular")
      .text(when, MARGIN, y + 1, { width: whenWidth - 10, lineGap: 2 });
    if (amount) {
      doc
        .font("bold")
        .fontSize(9.5)
        .fillColor(COLOR.text)
        .text(amount, left + width + 8, y + 0.5, { width: amountWidth - 8, align: "right", lineGap: 2 });
    }
    lines.forEach((line, index) => {
      if (logo && index === lines.length - 1) {
        doc.image(join(process.cwd(), "public/docshunt-assets", logo.file), left, y + logo.top, { width: logo.width, height: logo.height });
      }
      doc
        .font(line.font)
        .fontSize(line.size)
        .fillColor(line.color)
        .text(line.text, left + line.indent, y, line.options);
      if (index === 0) doc.link(left, y, width, line.height, link);
      y += line.height;
    });
    doc.y = top + height + 15;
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

function panel(doc: Doc, title: string, note: string, action: { label: string; link: string; width: number }) {
  if (!fits(doc, 70)) doc.addPage();
  else doc.y += 10;
  const top = doc.y;
  const width = doc.page.width - MARGIN * 2;
  doc.roundedRect(MARGIN, top, width, 58, 10).fill(COLOR.tint);
  doc
    .font("bold")
    .fontSize(11.5)
    .fillColor(COLOR.text)
    .text(title, MARGIN + 16, top + 14, { lineBreak: false });
  doc
    .font("regular")
    .fontSize(9)
    .fillColor(COLOR.hint)
    .text(note, MARGIN + 16, top + 32, { lineBreak: false });
  button(doc, action.label, action.link, MARGIN + width - action.width - 16, top + 14, action.width, {
    fill: COLOR.brand,
    text: "#ffffff",
  });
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

/** 글꼴에 없어 네모로 나오는 글자. 공고 제목에 가끔 섞여 있다. */
const HANJA: Record<string, string> = {
  "\u65b0": "신",
  "\u7f8e": "미",
  "\u97d3": "한",
  "\u4e2d": "중",
  "\u65e5": "일",
  "\u524d": "전",
  "\u73fe": "현",
  "\u7121": "무",
};
const drawable = (text: string) => text.replace(/[\u2219\uff65\u302e]/g, "·").replace(/\p{Script=Han}/gu, (letter) => HANJA[letter] ?? "");

function noticeEntry({ notice, reason }: MatchedNotice, link: string): Entry {
  return {
    when: [notice.closing, notice.closingTime].filter(Boolean).join("\n"),
    title: drawable(notice.title),
    link,
    description: drawable(shorten(notice.target ?? "")),
    reason: reason && drawable(reason),
    source: notice.source,
    meta: drawable([notice.regions.join("·") || "전국", notice.type, notice.agency].filter(Boolean).join(" · ")),
    amount: notice.amount?.replace(" · ", "\n"),
  };
}

const INTRO_PAGES = ["page-1.jpg", "page-2.jpg", "page-3.jpg", "page-4.jpg"];
const INTRO_FEATURES = [
  { title: "단번에 이해되는 시각 자료", body: "복잡한 사업 구조와 시장 규모를\n그림과 그래프로 보여줘요." },
  { title: "클릭 한 번, 서식 일괄 적용", body: "글꼴과 간격을 하나씩 맞추지 않고\n문서 전체에 적용해요." },
  { title: "기존 사업 정보 자동 반영", body: "저장한 사업 정보를\n새 공고 양식에 알아서 채워줘요." },
];
const INTRO_INTERVIEWS = [
  {
    photo: "park-junghyun.jpg",
    author: "박중현, 스피노자 대표",
    quote: "“독스헌트로 하루에 사업계획서\n4개까지 접수했고요. 기존엔\n2~3일 걸리던 것을 1시간 안에\n할 수 있게 됐습니다.”",
    link: "https://www.youtube.com/watch?v=9a_QmMnxmOo",
  },
  {
    photo: "ha-jungyeon.jpg",
    author: "하정연, 크레센트 서울 대표",
    quote: "“반복적인 작업들은 자동화하고,\n본질에 시간을 더 쓸 수 있었습니다.”",
    link: "https://www.youtube.com/watch?v=OWhe63kWoBk",
  },
  {
    photo: "kim-nayeon.jpg",
    author: "김나연, 지구온어스 대표",
    quote: "“독스헌트가 전체 문서를 한 번에\n만들어줬고, 문제 제기와\n사업 설명은 80% 이상 그대로\n활용했습니다.”",
    link: "https://www.youtube.com/watch?v=2pamKM3ZhCQ",
  },
];

/** 마지막 한 쪽은 독스헌트 소개다. PDF만 전달받은 사람도 무엇을 하는 곳인지 알 수 있게 랜딩의 내용을 줄여 싣는다. */
function introPage(doc: Doc, link: string) {
  doc.addPage();
  const pageWidth = doc.page.width;
  const width = pageWidth - MARGIN * 2;
  const image = (name: string) => join(process.cwd(), "src/server/pdf-intro", name);
  const center = (text: string, y: number, size: number, color: string, bold = false) =>
    doc
      .font(bold ? "bold" : "regular")
      .fontSize(size)
      .fillColor(color)
      .text(text, MARGIN, y, { width, align: "center", lineGap: 3 });

  doc.rect(0, 0, pageWidth, 196).fill(COLOR.text);
  center("모든 지원사업 사업계획서,", 36, 23, "#ffffff", true);
  center("한 줄로 시작하세요", 66, 23, "#ffffff", true);
  center("공고 분석부터 시장 조사, 표 만들기, 문장 쓰기까지 3분이면 초안이 나와요.", 104, 10, "#b0b8c1");
  button(doc, "무료로 시작하기", link, pageWidth / 2 - 68, 134, 136, { fill: COLOR.brand, text: "#ffffff" });

  center("표와 그래프까지 갖춘 사업계획서가 완성됩니다", 222, 15, COLOR.text, true);
  const pageGap = 12;
  const imageWidth = (width - pageGap * 3) / 4;
  const imageHeight = (imageWidth * 792) / 560;
  INTRO_PAGES.forEach((name, index) => {
    const x = MARGIN + index * (imageWidth + pageGap);
    doc.image(image(name), x, 254, { width: imageWidth, height: imageHeight });
    doc.rect(x, 254, imageWidth, imageHeight).lineWidth(0.7).strokeColor(COLOR.line).stroke();
  });

  const gap = 14;
  const cardWidth = (width - gap * 2) / 3;
  INTRO_FEATURES.forEach(({ title, body }, index) => {
    const x = MARGIN + index * (cardWidth + gap);
    doc.font("bold").fontSize(10.5).fillColor(COLOR.text).text(title, x, 442, { width: cardWidth, lineBreak: false });
    doc.font("regular").fontSize(9).fillColor(COLOR.hint).text(body, x, 460, { width: cardWidth, lineGap: 2.5 });
  });

  center("똑똑한 대표들은 독스헌트로 지원사업을 더 빠르게 준비합니다", 524, 15, COLOR.text, true);
  const photoHeight = (cardWidth * 315) / 560;
  const cardHeight = photoHeight + 124;
  INTRO_INTERVIEWS.forEach(({ photo, author, quote, link: video }, index) => {
    const x = MARGIN + index * (cardWidth + gap);
    const y = 556;
    doc.save().roundedRect(x, y, cardWidth, cardHeight, 10).clip();
    doc.rect(x, y, cardWidth, cardHeight).fill(COLOR.surface);
    doc.image(image(photo), x, y, { width: cardWidth, height: photoHeight });
    doc.restore();
    doc
      .font("bold")
      .fontSize(9.5)
      .fillColor(COLOR.text)
      .text(author, x + 12, y + photoHeight + 12, { width: cardWidth - 24, lineBreak: false });
    doc
      .font("regular")
      .fontSize(9)
      .fillColor(COLOR.body)
      .text(quote, x + 12, y + photoHeight + 30, { width: cardWidth - 24, lineGap: 2.5 });
    doc
      .font("bold")
      .fontSize(8.5)
      .fillColor(COLOR.accent)
      .text("인터뷰 보기 >", x + 12, y + cardHeight - 20, { lineBreak: false });
    doc.link(x, y, cardWidth, cardHeight, video);
  });
}

/** `notices`는 모집 중인 공고. 불러오지 못했으면 null */
export async function renderNoticeReport(
  notices: readonly OpenNotice[] | null,
  programs: readonly StartupProgram[],
  details: ProgramDetails,
  conditions: Conditions,
  now: Date,
): Promise<Buffer> {
  const { open: opened, joint, soon } = buildListing({ notices: notices ?? [], programs, conditions, now });
  const upcomingCount = soon.length;
  const openCount = opened.length + joint.length;
  const report = buildReport(
    soon.map(({ program }) => program),
    conditions,
    now,
  );
  const today = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric" }).format(now);
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: TOP, left: MARGIN, right: MARGIN, bottom: 0 },
    bufferPages: true,
    // 기본 글꼴(Helvetica)을 읽지 않게 비워 두고 바로 아래에서 등록한 글꼴만 쓴다.
    font: "",
    info: { Title: "내게 맞는 지원사업", Author: "독스헌트" },
  });
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  doc.registerFont("regular", fontFile("regular")).registerFont("bold", fontFile("bold"));

  const links = reportLinks(conditions);
  const pageWidth = doc.page.width;

  doc.rect(0, 0, pageWidth, BAND_HEIGHT).fill(COLOR.brand);
  drawLogo(doc, MARGIN, 28, 104, "#ffffff");
  doc.link(MARGIN, 22, 112, 28, links.home);
  button(doc, "독스헌트에서 보기", links.report, pageWidth - MARGIN - 118, 21, 118, { fill: "#ffffff", text: COLOR.accent });
  doc.y = 68;
  write(doc, `내게 맞는 지원사업 ${openCount + upcomingCount}개`, 22, { bold: true, color: "#ffffff" });
  doc.y += 1;
  write(doc, `${conditionLabel(conditions)}   |   ${today} 기준`, 10, {
    color: "#dbe8ff",
  });
  doc.y = BAND_HEIGHT;

  heading1(
    doc,
    `지금 신청할 수 있는 사업${notices ? ` ${openCount}개` : ""}`,
    !notices
      ? "모집 중인 공고를 불러오지 못했어요. 독스헌트에서 확인해 주세요."
      : openCount > 0
        ? "마감이 빠른 순서예요. 사업 이름을 누르면 공고가 열려요."
        : "지금은 조건에 맞는 공고가 없어요.",
  );
  if (opened.length > 0) {
    doc.y += 8;
    entries(
      doc,
      opened.map((match) => noticeEntry(match, links.notice(match.notice))),
    );
  }

  if (joint.length > 0) {
    heading(doc, `대학·연구소도 신청하는 연구과제 ${joint.length}개`);
    entries(
      doc,
      joint.map((match) => noticeEntry(match, links.notice(match.notice))),
    );
  }

  heading1(
    doc,
    `오픈 예정 공고 ${upcomingCount}개`,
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

  const rest = report.rest.flatMap(({ items }) => items);
  if (rest.length > 0) {
    panel(doc, "공고가 나오기 전에 사업계획서 초안부터 만들어 두세요", "독스헌트가 질문 몇 개로 사업계획서 초안을 써 드려요.", {
      label: "사업계획서 만들기",
      link: links.draft,
      width: 100,
    });
    heading(doc, `${report.picks.length > 0 ? "그 밖에 맞는 사업" : "맞는 사업"} ${rest.length}개`);
    entries(
      doc,
      rest.map(({ program, reason }) => {
        const detail = details[program.id];
        return {
          when: whenLabel(program),
          title: program.name,
          link: links.program(program),
          description: detail?.support,
          reason,
          meta: [program.target, officeLabel(program, detail)].filter(Boolean).join(" · "),
        };
      }),
    );
  }

  // 출처는 글이 끝난 자리에 한 번만 적는다. 자리가 모자라면 쪽을 늘리지 않고 쪽 번호 바로 위에 둔다.
  const source = "출처: K-Startup·기업마당·각 기관 공고, 2027 창업지원사업 통합공고. 일정과 자격은 바뀔 수 있어요.";
  const sourceY = Math.min(doc.y + 16, doc.page.height - 50);
  doc.font("regular").fontSize(8).fillColor(COLOR.hint).text(source, MARGIN, sourceY, { lineBreak: false });
  doc.link(MARGIN, sourceY - 2, doc.widthOfString(source), 14, NOTICE_URL);

  introPage(doc, links.intro);

  const { start, count } = doc.bufferedPageRange();
  for (let index = start; index < start + count; index += 1) {
    doc.switchToPage(index);
    const y = doc.page.height - 34;
    doc
      .font("regular")
      .fontSize(8)
      .fillColor(COLOR.hint)
      .text(String(index - start + 1), pageWidth - MARGIN - 80, y, {
        width: 80,
        align: "right",
        lineBreak: false,
      });
    drawLogo(doc, MARGIN, y - 1.5, 56, COLOR.brand);
    doc.link(MARGIN, y - 5, 60, 18, links.home);
  }
  doc.end();
  return done;
}
