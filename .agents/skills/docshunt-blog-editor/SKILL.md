---
name: docshunt-blog-editor
description: Create, rewrite, review, and validate Korean DocsHunt SEO blog posts in a natural human editorial voice. Use for DocsHunt topic selection, converting overseas startup insights and card-news research into Korean articles, truthful curiosity-driven titles, keyword planning, full-draft writing, line-by-line anti-AI cleanup, fact checking, meta descriptions, hero-image copy and composition, external language review, and publication-ready editorial QA in the docs-landing repository.
---

# DocsHunt Blog Editor

Write as a practitioner sitting next to a founder with the business-plan file open. Do not produce a generic AI explainer, lecture, or product brochure.

Read [references/editorial-style.md](references/editorial-style.md) before drafting or rewriting an article. Read [references/seasonal-keywords.md](references/seasonal-keywords.md) when choosing a topic, a main keyword, or which legacy post to rewrite next. Read [references/overseas-source-search.md](references/overseas-source-search.md) whenever an overseas insight or card-news source is part of topic selection. Read [references/visual-production.md](references/visual-production.md) when creating or changing a cover or body image.

## Repository Integration

1. Read the repository `AGENTS.md` and these complementary skills:
   - `.agents/skills/blog-writing/SKILL.md` for post files and data integration
   - `.agents/skills/seo-geo-guard/SKILL.md` for crawler-facing checks
   - `.agents/skills/submit-pr/SKILL.md` only when the user requests a commit, push, or PR
2. Inspect `git status -sb`, the current branch, recent accepted posts, and the user's newest wording. Preserve unrelated changes.
3. Use `origin/main` as the base for new publishable work. Never push directly to `main`. Merge only when the maintainer asks for that PR in this conversation, with `gh pr merge`.
4. Scaffold new posts with `.agents/skills/blog-writing/scripts/create-blog-post.mjs`.
5. Store one post per file under `src/data/blog-posts/` and register it through `src/data/blog-posts/index.ts`.
6. Treat the actual Next.js route as the final preview. Old Bubble pages and standalone draft HTML are reference material only.

## Portable Setup

This skill must work from a fresh clone without relying on a developer's home directory or global Codex files.

1. Enter the fresh clone's repository root, use Node.js 24 or newer, and run `npm ci`.
2. From the repository root, run `npm run blog:editor:check` before the first article on a machine. If Chromium is missing, run `npx playwright install chromium` and repeat the check.
3. Run documented commands from the repository root. The bundled scripts resolve their input and output arguments against that root instead of a developer home directory.
4. The human-language pass, SEO rules, factuality checks, deterministic cover composition, and Next.js QA are repository capabilities.
5. Gemini review is optional and requires a locally configured `GEMINI_API_KEY` or `GOOGLE_API_KEY`. Never commit that value. When unavailable, perform the same checklist manually and record that external review was skipped.
6. GPT image generation is an optional Codex tool capability rather than a package dependency. When unavailable, use an owned product screenshot, a public document excerpt, or a licensed text-free image; the deterministic compositor must still add the Korean title.

Do not copy a key, browser binary, global skill, generated test artifact, or absolute workstation path into the repository to make a check pass.

## Editorial Workflow

1. Define one search intent, one main keyword, and two to four supporting keywords.
2. Identify one concrete reader problem. Prefer an actual sentence, screen, document, number, date, or public case over a general definition.
3. When the topic comes from an overseas source or card-news research, follow Source-led articles below before drafting.
4. Research unstable facts and statistics from primary sources. Separate confirmed facts, interpretation, hypothetical examples, and product claims.
5. Choose the article shape that fits the evidence:
   - sentence repair: weak sentence → missing evidence → example → revised sentence
   - case story: concrete scene → contradiction → lesson → reader application
   - task guide: obstacle → smallest useful action → example → next action
6. Draft the article before optimizing keyword placement.
7. Run the human-language pass and delete repeated conclusions, filler transitions, symmetrical section padding, and abstract advice.
8. Run a separate title pass. Start with the phrase the reader actually searches; add one defensible risk, mistake, loss, or unanswered question only when it fits. Do not reveal the complete answer in the title.
9. Check the title, first 100 visible characters, headings, description, source links, CTA, and cover copy as one editorial unit.
10. For a substantial new post or batch rewrite, request an independent review from an available external model only after removing personal, customer, and confidential data and explicitly authorizing the transfer. Ask only for concrete context, naturalness, repetition, and factuality problems. Apply suggestions selectively.
11. Render the real blog list and detail routes on mobile, tablet, and desktop before handoff.

## Legacy Post Rewrite

Many posts dated 2025.08–2026.03 were drafted with a general-purpose model and imported from Bubble. Rewrite them instead of patching single words.

1. List candidates with `npm run blog:check-copy -- --backlog`. Prioritize by [references/seasonal-keywords.md](references/seasonal-keywords.md), then by the number of findings.
2. Keep `slug`, `sourceUrl`, `date`, `page`, `index`, and the category placement. Changing a legacy URL loses its search history.
3. Re-plan the post: one search intent, one main keyword, supporting keywords in `seo`, and an approved `author`.
4. Re-verify every date, amount, eligibility rule, and evaluation item against the official notice and its attachment, not a news summary. Download the notice attachment (HWPX, PDF) when the notice page shows only an image.
5. When the notice window has closed:
   - start the description with `[지난 공고]`
   - put a `dh-note` box titled `지난 공고 안내` at the top of the body with the closing date and where to check the next notice
   - keep the facts in past tense and do not invent next year's dates
6. Remove unverifiable first-person stories, customer numbers, and performance claims. If the founder may want to keep one, list it in the PR notes and ask instead of guessing.
7. Rebuild the body as `contentHtml` with the shared `.dh-seo-post` blocks, keep plain `paragraphs` as fallback, and keep exactly one CTA, apart from the top-button exception in `.agents/skills/blog-writing/SKILL.md`.
8. Update `modifiedDate` and `verification.date` to the rewrite date. This also opts the post into the strict copy check.
9. If the cover pixels carry an outdated or retracted claim (for example `공고 오픈` after the deadline, or a removed number), make a new cover with the compositor and a new descriptive filename. Leave the old Bubble-mapped file in place.
10. Record the before/after title, description, and removed claims in the PR notes.

## Source-led articles

Only when the brief asks for an overseas insight or card-news source, follow `references/overseas-source-search.md` from the search through the draft: its source ledger, article structure, and gate apply on top of this file. Otherwise skip it.

## Evidence per section

- Make every section answer a different question. Cut a section that has no source, concrete scene, example, document, number, or next decision.
- Before handoff, open every linked URL and confirm that its title and domain match the cited source and that it supports the cited claim. If a Korean date, amount, eligibility rule, or program fact cannot be verified from a Korean official or first-party URL, remove the precise claim or label it as unverified.

## Human-Language Pass

Read every sentence as a reader encountering the topic for the first time, targeting the light, founder-friendly pacing of the August 2026 posts (`00086`, `00077`, `00099`, `00103`).

- Replace abstract advice with who did what, when, and with what evidence.
- Use polite Korean without sounding like a report, advertisement, or lecture.
- Keep paragraphs short and scannable (1–3 sentences, 50–80 chars on average) and aim for 2,000–2,800 chars total instead of dumping every exception from the notice.
- Put the core answer promised by the title in the first section; do not bury it behind background context or past notices.
- Keep tables to **0–1 max** per post and avoid stiff `첫째/둘째/셋째` lists or long chains of `<strong>항목:</strong> 설명` bullets.
- Remove AI meta-narration (`결론부터 말씀드리면`, `이 글은 ~ 정리했습니다`, `아래 표는`, `가상 예시: ~를 가정했습니다`) and any sentence that merely repeats the previous conclusion.
- Make subjects, pronouns, causes, and contrasts explicit when the context is not obvious.
- Never invent first-person experience, customer interviews, numbers, selection results, or evaluator behavior.
- Do not claim a phrase causes rejection without an authoritative rule or documented case.
- Do not turn overseas advice into a Korean generalization. Distinguish the source's observation, a Korean fact, DocsHunt's interpretation, and an illustrative example naturally in prose (and record example scope in `verification.note`).
- Replace translated slogans and imported jargon with the Korean reader's actual document, workflow, customer, or constraint.
- Prefer a concrete repair over telling the reader only to check, consider, or improve something.
- Read questionable wording aloud. Rewrite anything that needs a second explanation.

## Title Rules

Keep title rules minimal so headlines sound like a real founder speaking, not an SEO template:

- Write a natural, conversational Korean title the way a founder actually asks or searches (short 15–30 char titles are welcome; never stretch a title to pad length).
- Include the main keyword naturally so the topic and search intent are immediately clear.
- Avoid unsupported guarantees such as `이것만 하면 합격`, automatic rejection, or fixed ranking claims.

## SEO and Evidence

- Use the main keyword naturally in the title, opening, and meta description.
- Write for the searcher's question, not a target keyword count.
- Keep the description within 70–160 Korean characters and state the problem, intended reader, and practical outcome concisely.
- Keep body paragraphs clean and readable: collect official source links in the bottom `참고자료` section and keep `verification.sources` aligned with them, rather than scattering distracting inline links through every paragraph.
- Introduce illustrative examples naturally in prose (`예를 들어 ~라고 해 보겠습니다`) without repeating robotic `가상 예시:` or `가상의 금액이며 시세가 아닙니다` disclaimers; document example assumptions in `verification.note` and never mix them with product claims.
- Mention DocsHunt only after the useful part, with exactly one primary CTA (apart from the top-button exception in `.agents/skills/blog-writing/SKILL.md`). A Free account can draft one notice form and read its opening; full view, AI editing, and HWPX need Pro.

## Independent Review

When a Gemini API key is already available, run:

```bash
node .agents/skills/docshunt-blog-editor/scripts/review-draft-with-gemini.mjs \
  --post-file src/data/blog-posts/<post-file>.ts \
  --artifact test-results/blog-reviews/<slug>-gemini.md \
  --allow-external-review \
  --task "게시 전 사람다운 한국어, 문맥, 반복, 과장 여부를 검수한다."
```

The flag confirms that the editor has removed personal, customer, and confidential data and authorizes sending the full draft to Google Gemini. The script accepts `GEMINI_API_KEY` or `GOOGLE_API_KEY`, never prints the key, stores no full prompt copy, and limits review artifacts to the ignored `test-results` directory. If neither key is available, continue with the manual editorial pass and disclose that external review was skipped. Treat the output as evidence, not authority.

## Visual Production

- Use a 1200×750 hero and a 384×240 list image.
- Keep only the title and one relevant visual subject on the cover; no logo or brand.
- Generate text-free visual material, then add Korean copy with the deterministic cover compositor. Do not rely on image generation to spell Korean correctly.
- Never stretch a source image. Crop it with `object-fit: cover` behavior.
- Prefer real screenshots, document excerpts, sentence comparisons, or simple explanatory diagrams when they prove the article.
- Mask personal or confidential data before publication.

See [references/visual-production.md](references/visual-production.md) for the prompt and composition process.

## Editorial Gate

Do not call a draft publish-ready until all are true:

- The title reads naturally and makes no false promise.
- The opening gives the reader a concrete reason to continue.
- The article solves one problem without repeating itself.
- At least one concrete example or verified source supports the advice.
- Every factual source link has been opened and supports the cited claim; unverified Korean dates, amounts, eligibility rules, and program facts are omitted or clearly labeled.
- The prose does not rely on generic AI phrases, meta-commentary, `첫째/둘째` enumerations, or excessive tables (max 1 table), and `npm run blog:check-copy` reports no error and no unread warning for the post.
- A closed notice is marked as `[지난 공고]` in the description and in the opening note box.
- The CTA follows naturally and appears once, apart from the top-button exception in `.agents/skills/blog-writing/SKILL.md`.
- Hero pixels, visible title, metadata, and article intent agree.

After this editorial gate passes, hand the post to `.agents/skills/blog-writing/SKILL.md` for data integration and publication QA. That skill and the repository-wide landing, SEO/GEO, and submit-PR skills own security checks, builds, route smoke, and responsive screenshots.

Do not publish, push, deploy, or post externally unless the user explicitly requests it. The scheduled run under `.agents/skills/blog-auto-publish/SKILL.md` counts as that request.
