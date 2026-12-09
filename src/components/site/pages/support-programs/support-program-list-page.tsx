import { connection } from "next/server";

import { SupportProgramListTemplate } from "@/components/site/templates/support-programs/support-program-list-template";
import { SupportProgramErrorTemplate } from "@/components/site/templates/support-programs/support-program-error-template";
import { SUPPORT_PROGRAMS_DESCRIPTION, SUPPORT_PROGRAMS_TITLE, buildPageMetadata } from "@/seo/metadata";
import { fetchWeeklyClosingPrograms } from "@/server/weekly-closing-programs";
import { fetchSupportProgramListPage } from "@/server/support-programs";

export const metadata = buildPageMetadata({
  title: SUPPORT_PROGRAMS_TITLE,
  description: SUPPORT_PROGRAMS_DESCRIPTION,
  path: "/support-programs",
  rssPath: "/rss.xml",
});

export default async function SupportProgramListPage({ searchParams }: { searchParams: Promise<{ deadline?: string | string[] }> }) {
  await connection();
  const weekly = (await searchParams).deadline === "this-week";
  const programs = await (weekly ? fetchWeeklyClosingPrograms() : fetchSupportProgramListPage().then((result) => result.items)).catch(
    () => undefined,
  );
  return programs ? <SupportProgramListTemplate programs={programs} weekly={weekly} /> : <SupportProgramErrorTemplate />;
}
