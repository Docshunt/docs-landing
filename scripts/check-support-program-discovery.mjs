#!/usr/bin/env node

// Run against the production builds serving the same frozen public API snapshot.
import assert from "node:assert/strict";

const [candidate, baseline] = process.argv.slice(2);
assert.ok(candidate, "Usage: node scripts/check-support-program-discovery.mjs <candidate origin> [baseline origin]");

const site = "https://docshunt.ai";
const list = "/support-programs";
const sitemap = "/sitemap-support-programs.xml";
const pagePath = (page) => (page === 1 ? list : `${list}?page=${page}`);

async function get(origin, path, status = 200) {
  const response = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(response.status, status, path);
  return response;
}

function detailHrefs(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="(\/support-programs\/[^"?#]+)"/g)].map((match) => site + match[1]);
}

async function sitemapDetails(origin) {
  const xml = await (await get(origin, sitemap)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.ok(urls.length > 50, "Use a representative snapshot spanning multiple pages");
  assert.equal(new Set(urls).size, urls.length, "No duplicate entries in the sitemap");
  return new Set(urls);
}

function describe(sitemapUrls, depths, duplicatePlacements) {
  const discovered = [...depths.keys()].filter((url) => sitemapUrls.has(url));
  return {
    sitemapUnique: sitemapUrls.size,
    htmlUnique: depths.size,
    validHtmlUnique: discovered.length,
    missing: sitemapUrls.size - discovered.length,
    outsideSitemap: depths.size - discovered.length,
    duplicatePlacements,
    validByClickDepth: Object.fromEntries(
      Object.entries(Object.groupBy(discovered, (url) => depths.get(url))).map(([depth, urls]) => [depth, urls.length]),
    ),
  };
}

const sitemapUrls = await sitemapDetails(candidate);
const depths = new Map();
let duplicatePlacements = 0;
let path = list;
let page = 1;
const titles = new Set();

while (path) {
  assert.ok(page <= sitemapUrls.size, "Pagination must terminate");
  assert.equal(path, pagePath(page), "Follow ordinary next anchors only");
  const html = await (await get(candidate, path)).text();
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, path);
  assert.ok(!titles.has(title), "Unique titles");
  titles.add(title);
  assert.ok(html.includes(`rel="canonical" href="${site + path}"`), path);
  assert.ok(html.includes(`property="og:url" content="${site + path}"`), path);

  const links = [...new Set(detailHrefs(html))];
  const data = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .find((entry) => entry["@type"] === "ItemList");
  assert.equal(data?.url, site + path);
  assert.deepEqual(
    data.itemListElement.map((item) => [item.position, item.url]),
    links.map((url, index) => [index + 1, url]),
    "Structured data matches visible details and order",
  );
  for (const url of links) {
    if (depths.has(url)) duplicatePlacements++;
    else depths.set(url, page);
  }

  const prev = html.match(/<a\b[^>]*\bhref="([^"]+)"[^>]*\brel="prev"/)?.[1];
  assert.equal(prev, page === 1 ? undefined : pagePath(page - 1));
  path = html.match(/<a\b[^>]*\bhref="([^"]+)"[^>]*\brel="next"/)?.[1];
  assert.ok(links.length > 0 && links.length <= 50);
  if (path) assert.equal(links.length, 50);
  page++;
}

assert.deepEqual(new Set(depths.keys()), sitemapUrls, "HTML discovers exactly the sitemap's public detail URLs");
assert.equal(duplicatePlacements, 0, "Each detail is listed on one page");
await get(candidate, pagePath(page), 404);
for (const query of [
  "page=",
  "page=0",
  "page=-1",
  "page=02",
  "page=2.0",
  "page=2e0",
  "page=abc",
  "page=2&page=3",
  "page=9007199254740992",
]) {
  await get(candidate, `${list}?${query}`, 404);
}
const firstAlias = await get(candidate, `${list}?page=1&utm_source=qa&utm_term=test`, 308);
assert.equal(new URL(firstAlias.headers.get("location"), candidate).href, new URL(`${list}?utm_source=qa&utm_term=test`, candidate).href);
const attributed = await (await get(candidate, `${pagePath(2)}&utm_source=qa`)).text();
assert.ok(attributed.includes(`rel="canonical" href="${site + pagePath(2)}"`));
assert.deepEqual(new Set(detailHrefs(attributed)), new Set([...depths].filter(([, depth]) => depth === 2).map(([url]) => url)));

const urls = [...depths.keys()];
for (const url of [urls[0], urls.at(-1)]) {
  const detail = await (await get(candidate, new URL(url).pathname)).text();
  assert.ok(detail.includes(`rel="canonical" href="${url}"`));
}

const after = describe(sitemapUrls, depths, duplicatePlacements);
if (baseline) {
  const previousSitemap = await sitemapDetails(baseline);
  assert.deepEqual(previousSitemap, sitemapUrls, "Compare identical public sitemap populations");
  const first = await (await get(baseline, list)).text();
  const second = await (await get(baseline, pagePath(2))).text();
  const firstLinks = new Set(detailHrefs(first));
  assert.deepEqual(new Set(detailHrefs(second)), firstLinks, "Reproduce the first-page duplication on the baseline");
  assert.doesNotMatch(first, /<a\b[^>]*\bhref="\/support-programs\?page=2"/);
  const before = {
    ...describe(previousSitemap, new Map([...firstLinks].map((url) => [url, 1])), 0),
    duplicateLinksOnIgnoredSecondPage: firstLinks.size,
  };
  console.log(JSON.stringify({ before, after }, null, 2));
} else {
  console.log(JSON.stringify({ after }, null, 2));
}
