#!/usr/bin/env node

// Editorial copy guard for docs-landing blog posts.
//
// Posts whose modifiedDate (or date) is on or after COPY_RULES_EFFECTIVE_DATE are "strict":
// banned phrases, emoji, and out-of-range metadata fail the check. Posts on or after
// READABILITY_RULES_EFFECTIVE_DATE also enforce readability and anti-AI structure rules
// (table cap, no 첫째/둘째 enumerations, no AI meta/disclaimer copy, paragraph/length warnings).
// Older posts are reported as a backlog so legacy content does not block unrelated work.
// Rewriting a legacy post and bumping its modifiedDate opts it into the strict checks.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const COPY_RULES_EFFECTIVE_DATE = "2026.11.20";
const READABILITY_RULES_EFFECTIVE_DATE = "2027.01.01";
const MAX_TABLES_PER_POST = 1;
const MAX_AVG_PARAGRAPH_CHARS = 95;
const MAX_SINGLE_PARAGRAPH_CHARS = 220;
const MAX_BODY_CHARS_WARN = 3500;
const MAX_BOLD_COLON_LIST_ITEMS = 5;
const STALE_AFTER_DAYS = 180;
const TIME_SENSITIVE_CATEGORIES = new Set(["support-programs", "startup-programs"]);
const TIME_SENSITIVE_TITLE = /공고|모집|마감|접수|신청/;
const OPEN_NOTICE_WORDING = /공고\s*오픈|모집\s*중|접수\s*중|D-\d+/;
// App /f shows logged-out visitors a login modal they cannot close; /f/template opens the notice list first.
const LOGIN_WALL_APP_LINK = /href="\$\{APP_URL\}\/f[?"]/;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../../");
const postsDir = path.join(root, "src/data/blog-posts");

const args = new Set(process.argv.slice(2));
const allStrict = args.has("--all-strict");
const showBacklog = args.has("--backlog") || allStrict;
const asJson = args.has("--json");

if (args.has("--help")) {
  console.log(`Usage: node check-blog-copy.mjs [--backlog] [--all-strict] [--json]

  (default)     fail on strict posts only, print backlog counts
  --backlog     list every legacy-post finding
  --all-strict  treat every post as strict (audit mode)
  --json        print findings as JSON lines`);
  process.exit(0);
}

// Phrases that read as generic AI copy or make unsupported promises.
// Keep in sync with references/editorial-style.md "Expressions to Remove".
// BANNED_PHRASES fail anywhere in a strict post.
const BANNED_PHRASES = [
  "알아보겠습니다",
  "알아볼까요",
  "살펴보겠습니다",
  "정리해보겠습니다",
  "정리해 보겠습니다",
  "이번 글에서는",
  "한눈에 보기 쉽게",
  "총정리",
  "꿀팁",
  "필승",
  "필독",
  "획기적",
  "완벽 가이드",
  "안 하면 손해",
  "바로 탈락",
  "놓치지 마세요",
  "단단한 뼈대",
  "완벽한 출발점",
  "확실한 베이스캠프",
  "시장 선도",
];
// Context-dependent words: they fail in the title and description, but in the body they can be
// negated or quoted ("완벽한 문장을 기다리기보다", "미종결 환수금"), so the body only warns.
const HEADLINE_ONLY_BANNED = ["완벽한", "무조건", "종결", "지금 바로", "혁신적"];
const BANNED_PATTERNS = [
  { label: "합격률 N%", pattern: /합격률\s*\d+\s*%/ },
  { label: "N배 높이는", pattern: /\d+\s*배\s*(높이|올리)/ },
  { label: "N% 올리는", pattern: /\d+\s*%\s*(올리|높이)/ },
];
// Repetition of these in the body usually signals filler.
const WATCH_PHRASES = ["여러분", "중요합니다", "필수입니다"];

// AI meta-commentary, robotic hypothetical disclaimers, and report-style ordinals.
// Enforced on posts dated on or after READABILITY_RULES_EFFECTIVE_DATE.
const AI_META_PHRASES = [
  "결론부터 말씀드리면",
  "결론부터 말하면",
  "이 페이지는",
  "아래 표는",
  "그 길부터 보겠습니다",
  "가상 예시:",
  "가상의 숫자",
  "가상의 금액",
  "계산 방식을 보여주기 위한",
  "추린 것입니다",
];
const AI_META_PATTERNS = [{ label: "AI self-narration", pattern: /이\s*글은[^.\n]{0,40}정리했습니다/ }];
const AI_ORDINAL_PATTERN = /(?:^|[\s(>])(?:첫째|둘째|셋째|넷째)(?:[,.:]|\s+(?!(?:날|주|달|해|아이|자녀|아들|딸|가라면)))/;

// Flags are pairs of Regional Indicator symbols, which Extended_Pictographic does not cover.
const EMOJI = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u;
// A number checked against a cited source can be kept by wrapping it in an element with
// data-claim-verified, e.g. <q data-claim-verified>합격률 80%</q>. Only unsupported-claim patterns skip it.
const VERIFIED_CLAIM = /<([a-z]+)[^>]*\bdata-claim-verified\b[^>]*>[\s\S]*?<\/\1>/g;

function readString(source, field) {
  const match = source.match(new RegExp(`\\b${field}:\\s*\\n?\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return match ? match[1].replace(/\\(.)/g, "$1") : undefined;
}

function parseDate(value) {
  if (!value) return undefined;
  const match = value.match(/^(\d{4})\.(\d{2})\.(\d{2})$/);
  return match ? new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))) : undefined;
}

function extractContentHtml(source) {
  return source.match(/contentHtml:\s*`([\s\S]*?)`,\s*\n/)?.[1] ?? "";
}

function stripNonBodySections(html) {
  return html
    .replace(/<section[^>]*class="[^"]*\bdh-sources\b[^"]*"[^>]*>[\s\S]*?<\/section>/gi, "")
    .replace(/<div[^>]*class="[^"]*\bdh-cta\b[^"]*"[^>]*>[\s\S]*?<\/div>/gi, "");
}

function extractParagraphs(source) {
  const startMatch = source.match(/\bparagraphs:\s*\[/);
  if (!startMatch || startMatch.index === undefined) return [];
  let i = startMatch.index + startMatch[0].length;
  let depth = 1;
  const items = [];
  while (i < source.length && depth > 0) {
    const ch = source[i];
    if (ch === "/" && source[i + 1] === "/") {
      const nl = source.indexOf("\n", i);
      i = nl === -1 ? source.length : nl + 1;
      continue;
    }
    if (ch === "/" && source[i + 1] === "*") {
      const end = source.indexOf("*/", i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      let buf = "";
      i += 1;
      while (i < source.length) {
        const c = source[i];
        if (c === "\\" && i + 1 < source.length) {
          buf += source[i + 1];
          i += 2;
          continue;
        }
        if (c === quote) {
          i += 1;
          break;
        }
        buf += c;
        i += 1;
      }
      if (depth === 1) items.push(buf);
      continue;
    }
    if (ch === "[") depth += 1;
    else if (ch === "]") depth -= 1;
    i += 1;
  }
  return items;
}

function htmlMetrics(source) {
  const html = extractContentHtml(source);
  const normalizeText = (fragment) =>
    fragment
      .replace(/\$\{[^}]*\}/g, " ")
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&(?:#\d+|#x[\da-f]+|[a-z]+);/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

  if (!html.trim()) {
    const plainParagraphs = extractParagraphs(source)
      .map((p) => normalizeText(p))
      .filter(Boolean);
    const paragraphLengths = plainParagraphs.map((p) => [...p].length);
    const avgParagraphChars = paragraphLengths.length
      ? Math.round(paragraphLengths.reduce((sum, len) => sum + len, 0) / paragraphLengths.length)
      : 0;
    const maxParagraphChars = paragraphLengths.length ? Math.max(...paragraphLengths) : 0;
    const bodyCharCount = [...plainParagraphs.join(" ")].length;
    return { tableCount: 0, avgParagraphChars, maxParagraphChars, bodyCharCount, boldColonListItems: 0 };
  }

  const bodyHtml = stripNonBodySections(html);
  const tableCount = (bodyHtml.match(/<table\b/gi) ?? []).length;

  const paragraphLengths = [...bodyHtml.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => [...normalizeText(match[1])].length)
    .filter((len) => len > 0);

  const avgParagraphChars = paragraphLengths.length
    ? Math.round(paragraphLengths.reduce((sum, len) => sum + len, 0) / paragraphLengths.length)
    : 0;
  const maxParagraphChars = paragraphLengths.length ? Math.max(...paragraphLengths) : 0;

  const bodyCharCount = [...normalizeText(bodyHtml)].length;

  const boldColonListItems = (bodyHtml.match(/<li\b[^>]*>\s*<strong\b[^>]*>[^<]{1,40}(?::<\/strong>|<\/strong>\s*:)/gi) ?? []).length;

  return { tableCount, avgParagraphChars, maxParagraphChars, bodyCharCount, boldColonListItems };
}

function visibleText(source, { skipVerifiedClaims = false } = {}) {
  const html = extractContentHtml(source);
  // A claim verified in contentHtml is also exempt where the same words repeat in the paragraphs fallback.
  const verifiedClaims = skipVerifiedClaims
    ? [...html.matchAll(VERIFIED_CLAIM)].map((match) => match[0].replace(/<[^>]+>/g, "").trim()).filter(Boolean)
    : [];
  const paragraphs = extractParagraphs(source).map((paragraph) =>
    verifiedClaims.reduce((text, claim) => text.split(claim).join(" "), paragraph),
  );
  const htmlText = (skipVerifiedClaims ? html.replace(VERIFIED_CLAIM, " ") : html)
    .replace(/\$\{[^}]*\}/g, " ")
    // Decorative component icons (e.g. dh-callout-icon) are hidden from readers and are not copy.
    .replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, " ")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:#\d+|#x[\da-f]+|[a-z]+);/gi, " ");
  return `${paragraphs.join("\n")}\n${htmlText}`;
}

function categoriesBySlug() {
  const indexSource = fs.readFileSync(path.join(postsDir, "index.ts"), "utf8");
  return new Map(
    [...indexSource.matchAll(/^\s*["']([^"']+)["']:\s*\{\s*category:\s*["']([^"']+)["']/gm)].map((match) => [match[1], match[2]]),
  );
}

const today = new Date();
const effective = parseDate(COPY_RULES_EFFECTIVE_DATE);
const readabilityEffective = parseDate(READABILITY_RULES_EFFECTIVE_DATE);
const categories = categoriesBySlug();
const posts = fs
  .readdirSync(postsDir)
  .filter((name) => /^\d{5}-.+\.ts$/.test(name))
  .sort()
  .map((file) => {
    const source = fs.readFileSync(path.join(postsDir, file), "utf8");
    const slug = readString(source, "slug") ?? "";
    const modified = readString(source, "modifiedDate") ?? readString(source, "date");
    const modifiedDate = parseDate(modified) ?? new Date(0);
    const verificationDate = source.match(/verification:\s*\{\s*date:\s*"([^"]+)"/)?.[1];
    return {
      file,
      slug,
      title: readString(source, "title") ?? "",
      description: readString(source, "description") ?? "",
      category: categories.get(slug),
      modified,
      verificationDate,
      loginWallLink: LOGIN_WALL_APP_LINK.test(source),
      text: visibleText(source),
      claimText: visibleText(source, { skipVerifiedClaims: true }),
      metrics: htmlMetrics(source),
      strict: allStrict || modifiedDate >= effective,
      strictReadability: allStrict || modifiedDate >= readabilityEffective,
    };
  });

const findings = [];
function report(post, level, rule, detail) {
  findings.push({ file: post.file, slug: post.slug, level: post.strict ? level : "backlog", rule, detail });
}
function reportReadability(post, level, rule, detail) {
  findings.push({
    file: post.file,
    slug: post.slug,
    level: post.strictReadability ? level : "backlog",
    rule,
    detail,
  });
}

// Duplicate descriptions block only when a strict post is in the group; legacy-only duplicates are backlog.
const descriptionGroups = new Map();
for (const post of posts) {
  if (!descriptionGroups.has(post.description)) descriptionGroups.set(post.description, []);
  descriptionGroups.get(post.description).push(post);
}
for (const group of descriptionGroups.values()) {
  if (group.length < 2) continue;
  const level = group.some((post) => post.strict) ? "error" : "backlog";
  for (const post of group) {
    const others = group.filter((other) => other !== post).map((other) => other.file);
    findings.push({
      file: post.file,
      slug: post.slug,
      level,
      rule: "duplicate-description",
      detail: `same description as ${others.join(", ")}`,
    });
  }
}

for (const post of posts) {
  const surfaces = { title: post.title, description: post.description, body: post.text };
  const claimSurfaces = { ...surfaces, body: post.claimText };

  for (const [surface, text] of Object.entries(surfaces)) {
    const emoji = text.match(EMOJI);
    if (emoji) report(post, "error", "emoji", `${surface}: "${emoji[0]}"`);
    for (const phrase of BANNED_PHRASES) {
      if (text.includes(phrase)) report(post, "error", "banned-phrase", `${surface}: "${phrase}"`);
    }
    for (const phrase of HEADLINE_ONLY_BANNED) {
      if (!text.includes(phrase)) continue;
      if (surface === "body") report(post, "warn", "context-phrase", `body: "${phrase}" (check it is quoted or negated)`);
      else report(post, "error", "banned-phrase", `${surface}: "${phrase}"`);
    }
    for (const { label, pattern } of BANNED_PATTERNS) {
      const match = claimSurfaces[surface].match(pattern);
      if (match) report(post, "error", "unsupported-claim", `${surface}: "${match[0]}" (${label})`);
    }
    const ordinalMatch = text.match(AI_ORDINAL_PATTERN);
    if (ordinalMatch) {
      reportReadability(post, "error", "ai-ordinal-list", `${surface}: "${ordinalMatch[0].trim()}"`);
    }
    for (const phrase of AI_META_PHRASES) {
      if (text.includes(phrase)) reportReadability(post, "error", "ai-meta-copy", `${surface}: "${phrase}"`);
    }
    for (const { label, pattern } of AI_META_PATTERNS) {
      const match = text.match(pattern);
      if (match) reportReadability(post, "error", "ai-meta-copy", `${surface}: "${match[0]}" (${label})`);
    }
  }
  if (post.metrics.tableCount > MAX_TABLES_PER_POST) {
    reportReadability(post, "error", "too-many-tables", `${post.metrics.tableCount} tables (max ${MAX_TABLES_PER_POST})`);
  }
  if (post.metrics.avgParagraphChars > MAX_AVG_PARAGRAPH_CHARS || post.metrics.maxParagraphChars > MAX_SINGLE_PARAGRAPH_CHARS) {
    reportReadability(
      post,
      "warn",
      "wall-of-text",
      `avg ${post.metrics.avgParagraphChars} chars/p (max ${MAX_AVG_PARAGRAPH_CHARS}), longest ${post.metrics.maxParagraphChars} chars (max ${MAX_SINGLE_PARAGRAPH_CHARS})`,
    );
  }
  if (post.metrics.bodyCharCount > MAX_BODY_CHARS_WARN) {
    reportReadability(post, "warn", "overlong-post", `body ${post.metrics.bodyCharCount} chars (target <= ${MAX_BODY_CHARS_WARN})`);
  }
  if (post.metrics.boldColonListItems > MAX_BOLD_COLON_LIST_ITEMS) {
    reportReadability(
      post,
      "warn",
      "bold-colon-spam",
      `${post.metrics.boldColonListItems} bold-colon list items (max ${MAX_BOLD_COLON_LIST_ITEMS})`,
    );
  }
  for (const phrase of WATCH_PHRASES) {
    const count = post.text.split(phrase).length - 1;
    if (count >= 2) report(post, "warn", "watch-phrase", `body: "${phrase}" x${count}`);
  }
  if (post.loginWallLink) {
    findings.push({
      file: post.file,
      slug: post.slug,
      level: "error",
      rule: "app-link",
      detail: "link to ${APP_URL}/f; use ${APP_URL}/f/template",
    });
  }
  const exclamations = (post.text.match(/!/g) ?? []).length;
  if (exclamations > 2) report(post, "warn", "exclamation", `body: ${exclamations} exclamation marks`);

  const titleLength = [...post.title].length;
  if (titleLength > 60) report(post, "error", "title-length", `${titleLength} chars (max 60)`);

  const descriptionLength = [...post.description].length;
  if (descriptionLength < 70 || descriptionLength > 160) {
    report(post, "error", "description-length", `${descriptionLength} chars (allowed 70-160)`);
  }

  const openWording = `${post.title} ${post.description}`.match(OPEN_NOTICE_WORDING);
  if (openWording && !post.description.startsWith("[지난 공고]")) {
    findings.push({
      file: post.file,
      slug: post.slug,
      level: "stale",
      rule: "open-notice-wording",
      detail: `"${openWording[0]}" in title/description; confirm the notice is still open or mark it [지난 공고]`,
    });
  }

  const timeSensitive = TIME_SENSITIVE_CATEGORIES.has(post.category) || TIME_SENSITIVE_TITLE.test(post.title);
  if (timeSensitive) {
    const checked = parseDate(post.verificationDate);
    if (!checked) {
      findings.push({
        file: post.file,
        slug: post.slug,
        level: "stale",
        rule: "no-verification",
        detail: "time-sensitive post without verification",
      });
    } else {
      const ageDays = Math.floor((today - checked) / 86_400_000);
      if (ageDays > STALE_AFTER_DAYS) {
        findings.push({
          file: post.file,
          slug: post.slug,
          level: "stale",
          rule: "verification-age",
          detail: `verified ${post.verificationDate} (${ageDays} days ago); re-check against the latest official notice`,
        });
      }
    }
  }
}

const errors = findings.filter((finding) => finding.level === "error");
const warnings = findings.filter((finding) => finding.level === "warn");
const backlog = findings.filter((finding) => finding.level === "backlog");
const stale = findings.filter((finding) => finding.level === "stale");
const strictCount = posts.filter((post) => post.strict).length;
const readabilityStrictCount = posts.filter((post) => post.strictReadability).length;

if (asJson) {
  for (const finding of findings) console.log(JSON.stringify(finding));
} else {
  const print = (list) => list.forEach(({ file, rule, detail }) => console.log(`  ${file}  [${rule}] ${detail}`));
  if (errors.length) {
    console.log("ERROR");
    print(errors);
  }
  if (warnings.length) {
    console.log("WARN");
    print(warnings);
  }
  if (showBacklog && backlog.length) {
    console.log("BACKLOG (pre-cutoff posts, not blocking)");
    print(backlog);
  }
  if (showBacklog && stale.length) {
    console.log("STALE (re-verify time-sensitive facts)");
    print(stale);
  }
  const backlogPosts = new Set(backlog.map((finding) => finding.file)).size;
  console.log(
    `Blog copy: ${strictCount} copy-strict / ${readabilityStrictCount} readability-strict posts, ${errors.length} errors, ${warnings.length} warnings; ` +
      `${backlogPosts} pre-cutoff posts with ${backlog.length} findings; ${stale.length} time-sensitive posts to re-verify` +
      (showBacklog ? "" : " (run with --backlog for details)"),
  );
}

process.exit(errors.length ? 1 : 0);
