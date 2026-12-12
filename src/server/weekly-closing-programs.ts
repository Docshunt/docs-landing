import { unstable_cache } from "next/cache";
import { APP_URL } from "../seo/metadata.ts";
import { isSupportProgramClosed } from "../seo/support-programs-xml.ts";
import { fetchAllSupportPrograms } from "./support-programs.ts";

// Featured notices may precede earlier deadlines. Reuse the complete, validated list.
const candidatesForDate = unstable_cache(
  async (koreanDate: string) => {
    const midnight = new Date(koreanDate + "T00:00:00+09:00");
    const weekday = new Date(koreanDate + "T00:00:00Z").getUTCDay();
    const nextMonday = new Date(midnight.getTime() + (weekday === 0 ? 1 : 8 - weekday) * 86_400_000);
    const programs = await fetchAllSupportPrograms();
    return programs
      .filter((program) => !isSupportProgramClosed(program, midnight) && isSupportProgramClosed(program, nextMonday))
      .sort((left, right) => (left.deadline ?? "").localeCompare(right.deadline ?? ""));
  },
  ["support-programs-weekly", APP_URL],
  { revalidate: 900 },
);

export async function fetchWeeklyClosingPrograms(now = new Date()) {
  const koreanDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(now);
  return (await candidatesForDate(koreanDate)).filter((program) => !isSupportProgramClosed(program, now));
}
