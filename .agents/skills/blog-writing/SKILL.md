---
name: blog-writing
description: Use when creating, editing, importing, or reviewing docs-landing blog posts, including posts built from overseas startup insights or card-news research. Guides one-file-per-post data, SEO metadata, sitemap/GEO alignment, content HTML, recommendations, and QA.
---

# Blog Writing Skill

For a new Korean SEO article, substantial rewrite, title/hook review, anti-AI language pass, fact-checking, or cover production, read `.agents/skills/docshunt-blog-editor/SKILL.md` before this skill. `docshunt-blog-editor` owns editorial quality and visual direction; this skill owns the repository data model, rendering integration, and publication QA.

Use this skill for any `docs-landing` blog work:

- creating a new blog post
- editing an existing post title, description, date, images, slug, or body
- importing Bubble blog content
- editing `src/data/blog-posts/*.ts`
- editing `src/data/docshunt-blog*`
- adding inline blog screenshots or recommendation cards
- changing blog list/detail rendering

## Data Model

Each blog post owns one file under:

```text
src/data/blog-posts/00001-내용을-설명하는-제목.ts
```

Filename rules:

- Prefix with a five-digit stable creation number: `00001`, `00002`, ...
- Keep prefixes contiguous from `00001` through the current post count; never skip a number or reuse a prefix.
- Follow the number with a short Korean or English description derived from the title.
- Use hyphens, not spaces.
- Keep the filename meaningful even when the legacy slug is numeric or percent-encoded.
- Do not name new files only by Bubble numeric slug.

Required export pattern:

```ts
import type { BlogPost } from "./types";

export const postNN = {
  page: 1,
  index: 1,
  slug: "example-slug",
  sourceUrl: "https://docshunt.ai/blog_detail/example-slug",
  title: "제목",
  description: "검색 결과와 공유 미리보기에 들어갈 설명",
  seo: { mainKeyword: "제목과 설명에 넣을 말", supportKeywords: ["둘에서", "네 개"], searchIntent: "독자의 질문" },
  date: "2026.07.06",
  modifiedDate: "2026.07.23",
  verification: {
    date: "2026.07.23",
    note: "공식 공고를 기준으로 확인한 내용입니다.",
    sources: [{ label: "공식 공고", url: "https://..." }],
  },
  image: "https://...",
  heroImage: "https://...",
  paragraphs: ["본문 문단"],
  contentHtml: `<div class="dh-seo-post">...</div>`,
} satisfies BlogPost;
```

`src/data/blog-posts/index.ts` is the aggregate. Blog list, blog detail, sitemap, and JSON-LD read from `BLOG_POSTS`.

Category rules:

- `src/data/blog-posts/types.ts` is the source of truth for the allowed `BLOG_CATEGORIES` ids.
- Every post slug must have exactly one `BLOG_POST_PLACEMENTS` entry in `src/data/blog-posts/index.ts`.
- A placement must use an existing category id; `featuredSection`, `featuredRank`, and `featuredLabel` are optional.
- New posts must be assigned a category when they are created. Do not leave a post uncategorized or add a one-off category only for a single article.
- If a genuinely new topic is needed, add the category definition, at least one placement, list navigation/copy, and category QA together.

Run `npm run blog:check-numbers` before adding a post. It fails when filenames are missing from the sequence or when `index.ts` imports a missing post. Repair an existing gap before creating another post; do not let the generator advance past a gap.

The same check also fails when a post has no category, uses an unknown category, a mapping points to a missing post, or a declared category has no posts.

Do not put new post objects directly into `src/data/docshunt-blogs.ts`; that file is a compatibility facade only.

## Creation Flow

1. Choose a stable slug.
   - Prefer lowercase kebab-case English slugs for new posts.
   - Keep old Bubble slugs only when preserving an existing URL.
2. Scaffold the post file and index entry:
   ```bash
   node .agents/skills/blog-writing/scripts/create-blog-post.mjs \
     --slug example-slug \
     --title "검색 친화적인 제목" \
     --category business-plan-writing \
     --main-keyword "제목에 들어간 검색어" \
     --support-keywords "보조 검색어 1,보조 검색어 2" \
     --search-intent "독자가 알고 싶은 것"
   ```
   The generator updates the post import, source order, and category placement together.
3. Complete the generated one-file post. Keep new rich HTML in `contentHtml`; `src/data/docshunt-blog-content.ts` is a legacy compatibility store only.
4. Set `sourceUrl` to `https://docshunt.ai/blog_detail/<slug>`.
5. Ensure `title`, `description`, `date`, `image`, and `heroImage` are complete.
   - Set `modifiedDate` when the body changes, and always with `verification` (the SEO guard requires it).
6. Put plain fallback copy in `paragraphs`.
7. Select an editorial pattern from [references/editorial-patterns.md](references/editorial-patterns.md) and keep only the blocks the article needs.
8. Recommendation cards use the linked post's own title and list image.
9. Use the article's approved author value, defaulting to `독스헌트 마케팅팀` only when none is provided. Keep the visible author, JSON-LD author, and `/about#editorial-policy` link aligned; preserve an explicit `독스헌트` request exactly.
10. Confirm the post is mapped to an appropriate `BLOG_CATEGORIES` group through `BLOG_POST_PLACEMENTS`.

`BLOG_POSTS` sorts by `date`, newest first; source order only breaks ties. Put a new post at the top of `BLOG_POST_SOURCE`. The `page` and `index` values are overwritten, so do not hand-edit them. Renumbering is reserved for repairing a repository-wide filename gap and must include the post export, index import, and every paired cover asset reference in the same change.

## SEO/GEO Checklist

For every blog post change:

- `slug` and `sourceUrl` must match.
- `description` must be unique and useful for search snippets.
- `heroImage` should be suitable for article OG/social preview.
- `seo.mainKeyword` must appear verbatim in both `title` and `description`.
- `/blog_detail/[slug]` must be generated through `generateStaticParams`.
- `/sitemap-blog_detail.xml` must include the post URL.
- Blog JSON-LD must receive the new post through `blogListJsonLd` and `articleJsonLd`.
- Visible author, JSON-LD author, and `/about#editorial-policy` must identify the same editorial team.
- Keep exactly one primary Docshunt CTA near the end of each post. When rich HTML already contains `.dh-cta-button`, do not render the generic detail-page CTA again.
  - Exception: a post listed in `topButtonPosts` of `scripts/tests/modoo-blog-links.test.mjs` also has one `dh-cta dh-cta--top` button near the top, because its end button comes too late on a phone. It opens the same form as the end button, uses `utm_content=blog_form_top`, and keeps the `FORM_DRAFT_NOTE` line. Do not remove it as a duplicate. Add one to another post only when the maintainer asks; auto-published posts keep one CTA.
- Give every inline content image a descriptive `alt` attribute.
- Do not let imported legacy HTML inject global `body`, heading, paragraph, or link styles. Legacy posts must use the shared `.dh-seo-post-legacy` CSS boundary.
- Every post must be reachable through a crawlable `<a href>` from blog pagination or a contextual internal link.
- Time-sensitive verification sources shown on the page must match JSON-LD `citation`.

- Title length: up to 60 characters (short, natural titles are welcome; over 60 fails the copy check).
- Description length: 70–160 characters (under 70 or over 160 fails the copy check).

Run:

```bash
npm run blog:check-numbers
npm run blog:check-copy
node .agents/skills/seo-geo-guard/scripts/check-seo-geo.mjs
```

`blog:check-copy` fails strict posts (dated on or after `2026.11.20`) on emoji, banned AI phrases, unsupported performance numbers, out-of-range title/description length, and duplicate descriptions. For posts dated on or after `2027.01.01`, it also enforces readability and anti-AI structure rules: max 1 `<table>` (`too-many-tables`), no `첫째/둘째/셋째` (`ai-ordinal-list`), no AI meta/disclaimer copy (`ai-meta-copy`), plus warnings on wall-of-text paragraphs (`wall-of-text`), posts over 3,500 chars (`overlong-post`), and repetitive `<strong>...</strong>:` lists (`bold-colon-spam`). Legacy posts are reported with `--backlog` and do not block unrelated work. In every post, legacy included, it fails `[app-link]` when a link goes to `${APP_URL}/f`; use `${APP_URL}/f/template`, which opens the notice list without a login wall. `--backlog` also lists time-sensitive posts verified over 180 days ago or titled as still open.

## Writing Guidelines

- Write for Korean founders preparing government support applications.
- For overseas-insight or card-news-source topics, read `.agents/skills/docshunt-blog-editor/references/overseas-source-search.md`, search its listed platforms, select one real source, and complete its source ledger and Korean evidence bridge before writing the post data.
- Keep the title concrete and search-friendly.
- The first paragraph should state the problem clearly.
- Use headings that match actual search intent.
- Put a direct answer in the first two or three sentences.
- For practical guides, lead with the core answer promised by the title, keep paragraphs short (50–80 chars on average, 2,000–2,800 chars total), and use at most **one** table only when side-by-side comparison genuinely helps.
- For source-led posts, build a complete argument rather than a short source summary: show the source case's sequence and limitation, connect it to Korean evidence, include one worked example, and state when the advice does not apply. One overseas anchor plus one or two supporting sources is enough.
- Include a practical next step or Docshunt CTA when appropriate.
- Do not invent policy dates, program names, funding amounts, or eligibility rules. Verify current facts before writing time-sensitive public guidance.
- Keep body copy uncluttered: collect official program and law links in the bottom `참고자료` section aligned with `verification.sources`, and avoid scattering unnecessary mid-article links that pull readers away from the flow.
- For time-sensitive support-program posts, state the verification date, distinguish confirmed notice facts from prior-year references and Docshunt guidance, and remind readers to check the final official notice.
- After a notice closes, prefix the description with `[지난 공고]`, add a `지난 공고 안내` note box at the top of the body, and replace any cover that still says the notice is open. Follow the legacy rewrite steps in `.agents/skills/docshunt-blog-editor/SKILL.md`.
- Check numerical or deadline claims in the title, description, body, CTA, and image pixels together. Do not leave a corrected claim in an old cover image.
- Product-approved campaign copy and illustrative D-day UI may remain when explicitly recorded as product decisions; do not silently reinterpret them as current public notices.
- Keep article-specific CSS out of new post files unless the shared `.dh-seo-post` blocks cannot express a required layout.
- Treat the patterns as a starting structure, not mandatory filler. Delete empty FAQ, table, image, and callout sections.

## QA

Run before handoff:

```bash
npm run check
node .agents/skills/seo-geo-guard/scripts/check-seo-geo.mjs
```

If blog UI, images, or content length changes materially, check these at the three viewports in `AGENTS.md` with ego-browser (no new Playwright specs):

- `/blog_list`
- the changed `/blog_detail/[slug]`
- `/`

PR notes must include:

- slug
- source URL
- whether rich HTML was added
- sitemap impact
- SEO/GEO guard result
- screenshots when layout may be affected
- visible author and editorial-policy link
- time-sensitive source and verification-date impact
- crawlable pagination/internal-link impact

## Gotchas

- Percent-encoded legacy slugs must still resolve through `decodeBlogSlug`.
- Adding `contentHtml` without fallback `paragraphs` makes future rendering changes harder.
- Reusing the same description across posts weakens search snippets.
