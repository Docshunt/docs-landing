import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { register } from "node:module";
import path from "node:path";
import test from "node:test";

import { hasPassed } from "../../src/components/site/molecules/guide/has-passed.ts";

// npm run build가 만든 결과를 본다. 다른 폴더를 볼 때만 BUILT_APP_DIR을 쓴다.
const builtApp = process.env.BUILT_APP_DIR ?? ".next/server/app";

register("./src-alias-loader.mjs", import.meta.url);
const { GUIDE_PAGES } = await import("../../src/data/guides/index.ts");
const { guideContentHtml } = await import("../../src/seo/guide-feed.ts");
const { APP_URL } = await import("../../src/seo/metadata.ts");

// 앱에만 있는 주소가 도메인 없이 따옴표 안에 남은 곳. 검색 로봇이 docshunt.ai 주소로 읽어 404를 만난다.
const SHORT_APP_PATH = /(?<=["'])\/(?:f|start|business-plan)(?=[/?"'\\])[^"'\\\s<]*/g;
const shortAppPaths = (text) => text.match(SHORT_APP_PATH) ?? [];

test("짧은 앱 주소를 HTML과 RSC 모양 모두에서 찾아낸다", () => {
  for (const link of ["/f/template?detailNoticeId=1", "/start?notice=1", "/business-plan"]) {
    assert.deepEqual(shortAppPaths(`<a href="${link}">`), [link]);
    assert.deepEqual(shortAppPaths(`{"path":"${link}"}`), [link]);
    assert.deepEqual(shortAppPaths(`self.__next_f.push([1,"{\\"path\\":\\"${link}\\"}"])`), [link]);
    assert.deepEqual(shortAppPaths(`<a href="${APP_URL}${link}">`), []);
  }
  assert.deepEqual(shortAppPaths(`<a href="/blog_detail/business-plan-first-page"> <a href="/feed.xml">`), []);
});

test("만들어진 HTML과 RSC 자료에 도메인 없는 앱 주소가 없다", async () => {
  const files = (await readdir(builtApp, { recursive: true })).filter((name) => /\.(?:html|rsc)$/.test(name));
  for (const { slug } of GUIDE_PAGES)
    for (const type of ["html", "rsc"]) assert.ok(files.includes(path.join("guides", `${slug}.${type}`)), `${slug}.${type}`);

  const left = [];
  for (const name of files) {
    const found = new Set(shortAppPaths(await readFile(path.join(builtApp, name), "utf8")));
    for (const short of found) left.push(`${name}: ${short}`);
  }
  assert.deepEqual(left, []);
});

test("첫 표 아래 버튼은 topLink가 있는 안내에서만 우리 사이트 페이지로 가고, 앱으로 가는 작은 링크를 함께 둔다", async () => {
  const { STATIC_SITEMAP_URLS } = await import("../../src/seo/sitemap-xml.ts");
  for (const { slug, topLink, hideTopCta, startButton } of GUIDE_PAGES) {
    const html = await readFile(path.join(builtApp, "guides", `${slug}.html`), "utf8");
    const linkIn = (name) => html.match(new RegExp(`<p class="${name}"><a\\b[^>]* href="([^"]+)"[^>]*>([^<]+)<`))?.slice(1) ?? [];
    const [href, label] = linkIn("guide-top-cta");
    const [startHref, startLabel] = linkIn("guide-top-start");
    assert.equal(startLabel, hideTopCta ? undefined : topLink?.startLabel, slug);
    if (hideTopCta) assert.equal(href, undefined, slug);
    else if (topLink) {
      assert.deepEqual([href, label], [topLink.href, topLink.label], slug);
      const [topPath] = topLink.href.split("#");
      assert.ok(
        STATIC_SITEMAP_URLS.some(({ loc }) => loc === topPath),
        `${slug}: 없는 페이지 ${topPath}`,
      );
      const start = new URL(APP_URL + (startButton?.path ?? "/business-plan"));
      start.searchParams.set("utm_source", "guide");
      start.searchParams.set("utm_medium", "owned");
      start.searchParams.set("utm_campaign", slug);
      assert.equal(startHref.replaceAll("&amp;", "&"), start.toString(), slug);
    } else assert.ok(href?.startsWith(`${APP_URL}/`), `${slug}: ${href}`);
  }
});

test("안내의 기본 버튼, 양식 링크, 트랙 카드는 앱 주소와 유입 값을 그대로 담는다", async () => {
  let checked = 0;
  for (const guide of GUIDE_PAGES) {
    const html = await readFile(path.join(builtApp, "guides", `${guide.slug}.html`), "utf8");
    const hrefs = [...html.matchAll(/<a\b[^>]* href="([^"]+)"/g)].map(([, href]) => href.replaceAll("&amp;", "&"));
    const blocks = guide.sections.flatMap((section) => section.blocks);
    const expected = [
      [guide.startButton?.path ?? "/business-plan"],
      ...blocks.flatMap((block) =>
        block.type === "trackCards"
          ? block.cards.flatMap(({ noticeId, utmContent, attachmentLinkLabel }) => [
              ...(hasPassed(block.until) ? [] : [[`/start?notice=${noticeId}`, utmContent]]),
              ...(attachmentLinkLabel ? [[`/f/template?detailNoticeId=notice:${noticeId}`, `${utmContent}_attachments`]] : []),
            ])
          : [],
      ),
      ...blocks.flatMap((block) => (block.type === "formLinks" && !hasPassed(block.until) ? block.links.map((link) => [link.path]) : [])),
      ...blocks.flatMap((block) =>
        block.type === "filledForm" && block.formLink && !hasPassed(block.formLink.until)
          ? [[block.formLink.path, "example_first_table"]]
          : [],
      ),
    ];
    for (const [appPath, content] of expected) {
      const url = new URL(APP_URL + appPath);
      url.searchParams.set("utm_source", "guide");
      url.searchParams.set("utm_medium", "owned");
      url.searchParams.set("utm_campaign", guide.slug);
      if (content) url.searchParams.set("utm_content", content);
      assert.ok(hrefs.includes(url.toString()), `${guide.slug}: ${url}`);
      checked += 1;
    }
  }
  assert.ok(checked > 0);
});

// 태그 사이의 글 조각. React가 글 사이에 넣는 주석은 글을 나누지 않는다.
const textParts = (html) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, "")
    .split(/<[^>]+>/)
    .map((part) =>
      part
        .replace(/&quot;/g, '"')
        .replace(/&#x27;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .trim(),
    )
    .filter(Boolean);

test("안내의 RSS 본문이 화면의 글과 같고, 빠진 글은 앱 버튼과 마감 전 상태 문구뿐이다", async () => {
  for (const guide of GUIDE_PAGES) {
    const file = path.join(builtApp, "guides", `${guide.slug}.html`);
    const page = await readFile(file, "utf8");
    // 마감 문구는 화면을 만든 때를 기준으로 견준다.
    const { mtimeMs } = await stat(file);
    const article = page.match(/<div class="dh-seo-post guide-content">[\s\S]*<\/article>/)[0].replace(/<nav\b[\s\S]*?<\/nav>/, "");
    // "·"는 RSS에서 나란히 놓인 링크를 나누는 표시고, 마지막 문단은 RSS에만 있는 안내다.
    const parts = (html) => textParts(html).filter((part) => part !== "·");
    const feed = parts(guideContentHtml(guide, mtimeMs).replace(/<p>공고 원문 링크는 .*?<\/p>$/, ""));

    const { status } = guide;
    const canBeMissing = new Set([
      ...(status.after ? [status.title, status.text, status.after.title, status.after.text, `마지막 확인 ${status.checkedAt}`] : []),
      guide.startButton?.label ?? "기본 사업계획서 시작하기",
      guide.ctaText,
      guide.ctaNote,
      guide.topLink?.label,
      guide.topLink?.startLabel,
      "이 양식으로 초안 만들기",
      ...guide.sections
        .flatMap((section) => section.blocks)
        .flatMap((block) => {
          if (block.type === "formLinks") return [block.text, ...block.links.map(({ label }) => label)];
          if (block.type === "trackCards") return [block.pcNote, ...block.cards.map((card) => card.attachmentLinkLabel)];
          return block.type === "filledForm" && block.formLink ? [block.formLink.label, `(${block.formLink.note})`] : [];
        }),
    ]);

    let next = 0;
    const missing = [];
    for (const part of parts(article)) {
      if (part === feed[next]) next += 1;
      else if (!canBeMissing.has(part)) missing.push(part);
    }
    assert.deepEqual(missing, [], `${guide.slug}: RSS에 없는 화면 글`);
    assert.equal(next, feed.length, `${guide.slug}: 화면에 없는 RSS 글 "${feed[next]}"`);
  }
});
