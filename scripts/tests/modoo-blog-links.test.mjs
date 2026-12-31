import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

register("./src-alias-loader.mjs", import.meta.url);

const { BLOG_POSTS, findBlogPost } = await import("../../src/data/docshunt-blogs.ts");
const { articleJsonLd } = await import("../../src/seo/metadata.ts");
const { GET: getBlogSitemap } = await import("../../src/app/(crawler)/(blog)/sitemap-blog_detail.xml/route.ts");

const forms = await import("../../src/data/app-forms.ts");

const hub = "modoo-startup-3-2027-changes";
const priorPosts = ["modoo-startup-business-plan-form-difference", "modoo-startup-2-application-writing-guide"];
// 여기 없는 글의 양식 버튼은 모두의 창업 2차 신청 양식으로 간다.
const otherForms = {
  "modoo-startup-activity-fund-eligible-expenses": forms.MODOO_ROUND1_FORM_URL,
  "modoo-startup-withdrawal-track-difference": forms.MODOO_ROUND1_FORM_URL,
  "modoo-startup-item-change-after-selection": forms.MODOO_ROUND1_FORM_URL,
  "modoo-startup-business-registration-during-round": forms.MODOO_ROUND1_FORM_URL,
  "modoo-startup-outsourcing-advance-payment-limit": forms.MODOO_ROUND1_FORM_URL,
  "1783933805576x494076817525278100": forms.EARLY_STARTUP_FORM_URL,
  "restart-vs-early-startup-package": forms.RESTART_SUCCESS_FORM_URL,
};
// 끝 버튼에 더해 글 위쪽에도 같은 양식으로 가는 버튼을 둔 글.
const topButtonPosts = ["1777343094612x229953857115337000", hub, "modoo-startup-2-application-writing-guide"];
const detailPath = (slug) => "/blog_detail/" + slug;
const ctasIn = (post) => post.contentHtml?.match(/<div class="dh-cta(?: dh-cta--top)?">[\s\S]*?<\/div>/g) ?? [];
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

test("양식 버튼은 글 끝에 하나이고, 지난 공고 양식으로 바로 열리며 이전 버튼과 유입 값이 다르다", () => {
  const formPosts = BLOG_POSTS.filter((post) => post.contentHtml?.includes("utm_content=blog_form_cta"));
  for (const slug of [hub, ...priorPosts, ...Object.keys(otherForms)]) assert.ok(formPosts.includes(findBlogPost(slug)), slug);

  for (const post of formPosts) {
    const cta = ctasIn(post).filter((box) => !box.includes("utm_content=blog_form_top"));
    assert.equal(cta.length, 1, post.slug);
    assert.ok(cta[0].includes(">지난 공고 양식으로 "), post.slug);
    assert.doesNotMatch(cta[0], /무료|Free|undefined/, post.slug);
    // 버튼 위는 휴대폰에서 두 줄 안에 드는 한 문장, 요금 안내는 버튼 아래에 둔다.
    assert.match(cta[0], /<p class="dh-cta-lead">[^<.]{1,36}\.<\/p>\s*<a class="dh-cta-button"/, post.slug);
    assert.ok(cta[0].includes(`</a>\n    <p class="guide-cta-note">${forms.FORM_DRAFT_NOTE}</p>`), post.slug);

    const links = bodyLinks(post);
    const appLinks = links.filter((href) => href.startsWith("https://app.docshunt.ai/") && !href.includes("utm_content=blog_form_top"));
    assert.equal(appLinks.length, 1, post.slug);
    const form = otherForms[post.slug] ?? forms.MODOO_APPLICATION_FORM_URL;
    assert.equal(appLinks[0], `${form}&utm_source=blog&utm_medium=owned&utm_campaign=${post.slug}&utm_content=blog_form_cta`);
    assert.ok(!links.includes("/") && !links.includes("https://docshunt.ai/"), post.slug);
  }
});

test("위쪽 버튼은 정한 글에만 있고, 끝 버튼과 같은 양식으로 가며 유입 값과 글자로 끝 버튼과 나뉜다", () => {
  const withTop = BLOG_POSTS.filter((post) => post.contentHtml?.includes("utm_content=blog_form_top"));
  assert.deepEqual(withTop.map(({ slug }) => slug).sort(), topButtonPosts.toSorted());

  for (const post of withTop) {
    const ctas = ctasIn(post);
    assert.equal(ctas.length, 2, post.slug);
    assert.ok(ctas[0].startsWith('<div class="dh-cta dh-cta--top">') && ctas[1].startsWith('<div class="dh-cta">'), post.slug);
    assert.ok(ctas[0].includes(`<p class="guide-cta-note">${forms.FORM_DRAFT_NOTE}</p>`), post.slug);
    assert.doesNotMatch(ctas[0], /무료|Free|undefined/, post.slug);
    const [top, end] = ctas.map((box) => {
      const [, href, label] = box.match(/<a class="dh-cta-button" href="([^"]+)"[^>]*>([^<]+)<\/a>/);
      return { url: new URL(href.replaceAll("&amp;", "&")), label };
    });
    assert.notEqual(top.label, end.label);
    assert.notEqual(end.url.searchParams.get("utm_content"), "blog_form_top");
    // 유입 값에서 자리 이름만 다르다.
    end.url.searchParams.set("utm_content", "blog_form_top");
    assert.equal(top.url.toString(), end.url.toString(), post.slug);
  }
});

test("참여자와 멘토기관의 공고 원문이 각각 본문과 검색 인용에 연결된다", () => {
  const post = findBlogPost(hub);
  const urls = bodyLinks(post);
  const citation = articleJsonLd(post).citation;

  for (const [host, key, noticeId] of [
    ["www.mss.go.kr", "bcIdx", "1070586"],
    ["www.k-startup.go.kr", "pbancSn", "180030"],
  ]) {
    const source = urls.find(
      (href) => URL.canParse(href) && new URL(href).host === host && new URL(href).searchParams.get(key) === noticeId,
    );
    assert.ok(source, noticeId);
    assert.ok(citation.includes(source), noticeId);
  }
});

test("지난 모집을 찾아온 분은 2027년에 낼 곳으로 잇고, 이미 선정된 분의 글은 잇지 않는다", async () => {
  const { writingLinkForPost } = await import("../../src/data/guides/blog-links.ts");
  const { findGuidePage } = await import("../../src/data/guides/index.ts");

  const next = writingLinkForPost("modoo-startup-deadline-track-check");
  assert.deepEqual(next, { href: detailPath(hub), label: `다음 모집 안내: ${findBlogPost(hub).title}` });
  assert.equal(writingLinkForPost(hub), undefined);
  for (const slug of priorPosts) assert.equal(writingLinkForPost(slug), undefined, `${slug}: 본문에서 이미 잇는다`);

  const section = findGuidePage("startup-integrated-notice").sections.find(({ id }) => id === "pre-startup");
  const preStartup = { href: "/guides/startup-integrated-notice#pre-startup", label: section.heading };
  for (const slug of ["modoo-startup-2-pre-startup-package-status", "2026d6023", "2026qa-4"])
    assert.deepEqual(writingLinkForPost(slug), preStartup, slug);

  for (const slug of [
    "modoo-startup-activity-fund-eligible-expenses",
    "modoo-startup-withdrawal-track-difference",
    "modoo-social-venture-league-eligibility",
    "modoo-startup-mentor-registration-role",
    "pre-startup-package-payroll-family-restriction",
    "pre-startup-package-review-objection-six-days",
  ])
    assert.equal(writingLinkForPost(slug), undefined, slug);
});

test("2027 글은 제목에 3기를 쓰고, 공식 이름이 아니라는 것을 본문에서 알린다", () => {
  const post = findBlogPost(hub);
  assert.equal(post.title, "2027년 모두의 창업(3기) 참여자 모집 일정");
  assert.equal(post.contentHtml.match(/‘3기’는 공식 이름이 아니/g)?.length, 1);
});
