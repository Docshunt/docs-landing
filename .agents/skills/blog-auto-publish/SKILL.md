---
name: blog-auto-publish
description: Unattended DocsHunt blog run. Finds one timely topic from official notices, news, and content that is already performing, writes an original Korean article with the editor and writing skills, passes every check, merges its own PR, releases to production, notifies search engines and Slack, and records the run. Use only for the scheduled auto-publish task or when the maintainer asks for an automatic blog run or to pull an auto-published post.
---

# Blog Auto Publish

The maintainer asked on 2026-11-22 for the blog to publish automatically: find news, authoritative information, and content that took off, then rework it into our own article. A scheduled run (twice a day as of December 2026) follows this skill from start to finish without asking anyone.

This skill is the only place where an agent may merge its own PR and create a release without a request in the conversation (see `AGENTS.md`). Everything else in the repository rules still applies.

## Run Limits

- Publish at most **one** post per run. Google treats mass-produced, unreviewed pages as spam.
- Do not publish anything you could not verify. Stopping is always allowed. A skipped day costs nothing; a wrong date or amount on a grant post costs trust.
- Stop and skip the day when:
  - no topic passes the topic gate;
  - a fact the article depends on cannot be confirmed from an official or first-party source;
  - a required check still fails after two fix attempts;
  - CI, review threads, the release workflow, or the live check are not clean within the time limits below.
- When you skip before the merge, leave no open PR behind: close it with a short Korean comment and delete the branch. After the merge, a skip is not possible; follow the deploy-failure rule in Publish step 5.
- Never push to `main`, never force-push, never enable auto-merge, and never touch another session's branch or worktree.

## Local Paths

The run keeps private material outside this public repository.

- Run log and topic history: `/Users/laude/docshunt/blog-auto/history.md`
- Slack notifier: `/Users/laude/docshunt/blog-auto/notify_slack.py`. It reads the factory bot token and never prints it.
- Working copy: create a fresh worktree from `origin/main` at `/Users/laude/docshunt/docs-landing-blog-<YYYYMMDD-HHMM>` on the branch `blog/auto-<YYYYMMDD>-<short-slug>`. Symlink `node_modules` from `/Users/laude/docshunt/docs-landing/node_modules`, or run `npm ci` if that folder is missing.

## 1. Find the Topic

### Who we write for

The reader is a **예비창업자** or a founder **within three years of starting**: usually a sole proprietor or a small corporation, writing a first or second government-grant business plan, with no staff who handle paperwork. Every post must be useful to most of these readers, not to a small group inside them.

Read the last 30 lines of `history.md` and the `seo.mainKeyword` values of all files in `src/data/blog-posts/`. Never repeat a main keyword or a source that is already used.

### What to write: the three core pillars

The maintainer decided on 2026-12-07 that every post must sit on one of three pillars that lead straight to DocsHunt: writing a government-grant business plan, applying to a 지원사업, and 모두의 창업. In Search Console, the 모두의 창업 and business-plan posts bring most blog clicks. The tax and admin posts from 2026-11-24 to 2026-12-07 brought almost none.

Pick the pillar in this order, and record the pillar on the `history.md` line:

1. **사업계획서 작성법 (about two runs in five).** How to write one section or meet one evaluation item of a grant business plan. Examples of the kind of question, not a list to fill in:
   - how to write 문제 인식, 실현 가능성, 성장 전략, or 팀 구성;
   - how to show market size or a competitor table;
   - what evaluators score in the 예비창업패키지, 초기창업패키지, or 모두의 창업 form;
   - how to cut a plan to the page limit;
   - how to turn a written plan into a 발표평가 deck;
   - what a weak versus a strong sentence looks like, marked as an example.
2. **모두의 창업 (about one run in five, more while a round is open or a new year's plan is announced).** Its rules, stages, tracks, forms, money, mentors, and how it relates to 예비창업패키지 from 2027. Check the existing `modoo-startup-*` posts first. When the question is already covered, update that post instead of adding a competing page.
3. **지원사업 신청과 운영 (about two runs in five).** How a major program works and how to prepare for it:
   - which program fits which founder, for example 예비창업패키지, 초기창업패키지, 청년창업사관학교, 창업중심대학, TIPS, or 소상공인 정책자금;
   - eligibility traps;
   - required documents and the order to prepare them;
   - evaluation stages;
   - what happens after selection, such as 협약, 사업비 집행, and 정산;
   - the yearly calendar.
     Timely notices belong here, but only for programs many readers can apply to. Write them so they keep working after the deadline: explain how the program works and how to prepare, and put this round's dates in one clearly dated box.

**Tax, registration, and admin topics are no longer standalone posts.** Topics like 간이과세자, 부가세, 원천세, 전자세금계산서, 4대보험, 근로계약서, 상표, 특허, and 공유오피스 do not get their own page. They may appear only inside a pillar post, and only where they block an application or an expense, for example 사업자등록 timing in a 예비창업패키지 eligibility post. A candidate whose answer would be useful to a founder who never applies for a grant fails the pillar test.

### Refresh runs: improve a post before adding one

The maintainer decided on 2026-12-07 that about half of the runs improve an existing pillar post instead of adding a new one. Many 사업계획서 posts earn impressions but almost no clicks, and the 모두의 창업 posts already rank between 4 and 8. Making these posts better pays off faster than adding new pages.

Decide the run type first:

1. Read the last entries in `history.md`. If the last published entry was a new post, this run is a **refresh run**. If it was a refresh, this run writes a new post. A `SKIP` or `WEEKLY` line does not count.
2. In a refresh run, open Search Console → 실적 → 검색결과 → 페이지 for the last 28 days, filtered to `/blog_detail/`.
3. **Protect the top 10.** The 10 posts with the most clicks in that 28-day table are never refreshed. Most of them are 모두의 창업 posts, and an automatic title change could cost them their ranking. Take the list from the latest weekly report file in `/Users/laude/docshunt/blog-auto/weekly/`; if that file is missing or older than 8 days, compute it from the table you just opened. The maintainer approved this rule on 2026-12-07.
4. From the remaining posts, pick one pillar post that was not changed in the last 30 days, in this order. A post counts as changed if `history.md` has a `REFRESH` line for it, or if its `modifiedDate` (or `date`, when there is no `modifiedDate`) in its data file is within 30 days; this also skips new and hand-edited posts.
   1. posts with at least 200 impressions and a CTR under 2%;
   2. then posts with an average position between 8 and 20.

   Within each group, prefer 모두의 창업 posts until the 2027 모두의 창업 round opens, then the post with the most impressions. This preference applies only to posts outside the protected top 10.

5. If no post qualifies, or Search Console is signed out, write a new post instead. Record the reason in `history.md`.

A refresh follows the Legacy Post Rewrite rules in `.agents/skills/docshunt-blog-editor/SKILL.md`, and also:

- **Match real searches.** Open the post's own 검색어 list in Search Console. Put the query with the most impressions at the start of the title and description. For a closed notice, keep the `[지난 공고]` prefix from the Legacy Post Rewrite rules first and put the query right after it.
- **Answer first.** Rewrite the first paragraph so it answers that query directly.
- **Re-verify facts.** Check every date, amount, and rule again against an official source. Update to 2027 facts only when an official 2027 source exists; never guess next year's rules.
- **Keep the address.** Never change the slug. Set `modifiedDate` and `verification.date` to today; keep `date`.
- **Link from older posts.** Add one sentence with a link to this post in at most two related older posts, preferring the tax and admin posts from 2026-11-23 to 2026-12-07.
- **Checks.** Run every check in section 3.

Publish a refresh the same way as a new post, with these differences:

- Stage only the changed post files and any new cover.
- Commit as `fix: 블로그 <짧은 제목> 글 개선`.
- In `history.md`, start the line with `REFRESH` and add the post's 28-day clicks, impressions, CTR, and position before the change, so the weekly report can compare later.
- Write those before-change numbers down before the release. If the deploy fails, add them to the `DEPLOY_FAILED` line as `REFRESH <클릭>/<노출>/<CTR>/<순위>`. The run that finishes the post then writes the final line as `REFRESH` with those numbers, not as a new post.

Do not write a standalone post about a program that most of our readers cannot apply to: corporation-only investment or accelerator programs, programs limited to one gender, age band, region, or industry, or rounds selecting about ten companies or fewer. Such a program may appear as one example inside a broader post.

### Where to look

Collect five to eight candidates from at least three of these pools.

1. **What readers ask (demand).**
   - Naver and Google autocomplete and 연관검색어 for seed words like `사업계획서 작성법`, `사업계획서 양식`, `모두의 창업`, `예비창업패키지`, `초기창업패키지`, `정부지원사업`, `지원사업 발표평가`, `지원금 정산`.
   - Recent questions in Naver 지식iN and startup cafes, and the comments on popular YouTube videos about grants. Note the exact wording people use.
   - Search Console, `sc-domain:docshunt.ai`, on the ego-browser profile "독스헌트 업무": open 실적 → 검색어 and look for queries with many impressions and low CTR, or a position of 8–20. Read only. If the profile is signed out, write `서치콘솔: 로그아웃` in `history.md`; do not just skip it silently.
   - Naver monthly search volume (maintainer decision, 2026-11-27).
     - Run `node .agents/skills/blog-auto-publish/scripts/keyword-volume.mjs --related 30 <seed words>` to widen the list with related keywords.
     - Then run it again without `--related` on every candidate main keyword, using the phrase a reader would type. The script takes any number of keywords and queries them five at a time.
     - Drop related keywords that are off-topic for our reader, such as 알바, 상속세 or 퇴직연금.
     - The key lives outside this repository in `~/.config/docshunt/naver-searchad.env`, and the script never prints it.
     - If the script exits with `검색량 키 없음` or an API error, write `검색량: 조회 실패 (<이유>)` in `history.md` and fall back to the other demand evidence. Never ask for the key and never copy it anywhere.
     - A keyword printed as `조회 결과 없음` has unknown volume, not zero. Treat it the same way as a failed lookup: write `검색량: 조회 결과 없음 (<키워드>)` in `history.md` and judge it on the other demand evidence. Never drop it under the 100 rule.
2. **Official notices and rule changes (first-party).** K-Startup 사업공고 <https://www.k-startup.go.kr/web/contents/bizpbanc-ongoing.do>, 중소벤처기업부 보도자료 <https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=86>, 기업마당 <https://www.bizinfo.go.kr>, 정책브리핑 <https://www.korea.kr>, 소상공인시장진흥공단, 창업진흥원, 국세청 for registration and tax basics. Use them for timely notices and to verify every fact in an evergreen post.
3. **News (radar only).** Naver News or Google News from the last 3 days. A news story only tells you a topic is live; confirm every fact from the official source.
4. **Content that took off.** YouTube videos this week with many more views than the channel's usual, the reference sheets in `/Users/laude/Documents/cardnews/yt_channels/docshunt/research/`, and Naver blog or cafe posts on page one for a grant keyword. Use them for the question and the angle only. Never copy their wording, structure, or images.

Browse politely: use ego-browser read-only, wait 3–5 seconds between pages, stay under 30 pages per run, and stop at any login wall or CAPTCHA (do not solve it). Finish the TaskSpace with `finish({ keep: [] })`.

### Topic gate

Pick one candidate that passes all of these:

- **Pillar:** the main question is about writing a grant business plan, applying to or running a 지원사업, or 모두의 창업. Name the pillar.
- **Reader:** most 예비창업자 or founders within three years could use it this month.
- **Demand:** the question or its keyword shows up in autocomplete, 연관검색어, Search Console, or several real reader questions. Write down the evidence.
  - When the volume lookup worked, the main keyword should have a Naver monthly volume (PC + mobile) of **at least 100**.
  - Among candidates that pass every other gate, prefer the one with more volume.
  - A keyword under 100 can still win when Search Console shows us already earning impressions for it, or when it is a precise long-tail form of a larger keyword. Write down the reason.
  - `광고 경쟁` is how hard advertisers bid on the keyword. Treat it only as a hint.
  - Also look up near-variants that ask the **same question**, and compare only those. For example, `업종코드` (about 2,150 a month) vs `사업자등록 업종코드` (about 180), or `개인사업자 법인전환` (about 900) vs `법인전환` (about 380). Put the variant with more volume in `seo.mainKeyword` and at the start of the title, and use the others as `supportKeywords`. Never swap in a keyword about a different question just because it has more volume.
- **Search fit:** we can rank for it. A query answered only by one organization's own site, such as a single program's brand name, is a poor target.
- **Lifetime:** the page is still useful six months from now, or it is one of the large programs listed above.
- **Facts:** an official or first-party page confirms every date, amount, rule, and eligibility condition the post will state.
- **No collision:** the main keyword does not collide with an existing post or a `src/data/guides/` page. If a post collides, improve it instead; if a guide does, drop the candidate.
- **Fit:** DocsHunt can help naturally, for example by finding notices, writing or reviewing a business plan, or preparing documents.
- **Safe:** it is not about stock or crypto picks, legal or tax advice to an individual, politics, or a private person. General rules from 국세청 or a law text are fine; say where an accountant or the agency must be asked.

Record three to five candidates in `history.md` before writing. Give each one:

- its source URLs;
- its demand evidence, including the Naver monthly volume of its main keyword, for example `월 4210`;
- the reason it was picked or dropped.

Put the chosen keyword's volume in the PR notes too.

## 2. Write the Article

Follow `.agents/skills/docshunt-blog-editor/SKILL.md` in full, then `.agents/skills/blog-writing/SKILL.md` for the data file. In particular:

- **Rework, never copy.** Use facts, not sentences. Do not paraphrase a news article or creator post line by line. Build the article around the reader's task, for example who can apply, what to prepare, which sentence in the plan to fix, and by when.
- **Keep it light and human (August tone).** Aim for **2,000–2,800 characters** with short paragraphs (50–80 chars on average) and **0–1 table max**. Do not pad the post with closed past-notice tables, raw guideline-definition tables, or multi-paragraph exception dumps. Put the main answer promised by the title in the very first section. Never use `첫째/둘째/셋째`, AI self-narration (`결론부터 말씀드리면`, `이 글은 ~ 정리했습니다`, `아래 표는`), or robotic `가상 예시: ~를 가정했습니다` disclaimers in body copy.
- **Add value.** Include at least one thing the sources lack: a practical checklist from the notice attachment, a clear comparison with last year's notice, or a concrete worked example phrased naturally in prose (document assumptions in `verification.note`). Add a table only when a side-by-side comparison genuinely saves reading time, and never exceed one table.
- **Cite sources cleanly.** Collect official notice links in the bottom `참고자료` section aligned with `verification.sources` rather than scattering distracting inline links through every paragraph; keep an inline link only when the reader immediately needs to click that tool or portal. You may cite news only as "보도에 따르면" and also list it in `참고자료`.
- **Freshness.**
  - Set `date`, `modifiedDate`, and `verification.date` to today.
  - When a notice closes within 7 days, put the deadline in the first paragraph.
  - Never invent next year's dates.
- **Cover.**
  - Use the cover compositor with a new descriptive filename in `public/docshunt-assets/blog-covers/`.
  - Do not use news photos or other people's thumbnails. Use a text-free generated visual, a public document excerpt, or an owned product screenshot.
- **Title and slug.**
  - Put the reader's own search phrase at the start of the title, for example `개인사업자 법인 전환, 지원사업 신청 전에 해야 할까`. A curiosity hook is optional and comes after the phrase.
  - Keep years, months, and round numbers out of the slug unless the post is about one dated round.
  - Do not reuse a title pattern from the last five posts. Phrases such as `~보다 먼저 걸리는` and `고칠 문장 하나` are already used up.
- **Shape follows the question.** There is no fixed skeleton.
  - Before drafting, list the H2 headings of the last three auto posts. The new outline must not follow the same order or reuse their headings.
  - Answer the question directly in the first two or three sentences, before any background.
  - Then use only the parts the question needs, for example a decision table, step-by-step order, cost or timeline numbers, a worked example, common mistakes, or a short Q&A at the end with the follow-up questions people actually ask.
  - Skip the standard `확인 기준` box, `고치기 전/고친 뒤` quotes, and `맞지 않는 경우` section unless this topic really needs them.
- **Usefulness test.** Before checks, answer in the PR notes: what can a 예비창업자 or a founder within three years do after reading this that they could not do before? If the answer is "know that a notice exists", rewrite the post or pick another topic.
- **Exactly one DocsHunt CTA,** after the useful part. Never call full view, AI editing, or HWPX export free.
- **External review.** If `GEMINI_API_KEY` or `GOOGLE_API_KEY` is set, run the independent review script; otherwise do the same checklist manually and note it in the PR.

## 3. Check

Run every command from the repository root. All must pass.

1. `npm run security:scan`
2. `npm run precommit`. It includes `blog:check-copy`; a post is strict when its `modifiedDate` (or `date`) is today.
3. `node .agents/skills/seo-geo-guard/scripts/check-seo-geo.mjs` with ERROR 0
4. `npm run build`
5. Start `npm run start -- -p 3011` in the background, then:
   - Fetch the new `/blog_detail/<slug>`. It must return 200, have an absolute canonical, have exactly one H1, and have one CTA.
   - Fetch `/blog_list`.
   - Fetch `/sitemap-blog_detail.xml`; the new URL must appear in it.
   - Stop the server.
6. Visual check of the detail page at 390×844 and 1440×1000 with an available browser tool. Check that the title does not overflow, that the cover is not cut off, and that tables fit. If no browser tool is available, record the visual check as unverified in the PR.
7. Open every source link once more and confirm it supports the cited claim.

## 4. Publish

1. Run `rm -rf .omc`. Stage only the new post file, `src/data/blog-posts/index.ts`, and the new cover files, plus any data file the scaffold script changed. Commit as `feat: 블로그 <짧은 제목> 글 추가`, using the repository's commit trailer.
2. Run `npm run security:scan` again. Push the branch and open a **ready** PR (not a draft) with the Korean format from `.agents/skills/submit-pr/SKILL.md`. Also include:
   - topic sources and why this topic was chosen
   - the source ledger
   - which checks ran
   - that this is an automatic run under `blog-auto-publish`
3. Wait up to 25 minutes for `precommit-and-build` and CodeRabbit. There is no preview deployment; the local page checks in section 3 replace it. The `Vercel – …` checks fail because that account is blocked and are not required: do not wait for them, try to fix them, or count them as a failed check.
   - Fix valid review findings in a new commit; never amend.
   - For findings you decline, reply with the reason.
   - Resolve every thread.
   - If a check fails, fix it at most twice; otherwise skip the day.
4. When every required check is green and no thread is unresolved, merge with `gh pr merge <number> --merge --delete-branch`.
5. Release:
   - Decide first, so that a release never puts older code over a newer one:

     ```bash
     merge_sha=$(gh pr view <number> --json mergeCommit --jq .mergeCommit.oid)
     latest=$(gh release list --exclude-drafts --exclude-pre-releases -L 1 --json tagName --jq '.[0].tagName')
     git fetch origin main --tags
     if ! git cat-file -e "$merge_sha^{commit}" || ! git cat-file -e "$latest^{commit}"; then
       echo lookup_failed
     elif git merge-base --is-ancestor "$merge_sha" "$latest"; then
       echo included
     elif git merge-base --is-ancestor "$latest" "$merge_sha"; then
       echo release
     else
       echo diverged
     fi
     ```

   - `release`: bump the patch number of `$latest`, for example `v5.1.8` → `v5.1.9`, and run `gh release create <tag> --target "$merge_sha" --title <tag> --generate-notes`. If the tag already exists because another session released, run the decision again.
   - `included`: another session already released this post. Create no release and use `$latest` as the tag below.
   - `lookup_failed` or `diverged`: create no release. Treat it as a failed deploy with the reason `릴리스 조회 실패` or `릴리스 갈라짐` and `-` as the tag.
   - Watch the `Deploy Landing (Azure VM)` workflow run for that tag until it finishes, up to 20 minutes. If it fails, never re-run it and do not create another release in this run.
   - A post, new or refreshed, is deployed only when the newest successful production release contains its merge commit. An HTTP 200 does not prove it, because a refreshed page existed before:

     ```bash
     live=$(gh run list --workflow deploy-vm.yml --event release --status success -L 1 --json headSha --jq '.[0].headSha')
     git fetch origin main --tags
     git merge-base --is-ancestor "$merge_sha" "$live" && echo deployed
     ```

   - After a failed deploy the post stays in `main` in the state `배포 대기`; it has passed every check, so do not revert it. Append `DEPLOY_FAILED | <태그> | <슬러그> | <PR 번호> | <이유>` to `history.md`, run `notify_slack.py skipped "<태그> 배포 실패: <이유>. 글은 다음 배포 때 올라갑니다"`, clean up, and stop.
   - Start every run by checking each `DEPLOY_FAILED` post in `history.md` that has no later line for the same post. If it is deployed, finish steps 6–10 for it first. Then, if the last two entries other than `WEEKLY` and `SKIP` are still `DEPLOY_FAILED`, write nothing: notify Slack that the maintainer must look at the deploy, and stop.
   - Otherwise the run works as usual. Its release carries the waiting post too, so finish steps 6–10 for both once they are deployed.
   - If the maintainer wants the waiting post removed instead, follow Pulling a Post.
6. Live check:
   - `https://docshunt.ai/blog_detail/<slug>` returns 200 with the new title.
   - The URL appears in `https://docshunt.ai/sitemap-blog_detail.xml`.
7. Search engine notice: the `notify-indexnow` job of `deploy-vm.yml` sends every changed post, `/blog_list`, and changed `/guides` page to IndexNow, which forwards to Naver and Bing. Check that job's log, because its failure does not fail the deployment. Preview the list without sending with `node scripts/indexnow-changed-posts.mjs <previous tag> <tag> --dry-run`. The job also succeeds with only a warning when more than 50 URLs changed (nothing is sent) or a URL was not public (that URL is left out). Only if it failed, was skipped, or left this post out with a warning, confirm the post returns 200 and run `npm run indexnow:submit -- /blog_detail/<slug> /blog_list`. Send by hand only what the maintainer has approved; in an unattended run that is the posts this run publishes or finishes. Report any other unsent URL instead of sending it. A post that waited after a failed deploy is included in the next one, because the job compares with the last release that was actually deployed. Google reads the sitemap.
8. Optional Google request:
   - Only if the ego-browser profile "독스헌트 업무" is signed in to Search Console, run URL inspection for the new URL and click 색인 생성 요청.
   - Stop at any CAPTCHA or quota message.
9. Notify Slack: `python3 /Users/laude/docshunt/blog-auto/notify_slack.py published "<제목>" "<주소>" "<한 줄 요약>"`
10. Append one line to `history.md`:
    `YYYY-MM-DD | 제목 | 핵심 검색어 | 주제 출처 | PR 번호 | 태그 | 주소`
11. Remove the run's worktree with `git worktree remove`.

If the run is skipped at any point, run `notify_slack.py skipped "<이유>"`, append a `SKIP` line with the reason to `history.md`, and clean up. If a post is still `배포 대기`, name its slug, PR, and failed tag in the Slack message.

## Weekly Report (Mondays)

The maintainer asked on 2026-12-07 for a weekly report of how the blog, and especially the auto-published posts, are doing. On the first run of a Monday (KST; no `WEEKLY` line for today in `history.md`), send the report, then continue with the normal run.

1. Open Search Console, `sc-domain:docshunt.ai`, on the ego-browser profile "독스헌트 업무": 실적 → 검색결과 → 페이지, last 28 days, filtered to `/blog_detail/`, 500 rows per page. Read only.
2. Save every row as `slug<TAB>clicks<TAB>impressions<TAB>CTR<TAB>position` to `/Users/laude/docshunt/blog-auto/weekly/<YYYY-MM-DD>.tsv`. Compare it with the most recent earlier file in that folder. If there is none, this is the first report: save the snapshot and write `비교 없음 (첫 보고)` instead of each change. If that file is not from 5 to 9 days ago, for example because last week's report was skipped, name the real period in each change, such as `2주 전 대비`.
3. Write the report in Korean, with at most 20 lines:
   - the blog total: clicks, impressions, and CTR, with the change from last week;
   - the 모두의 창업 posts (`modoo-startup-*`) as one group: clicks and impressions, with the change from last week;
   - the auto-published posts as one group, taken from `history.md`: count, clicks, and impressions, with the change from last week;
   - the three posts with the most clicks;
   - every post refreshed in the last six weeks, according to `REFRESH` lines in `history.md`: its clicks and CTR before the refresh and now, and how many weeks have passed;
   - the protected top 10: the list of slugs by 28-day clicks, and each post's click change from last week;
   - the next refresh candidates: up to three pillar posts chosen with the same rules as a refresh run (protected top 10 excluded, 30-day exclusion, low CTR first, then position 8–20);
   - once refreshed posts have two to three weeks of results, one line asking the maintainer whether to shrink the protected list, for example to the top 5.
4. Send it with `python3 /Users/laude/docshunt/blog-auto/notify_slack.py weekly "<본문>"`.
5. Append `WEEKLY | <날짜> | 블로그 클릭 <n> | 자동 발행 클릭 <n>` to `history.md`.

If Search Console is signed out, send `notify_slack.py weekly "서치콘솔 로그아웃으로 이번 주 보고를 건너뜁니다"`, append `WEEKLY | <날짜> | 서치콘솔 로그아웃` to `history.md`, and continue with the normal run.

## Pulling a Post

When the maintainer asks to take down an auto-published post:

1. Open a PR that deletes that post file and removes it from `src/data/blog-posts/index.ts`. Renumber so that `blog:check-numbers` passes; if renumbering is risky, ask first.
2. Merge it and release, following steps 3–5 of Publish. Skip step 6; instead confirm that `https://docshunt.ai/blog_detail/<slug>` no longer returns 200 and that the URL no longer appears in `https://docshunt.ai/sitemap-blog_detail.xml`.
3. Notify search engines that the page is gone with `npm run indexnow:submit -- /blog_detail/<slug> /blog_list`.
4. Run `notify_slack.py pulled`, and record a `PULLED` line in `history.md`.

## Report

End the run with a short Korean report covering:

- the title and the live URL, or why the run was skipped
- the PR link and the release tag
- the topic sources
- anything left unverified
