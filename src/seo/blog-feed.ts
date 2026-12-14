import { BLOG_CONTENT_HTML } from "@/data/docshunt-blog-content";
import { BLOG_POSTS, decodeBlogSlug } from "@/data/docshunt-blogs";
import { absoluteOriginUrl } from "@/seo/request-origin";
import { escapeXml } from "@/seo/xml";

const RECENT_ITEM_COUNT = 50;
const RECENT_FULL_CONTENT_COUNT = 5;
// Posts the feed always carries in full, so twice-daily auto posts do not push them out
// (docs/marketing/notice-2027/seo-plan.md 5-3 in the Docshunt root repository).
export const FULL_CONTENT_SLUGS = new Set([
  "1777511331543x693426580638985500",
  "1777862024151x122956064282869310",
  "modoo-startup-2-application-writing-guide",
  "business-plan-table-of-contents-evidence-map",
  "modoo-startup-3-2027-changes",
  "modoo-startup-mentor-registration-role",
  "modoo-startup-activity-fund-eligible-expenses",
  "2026ai",
  "youth-startup-academy-eligibility",
  "startup-central-university-region",
  "200-1",
  "2026-4",
  "pre-startup-package-business-plan-own-numbers",
  "2026d6023",
  "2026-2",
  "2027-support-program-budget-growth-path",
  "k-startup-application-guide",
  "startup-support-application-documents-checklist",
  "business-plan-reuse-support-program-guide",
]);
const SITE_HOSTS = new Set(["docshunt.ai", "www.docshunt.ai"]);

export function feedPosts() {
  return BLOG_POSTS.filter((post, index) => index < RECENT_ITEM_COUNT || FULL_CONTENT_SLUGS.has(post.slug)).map((post, index) => {
    const fullContent = index < RECENT_FULL_CONTENT_COUNT || FULL_CONTENT_SLUGS.has(post.slug);
    const html = fullContent
      ? (post.contentHtml ?? BLOG_CONTENT_HTML[post.slug] ?? BLOG_CONTENT_HTML[decodeBlogSlug(post.slug)])
      : undefined;
    return { post, html };
  });
}

// Search Advisor asks for feed URLs on the verified site, so app CTA blocks are dropped and
// links off the site keep only their text.
export function feedContentHtml(html: string, origin: string, pageUrl: string) {
  const resolve = (value: string) => URL.parse(value.replace(/&amp;/g, "&"), pageUrl);
  return html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/\sstyle=(['"])[\s\S]*?\1/gi, "")
    .replace(/<div class="dh-cta[^"]*">[\s\S]*?<\/div>/g, "")
    .replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_, attributes: string, text: string) => {
      const href = attributes.match(/\bhref=(['"])(.*?)\1/i)?.[2];
      const target = href ? resolve(href) : null;
      const onSite = target && (target.origin === new URL(origin).origin || SITE_HOSTS.has(target.hostname));
      return onSite ? `<a href="${escapeXml(absoluteOriginUrl(origin, target.href))}">${text}</a>` : text;
    })
    .replace(/\ssrc=(['"])(.*?)\1/gi, (_, _quote, src: string) => {
      const target = resolve(src);
      return target ? ` src="${escapeXml(absoluteOriginUrl(origin, target.href))}"` : "";
    })
    .replaceAll("]]>", "]]]]><![CDATA[>");
}
