import assert from "node:assert/strict";
import test from "node:test";

const origin = process.env.GUIDE_TEST_ORIGIN ?? "http://127.0.0.1:4417";
const site = "https://docshunt.ai";
const hubPath = "/guides/startup-integrated-notice";
const modooPost = "/blog_detail/modoo-startup-3-2027-changes";

const guides = [
  ["early-startup-package", "176019"],
  ["startup-leap-package", "176065"],
  ["startup-central-university", "176503"],
  ["youth-startup-academy", "176107"],
];

async function page(path) {
  const response = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

function section(html, id) {
  const match = html.match(new RegExp(`<section aria-labelledby="${id}">([\\s\\S]*?)</section>`));
  assert.ok(match, `Missing server-rendered section #${id}`);
  return match[1];
}

function anchorHrefs(html) {
  return [...html.matchAll(/<a\b[^>]* href="([^"]+)"/g)].map(([, href]) => href.replaceAll("&amp;", "&"));
}

function requireLink(body, href) {
  assert.ok(anchorHrefs(body).includes(href), href);
}

function htmlText(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
}

function noticeUrl(id) {
  return `https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=${id}`;
}

test("the server HTML connects the six preparation paths to the correct form and example", async () => {
  const html = await page(hubPath);
  const choices = section(html, "choose");
  for (const [slug, noticeId] of guides) {
    const path = `/guides/${slug}`;
    const example = slug === "startup-central-university" ? "#full-example" : "#evidence";
    for (const href of [path, `${path}#form`, path + example]) requireLink(choices, href);
    const detail = await page(path);
    requireLink(section(detail, "form"), noticeUrl(noticeId));
    requireLink(section(detail, "evidence"), noticeUrl(noticeId));
  }

  const preStartup = section(html, "pre-startup-form");
  const modoo = section(html, "modoo-form");
  for (const [id, body, noticeId] of [
    ["pre-startup-form", preStartup, "176458"],
    ["modoo-form", modoo, "178952"],
  ]) {
    requireLink(choices, `${hubPath}#${id}`);
    requireLink(body, noticeUrl(noticeId));
  }
  assert.ok(!anchorHrefs(preStartup).includes(noticeUrl("178952")));
  assert.ok(!anchorHrefs(modoo).includes(noticeUrl("176458")));
  requireLink(modoo, modooPost);
  assert.ok((await page(modooPost)).includes(`<link rel="canonical" href="${site}${modooPost}"`));
});

test("each comparison row renders its summary before separately named links", async () => {
  const choices = section(await page(hubPath), "choose");
  const expected = new Map([
    ["예비창업패키지", [`${hubPath}#pre-startup-form`, noticeUrl("176458")]],
    ["모두의 창업", [`${hubPath}#modoo-form`, noticeUrl("178952")]],
    ["초기창업패키지 일반형", ["early-startup-package"]],
    ["청년창업사관학교 기본과정", ["youth-startup-academy"]],
    ["창업도약패키지 일반형", ["startup-leap-package"]],
    [
      "창업중심대학",
      ["/guides/startup-central-university", "/guides/startup-central-university#form", "/guides/startup-central-university#full-example"],
    ],
  ]);

  const rows = [...choices.matchAll(/<li>([\s\S]*?)<\/li>/g)];
  assert.equal(rows.length, expected.size);
  for (const [, row] of rows) {
    const markup = row.replaceAll("<!-- -->", "");
    const summary = markup.match(/^<div[^>]*><strong>([^<]+)<\/strong>[^<]+<\/div>/);
    assert.ok(summary, "The program name and eligibility precede its links");
    const name = summary[1];
    const pathList = expected.get(name);
    assert.ok(pathList, name);
    expected.delete(name);

    const actions = [
      ...row
        .replaceAll("<!-- -->", "")
        .slice(summary[0].length)
        .matchAll(/<a\b([^>]*)>([^<]+)<\/a>/g),
    ];
    assert.deepEqual(
      anchorHrefs(row),
      pathList.length === 1 ? ["", "#form", "#evidence"].map((suffix) => `/guides/${pathList[0]}${suffix}`) : pathList,
    );
    assert.equal(actions.length, anchorHrefs(row).length);
    for (const [, attrs, label] of actions) assert.ok(attrs.includes(`aria-label="${name} ${label}"`), `${name}: ${label}`);
    assert.equal(new Set(actions.map(([, , label]) => label)).size, actions.length);
  }
  assert.equal(expected.size, 0);
});

test("priority examples keep their proof and official form together in server HTML", async () => {
  for (const [slug, noticeId, proof] of [
    ["early-startup-package", "176019", "기판 설계 견적서"],
    ["youth-startup-academy", "176107", "팝업 정산서"],
  ]) {
    const html = await page(`/guides/${slug}`);
    const shortcuts = html.match(/<nav class="guide-shortcuts"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(shortcuts, slug);
    // 올해 공고(#2027)와 준비 목록(#checklist)만 예시보다 앞에 올 수 있다.
    const [firstExample] = anchorHrefs(shortcuts[1]).filter((href) => !["#2027", "#checklist"].includes(href));
    assert.equal(firstExample, "#evidence", slug);
    const definitionList = section(html, "evidence").match(/<dl>([\s\S]*?)<\/dl>/);
    assert.ok(definitionList, slug);
    const entries = [...definitionList[1].matchAll(/<dt>[^<]+<\/dt><dd>([\s\S]*?)<\/dd>/g)].map(([, value]) => value);
    assert.equal(entries.length, 4, slug);
    assert.ok(entries[2].includes(proof), slug);
    assert.deepEqual(anchorHrefs(entries[3]), [noticeUrl(noticeId)], slug);
  }
});

test("the existing search URLs and visible Article and FAQ data agree in the server HTML", async () => {
  for (const path of [hubPath, ...guides.map(([slug]) => `/guides/${slug}`)]) {
    const html = await page(path);
    const url = site + path;
    const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, data]) => JSON.parse(data));
    const article = jsonLd.find((data) => data["@type"] === "Article");
    const faq = jsonLd.find((data) => data["@type"] === "FAQPage");
    assert.equal(article.url, url);
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}"`));
    assert.ok(html.includes(`<h1>${htmlText(article.headline)}</h1>`));
    assert.ok(html.includes(`<meta name="description" content="${htmlText(article.description)}"`));
    const visibleFaq = section(html, "faq");
    assert.ok(faq.mainEntity.length > 0);
    for (const { name, acceptedAnswer } of faq.mainEntity) {
      assert.ok(visibleFaq.includes(`<h3>${htmlText(name)}</h3><p>${htmlText(acceptedAnswer.text)}</p>`), name);
    }
  }
});
