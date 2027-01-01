# DocsHunt Editorial Style

## Editorial Concept

Write as the person sitting next to a founder with the business-plan file open. The article is a working note, not a dictionary entry, lecture, or product brochure.

The reader should feel:

- The writer has looked at real business-plan wording.
- The writer says exactly what is weak and how to repair it.
- Useful information comes before DocsHunt promotion.
- The article respects uncertainty instead of promising selection.

## Accepted Article Patterns

### Case-led article

The Juicero article works because it opens with a specific product, price, technology, investment, and failure. It lets the reader reach the lesson through the story before applying it to problem definition.

1. Show a recognizable scene with concrete facts.
2. Reveal the contradiction.
3. Ask what problem actually existed.
4. Apply one lesson to the reader's business plan.

### Sentence-repair article

The first TAM·SAM·SOM article worked because it began with the weak sentence `국내 시장은 10조 원 규모입니다`, named what was missing, calculated a labeled hypothetical example, and showed the revised sentence.

1. Quote the sentence the reader is likely to have written.
2. Point to the missing customer, price, period, or evidence.
3. Show a calculation or document-based example.
4. Rewrite the sentence using the same evidence.

## Preferred Voice

- Polite but direct: `이 문장만으로는 어떤 고객을 위한 서비스인지 알기 어렵습니다.`
- Specific: `온라인 판매자 12명을 인터뷰했고 8명이 수기로 정리했습니다.`
- Natural framing for examples: `예를 들어 4개월 안에 2,000만 원으로 시제품을 만든다고 해 보겠습니다.` (avoid robotic disclaimers like `가상 예시: ~를 가정했습니다` or `가상의 금액이며 시세가 아닙니다` in body copy; record example scope in `verification.note`).
- Practical: `제출 전에는 숫자 옆에 조사 기관과 기준 연도를 적어보세요.`
- Varied rhythm: keep most paragraphs to 1–3 short sentences (50–80 Korean chars) so mobile readers can scan effortlessly; use a short single-line paragraph when it earns emphasis.

## Readability and Structure (August Tone Baseline)

Follow the lighter, founder-friendly rhythm of the August 2026 posts (info style: `00086`, `00077`; crisp pacing: `00099`, `00103`) rather than dense encyclopedic notice summaries:

- **Target length:** aim for **2,000–2,800 characters (spaces included)** per blog post. Cut secondary edge-case clauses and link the official notice in `참고자료` instead of reciting every exception in the body.
- **Paragraph breathing room:** target **50–80 characters (spaces included) per paragraph** on average; break up any paragraph approaching 200 characters.
- **Answer the title first:** put the core answer promised in the title in the very first section, before background or pre-application context.
- **Tables (0–1 max):** default to **0 tables** and never exceed **1 table** in a blog post. Do not use tables for closed prior notices, simple budget-item definitions, or hypothetical budget breakdowns—write them as short paragraphs or concise subheadings instead.
- **Avoid brick lists:** do not stack more than 5 `<strong>항목명:</strong> 설명` list items in one post or use `첫째/둘째/셋째` enumerations. Split dense multi-sentence items into short `h3`/bold subheadings with breathing room.
- **Keep caveats once at the end:** do not repeat "2026년 공고 기준이며 2027년은 바뀔 수 있습니다" across multiple sections; put one brief closing line (or `.dh-note`) at the bottom and full scope in `verification.note`.

## Expressions to Remove

- `이번 글에서는 알아보겠습니다`, `그 길부터 보겠습니다`
- `이번 업데이트의 핵심입니다`
- `한눈에 보기 쉽게 정리했습니다`
- AI meta-commentary and self-narration: `결론부터 말씀드리면`, `이 글은 ~ 정리했습니다`, `이 페이지는`, `아래 표는`, `추린 것입니다`
- Robotic hypothetical disclaimers in body prose: `가상 예시:`, `가상의 숫자`, `가상의 금액`, `계산 방식을 보여주기 위한`
- Stiff report-style ordinals: `첫째,`, `둘째,`, `셋째,`
- `단단한 뼈대`, `완벽한 출발점`, `확실한 베이스캠프`
- Unsupported `혁신적인`, `획기적인`, `시장 선도`
- Repeated `중요합니다`, `필수입니다`, `할 수 있습니다`
- Empty transitions such as `그렇다면`, `이제`, `결국` when they add no logic
- Fake urgency such as `무조건`, `안 하면 손해`, `바로 탈락`
- Awkward tests such as `어느 사업계획서에나 들어갈 문장` without explaining the missing evidence
- Emoji anywhere in the title, description, or body, including numbered keycaps such as `1️⃣` and section markers such as `📌`, `✅`, `💡`
- Listicle hype from the Bubble era: `총정리`, `꿀팁`, `필승`, `필독`, `완벽 가이드`, `종결`, `놓치지 마세요`
- Unsupported performance numbers such as `합격률 200%`, `가능성을 2배 높이는`, `비용 80% 절감`, unless a cited source states that exact number
- Invented or unverifiable first-person claims such as `5년 전 블로그 하나로 합격했습니다`; keep a founder's story only when the founder confirmed it for publication

`npm run blog:check-copy` enforces copy rules for posts dated on or after `2026.11.20` and readability/anti-AI structure rules (`too-many-tables`, `ai-ordinal-list`, `ai-meta-copy`, plus warnings for `wall-of-text`, `overlong-post`, and `bold-colon-spam`) for posts dated on or after `2027.01.01` (`modifiedDate`, or `date` when no modification date exists). Context-dependent words such as `완벽한` and `무조건` fail in titles and descriptions but only warn in the body, because a body sentence can quote or negate them. Read every warning; do not rephrase around the checker without fixing the underlying sentence. When a cited source states the exact number (for example a quoted 합격률), wrap only that quoted number in an element with `data-claim-verified`, such as `<q data-claim-verified>합격률 80%</q>`, and keep the source link next to it. Mark it once in `contentHtml`; the checker also exempts the identical words in `paragraphs`. Unverified numbers must still fail.

## Human Review Questions

Ask these line by line:

1. Would a founder understand this on the first read?
2. Is this a claim, an observation, or a plan? Is that distinction visible?
3. What concrete noun or record supports the sentence?
4. Does the next sentence advance the argument or repeat it?
5. Is this how a Korean practitioner would actually say it aloud?
6. Is the heading specific enough to predict the following paragraph?

Delete or rewrite the sentence when the answer is unclear.

## Hook Boundary

Defensible hooks create a question:

- `GPT 사업계획서, 그대로 제출하면 왜 티가 날까요?`
- `사업계획서 20장, 심사위원이 전부 읽을까요?`
- `정부지원금 1억 원을 받았는데 회사 통장에 돈이 없는 이유`

Unsupported hooks assert an outcome the article cannot prove:

- `이 문장 하나 때문에 무조건 탈락합니다`
- `이것만 따라 하면 지원사업에 합격합니다`
- `네이버 블로그 지수 1위 만드는 법`

## Repeatable Editing Method

1. **Reader pass:** Read every line without relying on the writer's intent.
2. **Hook pass:** Put one truthful risk, loss, mistake, or open question in the title.
3. **Context pass:** Make subjects, causes, and references explicit.
4. **Compression pass:** Remove repeated conclusions and advice that changes no action.
5. **Independent pass:** Ask an external model to identify only concrete unnatural, ambiguous, repetitive, or unsupported lines.
6. **Editor decision:** Check each suggestion against the article and sources. Reject generic rewrites.
7. **SEO pass:** Recheck keyword, title, opening, description, headings, and source links after the human edit.
8. **Visual pass:** Render the cover and article on desktop and mobile.

Request external feedback in this shape: `exact problem line / why it is unclear / one natural replacement`. Cap the result so the reviewer does not manufacture stylistic churn.
