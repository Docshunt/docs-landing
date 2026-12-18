import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

register("./src-alias-loader.mjs", import.meta.url);

const { findBlogPost } = await import("../../src/data/docshunt-blogs.ts");
const { articleJsonLd } = await import("../../src/seo/metadata.ts");
const { GET: getBlogSitemap } = await import("../../src/app/(crawler)/(blog)/sitemap-blog_detail.xml/route.ts");

const hub = "modoo-startup-3-2027-changes";
const priorPosts = ["modoo-startup-business-plan-form-difference", "modoo-startup-2-application-writing-guide"];
const detailPath = (slug) => "/blog_detail/" + slug;
const bodyLinks = (post) => [...post.contentHtml.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href.replaceAll("&amp;", "&"));

test("모두의 창업 3개 검색 URL을 유지하고 지난 글과 대표 안내를 서로 찾아갈 수 있다", async () => {
  const origin = "https://docshunt.ai";
  const sitemap = await getBlogSitemap(new Request(origin + "/sitemap-blog_detail.xml")).text();
  const hubLinks = bodyLinks(findBlogPost(hub));

  for (const slug of priorPosts) {
    assert.ok(hubLinks.includes(detailPath(slug)));
    assert.ok(bodyLinks(findBlogPost(slug)).includes(detailPath(hub)));
  }

  for (const slug of [hub, ...priorPosts]) {
    const canonical = origin + detailPath(slug);
    const post = findBlogPost(slug);
    assert.equal(post.sourceUrl, canonical);
    assert.equal(articleJsonLd(post).url, canonical);
    assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"));
  }
});

test("모두의 창업 글의 본문 버튼은 기존 캠페인 값으로 기본 사업계획서에 바로 연결된다", () => {
  for (const slug of [hub, ...priorPosts]) {
    const links = bodyLinks(findBlogPost(slug));
    const appLinks = links.filter((href) => href.startsWith("https://app.docshunt.ai/"));
    assert.equal(appLinks.length, 1, slug);
    const url = new URL(appLinks[0]);
    assert.equal(url.pathname, "/business-plan");
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      utm_source: "blog",
      utm_medium: "owned",
      utm_campaign: slug,
      utm_content: "blog_cta",
    });
    assert.ok(!links.includes("/") && !links.includes("https://docshunt.ai/"), slug);
  }
});

test("참여자와 멘토기관의 공고 원문이 각각 본문과 검색 인용에 연결된다", () => {
  const post = findBlogPost(hub);
  const urls = bodyLinks(post);
  const citation = articleJsonLd(post).citation;

  for (const noticeId of ["1070586", "1073396"]) {
    const source = urls.find((href) => href.startsWith("https://www.mss.go.kr/") && new URL(href).searchParams.get("bcIdx") === noticeId);
    assert.ok(source, noticeId);
    assert.ok(citation.includes(source), noticeId);
  }
});
