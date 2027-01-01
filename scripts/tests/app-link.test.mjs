import assert from "node:assert/strict";
import test from "node:test";

const { isAppLink } = await import("../../src/seo/metadata.ts");

const SITE = "https://docshunt.ai";
const OLD_APP = "https://app.docshunt.ai";

test("with two addresses every app link counts, as before", () => {
  assert.equal(isAppLink(new URL(`${OLD_APP}/d`), OLD_APP, SITE), true);
  assert.equal(isAppLink(new URL(`${OLD_APP}/`), OLD_APP, SITE), true);
  assert.equal(isAppLink(new URL(`${SITE}/match`), OLD_APP, SITE), false);
});

test("on one address the landing's own links are not app links", () => {
  for (const path of ["/d", "/start?notice=1", "/f/template", "/?login=1", "/?utm_source=a&login=1"]) {
    assert.equal(isAppLink(new URL(path, SITE), SITE, SITE), true, path);
  }
  for (const path of ["/", "/match", "/companies", "/support-programs/1", "/?login=10", "/blog_list"]) {
    assert.equal(isAppLink(new URL(path, SITE), SITE, SITE), false, path);
  }
});
