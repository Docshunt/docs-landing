import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { register } from "node:module";
import path from "node:path";
import test from "node:test";

import { hasPassed } from "../../src/components/site/molecules/guide/has-passed.ts";

// npm run build가 만든 결과를 본다. 다른 폴더를 볼 때만 BUILT_APP_DIR을 쓴다.
const builtApp = process.env.BUILT_APP_DIR ?? ".next/server/app";

register("./src-alias-loader.mjs", import.meta.url);
const { GUIDE_PAGES } = await import("../../src/data/guides/index.ts");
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
