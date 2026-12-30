import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { changedPaths, isPublic, previousReleaseTag } from "../indexnow-changed-posts.mjs";

const SCRIPT = fileURLToPath(new URL("../indexnow-changed-posts.mjs", import.meta.url));
// 커밋 훅은 GIT_DIR 같은 값을 물려준다. 지우지 않으면 임시 폴더가 아니라 이 저장소에 커밋한다.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith("GIT_")));
const run = (id, conclusion, startedAt = id) => ({
  id,
  head_branch: `v${id}`,
  conclusion,
  created_at: `2026-12-30T0${id}:00:00Z`,
  run_started_at: `2026-12-30T0${startedAt}:00:00Z`,
});

test("바로 앞에 배포에 성공한 릴리스와 비교한다", () => {
  assert.equal(previousReleaseTag([run(3, null), run(2, "success"), run(1, "success")], "3"), "v2");
  assert.equal(previousReleaseTag([run(3, null), run(2, "failure"), run(1, "success")], 3), "v1");
  // 1로 되돌린 뒤 3을 배포하면 1과 비교한다.
  assert.equal(previousReleaseTag([run(4, null), run(2, "success"), run(1, "success", 3)], 4), "v1");
  // 다음 릴리스가 아직 기다리거나 취소됐으면 되돌리기가 아니다.
  assert.equal(previousReleaseTag([run(4, "cancelled"), run(3, null), run(2, null), run(1, "success")], 2), "v1");
});

test("옛 태그를 다시 배포하거나 앞선 배포를 모르면 비교하지 않는다", () => {
  assert.equal(previousReleaseTag([run(3, "success"), run(2, null, 4), run(1, "success")], 2), undefined);
  assert.equal(previousReleaseTag([run(3, "failure"), run(2, null, 4), run(1, "success")], 2), undefined);
  assert.equal(previousReleaseTag([run(3, null)], 3), undefined);
  assert.equal(previousReleaseTag([run(2, "success")], 3), undefined);
});

test("바뀐 글과 안내만 주소로 바꾼다", () => {
  const sources = {
    "src/data/blog-posts/00001-글.ts": '  slug: "post-1",\n',
    "src/data/blog-posts/00003-새-번호.ts": '  slug: "post-3",\n',
    "src/data/guides/voucher.ts": '  slug: "voucher",\n  related: [{\n    slug: "other" }],',
    "src/data/guides/index.ts": "export const GUIDE_PAGES = [];",
  };
  const diff = [
    "M\tsrc/data/blog-posts/00001-글.ts",
    "R100\tsrc/data/blog-posts/00004-글.ts\tsrc/data/blog-posts/00005-글.ts",
    "R090\tsrc/data/blog-posts/00002-옛-번호.ts\tsrc/data/blog-posts/00003-새-번호.ts",
    "M\tsrc/data/guides/voucher.ts",
    "M\tsrc/data/guides/examples/voucher.ts",
    "M\tsrc/data/guides/index.ts",
    "A\tsrc/data/guides/note.md",
    "",
  ].join("\n");
  assert.deepEqual(
    changedPaths(diff, (file) => sources[file]),
    ["/blog_detail/post-1", "/blog_detail/post-3", "/guides/voucher", "/blog_list"],
  );
  assert.deepEqual(changedPaths("", String), []);
});

test("200이고 검색에 막지 않은 주소만 공개로 본다", async () => {
  const answer = (status, body = "") => isPublic("/guides/a", async () => new Response(body, { status }));
  assert.equal(await answer(200), true);
  assert.equal(await answer(404), false);
  assert.equal(await answer(308), false);
  assert.equal(await answer(200, '<meta name="robots" content="noindex, nofollow"/>'), false);
  assert.equal(await isPublic("/guides/a", () => Promise.reject(new Error("timeout"))), false);
});

/** 임시 저장소에서 스크립트를 끝까지 돌린다. 공개 확인과 전송은 가짜라서 외부에 접속하지 않는다. */
function sandbox(t) {
  const cwd = mkdtempSync(join(tmpdir(), "indexnow-"));
  t.after(() => rmSync(cwd, { recursive: true }));
  const write = (file, text) => {
    mkdirSync(dirname(join(cwd, file)), { recursive: true });
    writeFileSync(join(cwd, file), text);
  };
  const git = (...args) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd, env });
  const release = (tag) => {
    git("add", "src");
    git("commit", "-q", "-m", tag);
    git("tag", tag);
  };
  const post = (i, text = "") => write(`src/data/blog-posts/${i}.ts`, `  slug: "post-${i}",\n${text}`);
  git("init", "-q");
  post(0);
  release("v1");
  for (let i = 1; i <= 51; i += 1) post(i);
  release("v2");
  post(1, "고침");
  post(2, "고침");
  write("src/data/guides/voucher.ts", '  slug: "voucher",\n');
  release("v3");
  // post-2만 404로 답한다.
  write("fake-fetch.mjs", 'globalThis.fetch = async (url) => new Response("", { status: url.pathname.endsWith("/post-2") ? 404 : 200 });');
  write("scripts/submit-indexnow.mjs", 'console.log("가짜 전송 " + process.argv.slice(2).join(" "));');
  return (...args) => execFileSync("node", ["--import", "./fake-fetch.mjs", SCRIPT, ...args], { cwd, env, encoding: "utf8" });
}

test("공개가 확인된 주소만 보내고, --dry-run이면 목록만 보여 준다", (t) => {
  const output = sandbox(t);
  const list = /대상 3개\n\/blog_detail\/post-1\n\/guides\/voucher\n\/blog_list\n/;
  const sent = output("v2", "v3");
  assert.match(sent, list);
  assert.match(sent, /^::warning::.*뺐습니다: \/blog_detail\/post-2$/m);
  assert.match(sent, /^가짜 전송 \/blog_detail\/post-1 \/guides\/voucher \/blog_list$/m);
  const preview = output("v2", "v3", "--dry-run");
  assert.match(preview, list);
  assert.doesNotMatch(preview, /가짜 전송/);
});

test("바뀐 주소가 50개를 넘거나 기준 태그가 없거나 앞뒤가 바뀌면 경고 한 줄만 남기고 보내지 않는다", (t) => {
  const output = sandbox(t);
  assert.match(output("v1", "v2"), /^::warning::.*52개로 너무 많습니다\.\n$/);
  assert.match(output("v0", "v2"), /^::warning::.*v0가 없거나.*\n$/);
  assert.match(output("v2", "v1"), /^::warning::.*앞선 버전이 아닙니다\.\n$/);
  // 목록 보기는 50개를 넘어도 다 보여 준다.
  const preview = output("v1", "v2", "--dry-run");
  assert.match(preview, /대상 51개/);
  assert.doesNotMatch(preview, /가짜 전송/);
});
