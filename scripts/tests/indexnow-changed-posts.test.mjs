import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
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

test("바뀐 주소가 50개를 넘거나 기준 태그가 없거나 앞뒤가 바뀌면 경고만 남긴다", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "indexnow-"));
  t.after(() => rmSync(cwd, { recursive: true }));
  const git = (...args) =>
    execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd, env });
  const posts = join(cwd, "src/data/blog-posts");
  mkdirSync(posts, { recursive: true });
  git("init", "-q");
  git("commit", "-q", "--allow-empty", "-m", "1");
  git("tag", "v1");
  for (let i = 0; i < 51; i += 1) writeFileSync(join(posts, `${i}.ts`), `  slug: "post-${i}",\n`);
  git("add", ".");
  git("commit", "-q", "-m", "2");
  git("tag", "v2");
  const output = (...args) => execFileSync("node", [SCRIPT, ...args], { cwd, env, encoding: "utf8" });
  // 이 폴더에는 보내는 스크립트가 없어, 보내려고 하면 오류로 끝난다.
  assert.match(output("v1", "v2"), /^::warning::.*52개로 너무 많습니다/);
  assert.match(output("v0", "v2"), /^::warning::.*v0가 없거나/);
  assert.match(output("v2", "v1"), /^::warning::.*앞선 버전이 아닙니다/);
});
