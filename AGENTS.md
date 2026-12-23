# Docs Landing Agent Guide

공통 Docshunt 정책(승인, 배포, PR 템플릿, 작업 기록)은 `Docshunt/docs-local-template`의 `AGENTS.md`에 있다. 이 세션에 그 파일이 읽히지 않았으면(이 저장소의 `.git`에서 탐색을 멈추는 도구 포함) PR·병합·배포·workflow 실행·유료 호출 전에 읽는다: `gh api repos/Docshunt/docs-local-template/contents/AGENTS.md -H 'Accept: application/vnd.github.raw'`. 읽을 수 없으면 그 작업을 멈추고 알린다. 두 지침이 다르면 더 엄격한 쪽을 따른다. 예외는 아래 Git and PR Rules에 적힌 블로그 자동 발행뿐이다.

이 레포는 Docshunt public landing/blog를 운영하는 Next.js 앱이다. 검색엔진, AI 검색/GEO, 공유 미리보기, 정적 자산 이름, 반응형 화면 품질이 제품 표면이다.

## Scope

이 파일은 레포 전체에 적용된다. 더 깊은 `AGENTS.md`가 생기면 해당 디렉터리 규칙이 우선한다.

## Product Surfaces

- Landing: `/`
- Blog list: `/blog_list`
- Blog detail: `/blog_detail/[slug]`
- SEO/GEO endpoints: `/robots.txt`, `/sitemap.xml`, `/sitemap-index.xml`, `/sitemap-blog_list.xml`, `/sitemap-blog_detail.xml`, `/sitemap-support-programs.xml`, `/llms.txt`, `/ai.txt`
- 요금: `/pricing`. 가격·전환 시각을 바꿀 때는 `src/components/pricing/master-plan-schedule.ts`와 docs-front 안내, backend 청구 금액을 함께 맞춘다.
- 공고·안내: `/support-programs`, `/guides/[slug]`
- Static assets: `public/docshunt-assets/**`

## Repository Commands

- Install: `npm ci`
- Lint and type-check: `npm run validate`
- Precommit verification: `npm run precommit`
- Format check: `npm run format:check`
- Build: `npm run build`
- Sensitive-info scan: `npm run security:scan`
- Production smoke: `npm run start -- -p 3011`
- Dev server: `npm run dev -- -p 3001`

`npm run build` is required before PR handoff. It verifies static page generation and route handlers.

## Skill Routing

- PR 준비/게시: `.agents/skills/submit-pr/SKILL.md`
- 랜딩·블로그 화면, route, page, template, 디자인 시스템 컴포넌트, 정적 자산 변경: `.agents/skills/docshunt-page-architecture/SKILL.md` (검증은 아래 Required Verification)
- 새 페이지, 기존 페이지, route, metadata, sitemap, robots, llms.txt, ai.txt, redirect 변경의 SEO/GEO 영향 감지: `.agents/skills/seo-geo-guard/SKILL.md`
- 한국어 블로그 주제·키워드·후킹 제목·자연스러운 본문·사실검증·대표 이미지 제작·외부 문장 검수: `.agents/skills/docshunt-blog-editor/SKILL.md`
- 블로그 글 작성/수정/가져오기 및 post 단위 데이터 관리: `.agents/skills/blog-writing/SKILL.md`
- 노션 수정본·사진 순서·작성자·반응형 제목을 블로그에 동기화하고 검수·PR 게시: `.agents/skills/notion-blog-publishing/SKILL.md`
- 카드뉴스 PPTX·PDF·이미지를 블로그 글로 변환: `.agents/skills/cardnews-blog-writing/SKILL.md`
- 매일 예약 실행되는 블로그 자동 발행(주제 찾기 → 작성 → 검사 → 병합·릴리스 → 알림)과 자동 발행 글 내리기: `.agents/skills/blog-auto-publish/SKILL.md`

Codex-compatible skill discovery is exposed through `.codex/skills` when the symlink is present.

## SEO and GEO Rules

- Use `src/seo/metadata.ts` as the source of truth for shared titles, descriptions, URLs, OG image, verification tokens, JSON-LD helpers, and crawler-facing constants.
- Canonical and `og:url` values must be absolute `https://docshunt.ai/...` URLs, never relative paths or localhost URLs.
- Keep Bubble-era SEO assets unless there is an explicit product decision to replace them.
- When blog slugs or blog data change, verify `sitemap-blog_detail.xml` still emits all intended blog detail URLs.
- If adding AI-search documentation, update `/llms.txt` and `/ai.txt` together.
- When adding or editing a page, run the SEO/GEO guard skill and record whether metadata, sitemap, JSON-LD, robots, llms.txt, and ai.txt are affected.

## Blog and Design Rules

- Preserve the current editorial landing style: dark hero, bold Korean headline rhythm, large visual product screenshots, compact CTA copy, and blog typography. Do not turn it into a generic marketing template, and use existing CSS patterns in `src/app/globals.css` before adding new ones.
- Blog list/detail pages must continue to render locally through Next.js.
- Blog post metadata lives one file per post under `src/data/blog-posts/`; do not add new post objects directly to `src/data/docshunt-blogs.ts`.
- For blog content changes, keep title, description, slug, source URL, hero image, JSON-LD, and sitemap behavior aligned.

## Static Asset Rules

- Do not add generic filenames like `asset-01.png` for new assets.
- Use descriptive lowercase kebab-case names that describe the image purpose, for example `hero-step-business-info-desktop.png`.
- When renaming assets, update `public/docshunt-assets/manifest.json` and any source references in the same change.
- Before deleting or renaming an asset, run `rg "<filename>" .` and verify there are no stale references.

## Required Verification

For any PR that changes landing, blog, SEO/GEO, styles, or public assets:

1. `npm run check` (runs `security:scan`, `precommit`, and `build` once each)
2. `node .agents/skills/seo-geo-guard/scripts/check-seo-geo.mjs` when pages, routes, metadata, redirects, blog data, or crawler endpoints change; `npm run blog:check-copy` (also part of `precommit`) when blog posts change
3. Visual E2E with the `ego-browser` skill (ego-lite). The changed pages, `/`, `/blog_list`, and one `/blog_detail/[slug]` must render readable content with no horizontal overflow or text overlap, and referenced local assets must return 200. Do not commit screenshots. Viewports:
   - mobile: `390x844`
   - tablet: `768x1024`
   - desktop: `1440x1000`
4. Curl smoke for the changed SEO/GEO endpoints listed in Product Surfaces.

PR notes must include which checks ran, the verified routes/viewports, and the preview deployment URL. If ego-browser is unavailable in the active environment, record the visual E2E as unverified rather than adding or modifying a Playwright spec as a substitute.

## Precommit and CI Rules

- `.githooks/pre-commit` runs `npm run precommit`.
- `npm run precommit` must run type-check, lint, and format check.
- `npm run check` must include `npm run security:scan`.
- CI must test the pre-commit hook itself before build.
- If a file is intentionally excluded from Prettier, record the reason in `.prettierignore`.

## Git and PR Rules

- Never push directly to `main`.
- Never force-push.
- Because this is a public repository, run `npm run security:scan` and review the result before every push.
- Do not push if the sensitive-info scan reports `.env`, private key material, API tokens, credentialed URLs, DB URLs, local cache, or private production data.
- Coding agents merge a PR into `main` only when the maintainer explicitly asks for that PR to be merged in the current conversation. Never merge on your own initiative, and never enable auto-merge.
- Exception (maintainer decision, 2026-11-22: "블로그 자동 발행은 병합까지 실행해"): a run that follows `.agents/skills/blog-auto-publish/SKILL.md` may merge its own single-post PR and create the next `v*` release without a request in the conversation, but only after every check and condition in that skill passes. It never enables auto-merge and never merges any other PR.
- Before merging, confirm required checks pass, every review thread is resolved, and the preview deployment, SEO/GEO impact, and rollout risk are summarized for the maintainer. Merge with `gh pr merge` only; never push to `main` or merge locally.
- GitHub branch protection for `main` must keep force-push disabled, require `precommit-and-build`, and require conversation resolution before merge.
- If required checks fail or any PR review thread/comment remains unresolved, the PR must not be merged.
- Stage only the intended files; do not use `git add -A` in mixed worktrees.
- Draft PRs are preferred unless the user explicitly asks for ready review.
- Commit messages should follow the recent history while using Korean Conventional Commit style by default, for example `chore: 랜딩 PR 제출 규칙 정렬`.
- PR titles should use the same Korean Conventional Commit style, for example `feat: 랜딩 SEO/GEO 메타데이터 보강`.
- PR body must use the Docshunt Korean QA format from `.agents/skills/submit-pr/SKILL.md`, with the sections `변경 사항`, `QA`, `검증`, and `배포·롤백`.
- PR notes should describe user-visible behavior, changed scope, verification evidence, risks, and follow-up work, not only implementation details.
