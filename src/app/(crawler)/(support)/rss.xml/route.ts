import { unstable_cache } from "next/cache";

import { APP_URL, SITE_URL } from "@/seo/metadata";
import { buildSupportProgramsRss } from "@/seo/support-programs-xml";
import { fetchSupportProgramListPage } from "@/server/support-programs";

// Cache the finished feed once so a second day-long API cache cannot hide new notices.
const getFeed = unstable_cache(
  async () => {
    const { items } = await fetchSupportProgramListPage(0, "no-store");
    return buildSupportProgramsRss(SITE_URL, items);
  },
  ["support-program-rss-v1", APP_URL, SITE_URL],
  { revalidate: 3_600 },
);

export async function GET() {
  try {
    return new Response(await getFeed(), {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new Response("Support programs feed is temporarily unavailable.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "300" },
    });
  }
}
