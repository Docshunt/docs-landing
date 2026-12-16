import { SITE_URL } from "@/seo/metadata";
import { sitemapUrlSet } from "@/seo/sitemap-xml";
import { supportProgramSitemapUrls } from "@/seo/support-programs-xml";
import { getSupportProgramDiscovery } from "@/server/support-program-discovery";

export async function GET() {
  try {
    return sitemapUrlSet(SITE_URL, supportProgramSitemapUrls(await getSupportProgramDiscovery()));
  } catch {
    return new Response("Support programs sitemap is temporarily unavailable.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "Retry-After": "300" },
    });
  }
}
