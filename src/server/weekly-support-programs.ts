import { unstable_cache } from "next/cache";

import { APP_URL } from "@/seo/metadata";
import { fetchAllSupportPrograms } from "./support-programs";
import { buildWeeklyNoticesData, type WeeklyNoticesData, type WeeklyProgramInput } from "./weekly-support-programs-model";

export type { AudienceKind, WeeklyDayGroup, WeeklyNoticeItem, WeeklyNoticesData } from "./weekly-support-programs-model";
export { WEEKLY_REGIONS, WEEKLY_SUPPORT_TYPES } from "./weekly-support-programs-model";

const getCachedWeeklyPrograms = unstable_cache(
  async (): Promise<WeeklyProgramInput[]> => {
    const programs = await fetchAllSupportPrograms();
    return programs.map(
      ({
        productFileId,
        fileSourceId,
        title,
        organizingAgency,
        deadline,
        deadlineDateOnly,
        region,
        supportType,
        supportTypes,
        supportAmount,
        conditions,
        hasApplicationForm,
        announcementSummary,
      }) => ({
        productFileId,
        fileSourceId,
        title,
        organizingAgency,
        deadline,
        deadlineDateOnly,
        region,
        supportType,
        supportTypes,
        supportAmount,
        conditions,
        hasApplicationForm,
        announcementSummary,
      }),
    );
  },
  ["weekly-support-programs-v1", APP_URL],
  { revalidate: 1_800 },
);

export async function getWeeklyNoticesData(): Promise<WeeklyNoticesData | undefined> {
  const programs = await getCachedWeeklyPrograms().catch(() => undefined);
  if (!programs) return undefined;
  return buildWeeklyNoticesData(programs, new Date());
}
