#!/usr/bin/env node
// 운영 배포 뒤, 바로 앞에 배포된 릴리스 이후 바뀐 블로그 글과 안내(/guides) 주소를 IndexNow로 알린다.
// 사용: node scripts/indexnow-changed-posts.mjs <이전 ref> <현재 ref> [--dry-run]
//   배포 작업에서는 이전 ref 대신 --runs=<배포 실행 목록 JSON>을 준다. --dry-run은 보내지 않고 목록만 보여 준다.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SITE_ORIGIN = "https://docshunt.ai";
const MAX_PAGES = 50;
/** 서버가 작아 한 번에 다섯 쪽씩만 확인한다. 50쪽이 모두 5초를 넘겨도 50초에 끝난다. */
const CHECKS_AT_ONCE = 5;
const git = (...args) => execFileSync("git", ["-c", "core.quotePath=false", ...args], { encoding: "utf8", maxBuffer: 2 ** 26 });

/** 이 실행 바로 앞에 배포에 성공한 릴리스 태그. 더 나중 릴리스가 이미 배포를 시도했다면 옛 태그로 되돌리는 중이므로 없다. */
export function previousReleaseTag(runs, runId) {
  const current = runs.find(({ id }) => String(id) === String(runId));
  const others = runs.filter((run) => run !== current && ["success", "failure"].includes(run.conclusion));
  if (!current || others.some((run) => run.created_at > current.created_at)) return undefined;
  const deployed = others.filter((run) => run.conclusion === "success");
  return deployed.sort((a, b) => b.run_started_at.localeCompare(a.run_started_at))[0]?.head_branch;
}

/** `git diff --name-status` 결과에서 공개 주소를 만든다. 번호만 바꾼 글(R100)과 slug가 없는 파일은 빼고, 안내 예시 파일은 같은 이름의 안내로 친다. */
export function changedPaths(diff, readSource) {
  const paths = diff.split("\n").flatMap((line) => {
    const [status, ...files] = line.split("\t");
    const file = files.at(-1)?.replace("/guides/examples/", "/guides/");
    if (!file?.endsWith(".ts") || status === "R100") return [];
    const slug = readSource(file).match(/^ {2}slug: "([^"]+)"/m)?.[1];
    return slug ? [`${file.startsWith("src/data/guides/") ? "/guides" : "/blog_detail"}/${slug}`] : [];
  });
  return [...new Set(paths.some((path) => path.startsWith("/blog_detail/")) ? [...paths, "/blog_list"] : paths)];
}

/** 지금 200이고 검색에 막아 두지 않은 주소인지 본다. 다른 주소로 넘기는 것도 뺀다. */
export async function isPublic(path, fetchPage = fetch) {
  try {
    const response = await fetchPage(new URL(path, SITE_ORIGIN), { redirect: "manual", signal: AbortSignal.timeout(5_000) });
    return response.status === 200 && !/<meta name="robots" content="[^"]*noindex/.test(await response.text());
  } catch {
    return false;
  }
}

async function main([from, to, flag]) {
  if (!from || !to) throw new Error("Usage: node scripts/indexnow-changed-posts.mjs <from-ref | --runs=file> <to-ref> [--dry-run]");
  const skip = (reason) => console.log(`::warning::IndexNow를 보내지 않았습니다. ${reason}`);
  const runsFile = from.match(/^--runs=(.+)/)?.[1];
  const base = runsFile ? previousReleaseTag(JSON.parse(readFileSync(runsFile, "utf8")).workflow_runs, process.env.GITHUB_RUN_ID) : from;
  if (!base) return skip("바로 앞에 배포된 릴리스가 없거나, 옛 태그를 다시 배포했습니다.");
  try {
    git("merge-base", "--is-ancestor", base, to);
  } catch {
    return skip(`${base}가 없거나 ${to}보다 앞선 버전이 아닙니다.`);
  }

  const diff = git("diff", "--name-status", "--diff-filter=d", "-M", base, to, "--", "src/data/blog-posts", "src/data/guides");
  const paths = changedPaths(diff, (file) => git("show", `${to}:${file}`));
  if (paths.length > MAX_PAGES) {
    skip(`${base} 이후 바뀐 주소가 ${paths.length}개로 너무 많습니다.`);
    if (flag !== "--dry-run") return;
  }
  const live = [];
  for (let i = 0; i < paths.length; i += CHECKS_AT_ONCE) {
    const batch = paths.slice(i, i + CHECKS_AT_ONCE);
    const results = await Promise.all(batch.map((path) => isPublic(path)));
    live.push(...batch.filter((_, index) => results[index]));
  }
  for (const path of paths) if (!live.includes(path)) console.log(`::warning::지금 공개되어 있지 않아 뺐습니다: ${path}`);
  console.log(`${base} → ${to} IndexNow 대상 ${live.length}개\n${live.join("\n")}`);
  if (flag === "--dry-run" || !live.some((path) => path !== "/blog_list")) return;
  execFileSync("node", ["scripts/submit-indexnow.mjs", ...live], { stdio: "inherit", timeout: 30_000 });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
