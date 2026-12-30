import { BLOG_POSTS } from "@/data/docshunt-blogs";
import { GUIDE_PAGES, guidePath } from "@/data/guides";
import { feedContentHtml, feedPosts } from "@/seo/blog-feed";
import { guideContentHtml } from "@/seo/guide-feed";
import { BLOG_LIST_DESCRIPTION, dateToIso } from "@/seo/metadata";
import { requestOrigin, absoluteOriginUrl } from "@/seo/request-origin";
import { escapeXml } from "@/seo/sitemap-xml";

function rssDate(date: string) {
  const isoDate = dateToIso(date);
  const parsed = isoDate ? new Date(`${isoDate}T00:00:00+09:00`) : undefined;

  if (!parsed || Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid blog date: ${date}`);
  }

  return parsed.toUTCString();
}

export function GET(request: Request) {
  const origin = requestOrigin(request);
  const url = (path: string) => absoluteOriginUrl(origin, path);
  const lastBuildDate = [...BLOG_POSTS.map((post) => post.modifiedDate ?? post.date), ...GUIDE_PAGES.map((guide) => guide.dateModified)]
    .sort()
    .at(-1)!;
  const item = (title: string, link: string, date: string, description: string, html?: string) => `  <item>
    <title>${escapeXml(title)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="true">${escapeXml(link)}</guid>
    <pubDate>${rssDate(date)}</pubDate>
    <description>${escapeXml(description)}</description>${
      html ? `\n    <content:encoded><![CDATA[${feedContentHtml(html, origin, link)}]]></content:encoded>` : ""
    }
  </item>`;
  const items = [
    ...GUIDE_PAGES.map((guide) => ({
      date: guide.dateModified,
      xml: item(guide.heading, url(guidePath(guide.slug)), guide.dateModified, guide.description, guideContentHtml(guide)),
    })),
    ...feedPosts().map(({ post, html }) => ({
      date: post.date,
      xml: item(post.title, url(post.sourceUrl), post.date, post.description, html),
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ xml }) => xml)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>독스헌트 블로그</title>
    <link>${url("/blog_list")}</link>
    <description>${escapeXml(BLOG_LIST_DESCRIPTION)}</description>
    <language>ko-KR</language>
    <lastBuildDate>${rssDate(lastBuildDate)}</lastBuildDate>
    <atom:link href="${url("/feed.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=3600",
      },
    },
  );
}
