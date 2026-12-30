import { hasPassed } from "@/components/site/molecules/guide/has-passed";
import { INLINE_LINK } from "@/components/site/molecules/guide/inline-link";
import { findBlogPost } from "@/data/docshunt-blogs";
import { guidePath } from "@/data/guides";
import type { GuideBlock, GuidePage } from "@/data/guides/types";
import { supportProgramPath } from "@/server/support-programs";

import { escapeXml } from "./xml";

type BlockOf<Type extends GuideBlock["type"]> = Extract<GuideBlock, { type: Type }>;

const plain = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const link = (href: string, label: string) => `<a href="${escapeXml(href)}">${plain(label)}</a>`;
// plain()은 대괄호와 괄호를 건드리지 않는다. 주소의 &는 이미 &amp;라 따옴표만 더 바꾼다.
const rich = (value: string) =>
  plain(value).replace(INLINE_LINK, (_, label: string, href: string) => `<a href="${href.replace(/"/g, "&quot;")}">${label}</a>`);
const list = (items: string[], tag: "ul" | "ol" = "ul") => `<${tag}>${items.map((item) => `<li>${item}</li>`).join("")}</${tag}>`;
const definitions = (entries: [term: string, html: string][]) =>
  `<dl>${entries.map(([term, html]) => `<dt>${term}</dt><dd>${html}</dd>`).join("")}</dl>`;

function tableHtml({ caption, columns, rows, note }: Omit<BlockOf<"table">, "type">) {
  const head = columns.map((column) => `<th scope="col">${plain(column)}</th>`).join("");
  const body = rows.map((row) => {
    const cells = row.map((cell, index) => {
      const html = typeof cell === "string" ? rich(cell) : link(supportProgramPath(cell.noticeId), cell.label);
      return index === 0 ? `<th scope="row">${html}</th>` : `<td>${html}</td>`;
    });
    return `<tr>${cells.join("")}</tr>`;
  });
  return `<figure><table><caption>${plain(caption)}</caption><thead><tr>${head}</tr></thead><tbody>${body.join("")}</tbody></table>${
    note ? `<figcaption>${plain(note)}</figcaption>` : ""
  }</figure>`;
}

const comparisonHtml = (items: BlockOf<"programComparison">["items"]) =>
  list(
    items.map(
      ({ name, summary, links }) =>
        `<strong>${plain(name)}</strong> — ${plain(summary)}<br />${links.map(({ href, label }) => link(href, label)).join(" · ")}`,
    ),
  );

function exampleHtml({ title, before, after, writingNotes }: BlockOf<"example">) {
  return `<p><strong>예시 · ${plain(title)}</strong></p>${definitions([
    ["고치기 전", plain(before)],
    ["고친 뒤", plain(after)],
    ...(writingNotes
      ? ([
          ["근거로 준비할 자료", rich(writingNotes.evidence)],
          ["공식 양식에서 찾기", rich(writingNotes.formLocation)],
        ] as [string, string][])
      : []),
  ])}<p>설명을 위해 만든 문장입니다. 실제 합격 사업계획서가 아니며 숫자도 가상입니다.</p>`;
}

function filledFormHtml({ title, content, why, swap, check }: BlockOf<"filledForm">) {
  const parts = content.map((part) =>
    part.type === "table" ? tableHtml(part) : `<h4>${plain(part.heading)}</h4>${list(part.items.map(plain))}`,
  );
  return `<h3>${plain(title)}</h3><p>가상 예시</p>${parts.join("")}${definitions([
    ["왜 이렇게 썼나", rich(why)],
    ["내 사업으로 바꿀 곳", rich(swap)],
    ...(check ? ([["제출 전에 확인할 곳", rich(check)]] as [string, string][]) : []),
  ])}`;
}

const trackCardHtml = ({ title, badge, summary, highlights, caution, noticeId }: BlockOf<"trackCards">["cards"][number]) =>
  `<h3>${plain(title)}</h3>${badge ? `<p>${plain(badge)}</p>` : ""}<p>${plain(summary)}</p>${list(highlights.map(plain))}${
    caution ? `<p>${plain(caution)}</p>` : ""
  }<p>${link(supportProgramPath(noticeId), "공고 상세 보기")}</p>`;

function blockHtml(block: GuideBlock): string {
  switch (block.type) {
    case "paragraph":
      return `<p>${rich(block.text)}</p>`;
    case "subheading":
      return `<h3>${plain(block.text)}</h3>`;
    case "list":
      return list(block.items.map(rich), block.ordered ? "ol" : "ul");
    case "note":
      return `<p><strong>${plain(block.title)}</strong> ${rich(block.text)}</p>`;
    case "table":
      return tableHtml(block);
    case "programComparison":
      return comparisonHtml(block.items);
    case "example":
      return exampleHtml(block);
    case "filledForm":
      return filledFormHtml(block);
    case "trackCards":
      return block.cards.map(trackCardHtml).join("");
    case "formLinks":
      return "";
  }
}

function relatedPostsHtml(slugs: string[]) {
  const posts = slugs.flatMap((slug) => findBlogPost(slug) ?? []);
  return posts.length
    ? `<h2 id="related-posts">함께 보면 좋은 글</h2>${list(posts.map((post) => link(`/blog_detail/${post.slug}`, post.title)))}`
    : "";
}

/**
 * 안내 페이지 본문을 RSS용 HTML로 만든다. 글은 화면과 같고, 화면과 어긋나면 `npm run build`의 시험이 실패한다.
 * 받아 간 쪽에는 옛 사본이 남으므로 정해진 시각에 틀린 말이 되는 것은 싣지 않는다.
 * - 상태 상자: 마감 뒤 문구(status.after)가 있으면 그 시각이 지난 뒤에만 싣는다.
 * - 앱으로 가는 버튼과 그 설명: 모두 뺀다.
 * 다른 사이트 링크는 feedContentHtml이 글자만 남기므로, 원문 링크가 있는 안내 페이지를 끝에 한 줄로 알린다.
 */
export function guideContentHtml(guide: GuidePage, now = Date.now()) {
  const { after, checkedAt } = guide.status;
  const status = after ? (hasPassed(after.at, now) ? after : undefined) : guide.status;
  const { note, sources } = guide.verification;

  return [
    status ? `<p><strong>${plain(status.title)}</strong> ${plain(status.text)} <em>마지막 확인 ${checkedAt}</em></p>` : "",
    guide.quickBranches ? `<h2>${plain(guide.quickBranches.title)}</h2>${comparisonHtml(guide.quickBranches.items)}` : "",
    guide.summary ? tableHtml(guide.summary) : "",
    ...guide.lead.map((text) => `<p>${rich(text)}</p>`),
    ...guide.sections.map(({ id, heading, blocks }) => `<h2 id="${id}">${plain(heading)}</h2>${blocks.map(blockHtml).join("\n")}`),
    `<h2 id="faq">자주 묻는 질문</h2>${guide.faqs.map(({ question, answer }) => `<h3>${plain(question)}</h3><p>${plain(answer)}</p>`).join("")}`,
    relatedPostsHtml(guide.relatedPostSlugs),
    `<h2>작성 기준 및 출처 · ${checkedAt}</h2><p>${plain(note)}</p>${list(sources.map(({ label, url }) => link(url, label)))}`,
    `<p>공고 원문 링크는 ${link(guidePath(guide.slug), "안내 페이지")}에서 열 수 있습니다.</p>`,
  ]
    .filter(Boolean)
    .join("\n");
}
