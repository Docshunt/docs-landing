import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { register } from "node:module";
import test from "node:test";

register("./src-alias-loader.mjs", import.meta.url);

const { GET: getLlms } = await import("../../src/app/(crawler)/(ai)/llms.txt/route.ts");
const { GET: getAi } = await import("../../src/app/(crawler)/(ai)/ai.txt/route.ts");
const { GET } = await import("../../src/app/(crawler)/(blog)/feed.xml/route.ts");
const { FULL_CONTENT_SLUGS, feedContentHtml } = await import("../../src/seo/blog-feed.ts");
const { BLOG_POSTS } = await import("../../src/data/docshunt-blogs.ts");
const { GUIDE_PAGES } = await import("../../src/data/guides/index.ts");
const { CURATED_TOPIC_GUIDES } = await import("../../src/data/curated-topic-guides.ts");
const { GUIDE_NAV } = await import("../../src/data/guides/nav.ts");

const MAX_FEED_BYTES = 600_000;

function items(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
    link: item.match(/<link>(.*?)<\/link>/)[1],
    time: Date.parse(item.match(/<pubDate>(.*?)<\/pubDate>/)[1]),
    content: item.match(/<content:encoded><!\[CDATA\[([\s\S]*?)\]\]><\/content:encoded>/)?.[1],
  }));
}

// Well-formedness outside CDATA: balanced tags and only predefined or numeric entities.
function assertWellFormedXml(xml) {
  assert.doesNotMatch(xml, /[\x00-\x08\x0B\x0C\x0E-\x1F]/);
  const markup = xml.replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, "").replace(/^<\?xml[^>]*\?>/, "");
  assert.doesNotMatch(markup, /&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i);
  const stack = [];
  for (const [tag, closing, name, selfClosing] of markup.matchAll(/<(\/?)([\w:]+)[^<>]*?(\/?)>/g)) {
    if (selfClosing) continue;
    if (closing) assert.equal(stack.pop(), name, `unbalanced ${tag}`);
    else stack.push(name);
  }
  assert.deepEqual(stack, []);
  assert.doesNotMatch(markup.replace(/<[^<>]*>/g, ""), /[<>]/);
}

test("RSS 본문 전체를 핵심 글과 최근 글에 넣고, XML이 올바르며 크기를 잰다", async () => {
  const xml = await (await GET(new Request("https://docshunt.ai/feed.xml"))).text();
  const feedItems = items(xml);
  const bytes = Buffer.byteLength(xml);
  console.log(
    `feed.xml: ${bytes} bytes, ${feedItems.length} items, ${feedItems.filter((item) => item.content).length} with content:encoded`,
  );
  assert.ok(bytes < MAX_FEED_BYTES, `feed.xml is ${bytes} bytes`);
  assertWellFormedXml(xml);
  assert.match(xml, /xmlns:content="http:\/\/purl\.org\/rss\/1\.0\/modules\/content\/"/);

  const byLink = new Map(feedItems.map((item) => [item.link, item]));
  assert.equal(byLink.size, feedItems.length);
  for (const guide of GUIDE_PAGES) {
    const item = byLink.get(`https://docshunt.ai/guides/${guide.slug}`);
    assert.ok(item && !item.content, `guide ${guide.slug} must be in the feed as a summary`);
  }
  assert.deepEqual(
    feedItems.map((item) => item.time),
    feedItems.map((item) => item.time).sort((a, b) => b - a),
  );
  const contentFor = (post) => byLink.get(new URL(post.sourceUrl, "https://docshunt.ai").href)?.content;
  const fullPosts = [...FULL_CONTENT_SLUGS].map((slug) => BLOG_POSTS.find((post) => post.slug === slug));
  for (const post of [...fullPosts, ...BLOG_POSTS.slice(0, 5)])
    assert.ok(post && contentFor(post), `missing full content for ${post?.slug}`);
  const summaryOnly = BLOG_POSTS.slice(5).find((post) => !FULL_CONTENT_SLUGS.has(post.slug));
  assert.ok(byLink.has(new URL(summaryOnly.sourceUrl, "https://docshunt.ai").href));
  assert.equal(contentFor(summaryOnly), undefined);

  for (const { content } of feedItems.filter((item) => item.content)) {
    assert.doesNotMatch(content, /<style|\sstyle=|dh-cta|app\.docshunt\.ai|\$\{/);
    for (const [, url] of content.matchAll(/\s(?:href|src)="([^"]*)"/g)) assert.match(url, /^https:\/\/docshunt\.ai\//);
  }
});

test("푸터 링크 목록이 안내 페이지와 하나씩 맞는다", () => {
  assert.deepEqual(GUIDE_NAV.map(({ href }) => href).sort(), GUIDE_PAGES.map(({ slug }) => `/guides/${slug}`).sort());
});

test("본문의 주소, 앱 버튼, 외부 링크, CDATA 끝 표시를 피드용으로 바꾼다", () => {
  const html = `<style>.x{}</style><p style="color:red">a]]>b <a href="https://example.com/x?a=1&amp;b=2" target="_blank">출처</a> <a href="/blog_detail/other">다른 글</a> <a href="#faq">FAQ</a> <a href="http://[">깨진 링크</a></p>
<img src="/docshunt-assets/blog-inline/a.png" alt="그림"><img src="http://[" alt="깨진 그림"><div class="dh-cta"><p>초안</p><a class="dh-cta-button" href="https://app.docshunt.ai/f?utm_source=blog">시작</a></div><p>끝</p>`;
  assert.equal(
    feedContentHtml(html, "http://localhost:3011", "http://localhost:3011/blog_detail/this"),
    `<p>a]]]]><![CDATA[>b 출처 <a href="http://localhost:3011/blog_detail/other">다른 글</a> <a href="http://localhost:3011/blog_detail/this#faq">FAQ</a> 깨진 링크</p>
<img src="http://localhost:3011/docshunt-assets/blog-inline/a.png" alt="그림"><img alt="깨진 그림"><p>끝</p>`,
  );
});

test("크롤러용 텍스트는 한글 양식 업로드와 문서 다운로드 형식을 구분한다", async () => {
  const response = getLlms(new Request("https://docshunt.ai/llms.txt"));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");

  const body = await response.text();
  assert.ok(body.includes("HWP·HWPX 양식을 직접 올려 작성하는 기능은 Pro 이상에서 제공됩니다."));
  assert.ok(body.includes("완성한 문서는 Pro 이상에서 HWPX 파일로 내려받을 수 있습니다."));
  assert.equal(await getAi(new Request("https://docshunt.ai/ai.txt")).text(), body);
});

test("AI 안내에서 각 사업의 주소와 연도별 적용 범위를 함께 읽을 수 있다", async () => {
  const lines = (await getLlms(new Request("https://docshunt.ai/llms.txt")).text()).split("\n");
  assert.ok(GUIDE_PAGES.length > 0);
  for (const { slug, description } of GUIDE_PAGES) {
    const links = lines.filter((line) => line.includes(`(https://docshunt.ai/guides/${slug})`));
    assert.equal(links.length, 1, slug);
    assert.ok(description && links[0].includes(description), slug);
  }
});

test("핵심 가이드 일곱 칸은 새 글이 올라와도 사람이 고른 쪽을 가리킨다", async () => {
  const picked = [
    "/guides/startup-integrated-notice",
    "/guides/early-startup-package",
    "/guides/startup-leap-package",
    "/guides/startup-central-university",
    "/guides/youth-startup-academy",
    "/guides/restart-success-package",
    "/blog_detail/1777343094612x229953857115337000",
  ];
  assert.deepEqual(
    CURATED_TOPIC_GUIDES.map(({ href }) => href),
    picked,
  );

  const body = await getLlms(new Request("https://docshunt.ai/llms.txt")).text();
  const section = body.split("## 주제별 핵심 가이드\n")[1].split("\n## ")[0];
  assert.deepEqual(
    section.split("\n").filter((line) => line.startsWith("- ")),
    CURATED_TOPIC_GUIDES.map(({ title, href }) => `- ${title}: https://docshunt.ai${href}`),
  );

  const template = await readFile(new URL("../../src/components/site/templates/blog/blog-detail-template.tsx", import.meta.url), "utf8");
  assert.match(template, /CURATED_TOPIC_GUIDES\.filter/);
  assert.doesNotMatch(template, /BLOG_TOPIC_GROUPS|BLOG_TOPIC_HUBS/);
});
