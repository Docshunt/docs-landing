import { unstable_cache } from "next/cache";

import { APP_URL } from "@/seo/metadata";

import { fetchAllSupportPrograms, type SupportProgram } from "./support-programs";

export const SUPPORT_PROGRAM_LIST_SIZE = 50;

export type SupportProgramDiscoveryEntry = Pick<
  SupportProgram,
  "productFileId" | "fileSourceId" | "title" | "source" | "organizingAgency" | "deadline" | "deadlineDateOnly" | "createdAt" | "region"
>;

export const getSupportProgramDiscovery = unstable_cache(
  async () => {
    // Cache one complete public snapshot for HTML and XML. Keep detail payloads out of the Data Cache entry.
    const programs = await fetchAllSupportPrograms();
    return programs.map<SupportProgramDiscoveryEntry>(
      ({ productFileId, fileSourceId, title, source, organizingAgency, deadline, deadlineDateOnly, createdAt, region }) => ({
        productFileId,
        fileSourceId,
        title,
        source,
        organizingAgency,
        deadline,
        deadlineDateOnly,
        createdAt,
        region,
      }),
    );
  },
  ["support-program-discovery-v1", APP_URL],
  { revalidate: 86_400 },
);

export function supportProgramListPath(page: number) {
  return page === 1 ? "/support-programs" : `/support-programs?page=${page}`;
}
