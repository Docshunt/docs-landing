import { landingRedesignEnabled } from "@/config/landing-redesign";
import { connection } from "next/server";

import { SupportProgramListTemplate } from "@/components/site/templates/support-programs/support-program-list-template";
import { SupportProgramErrorTemplate } from "@/components/site/templates/support-programs/support-program-error-template";
import { SUPPORT_PROGRAMS_DESCRIPTION, SUPPORT_PROGRAMS_TITLE, buildPageMetadata } from "@/seo/metadata";
import { isSupportProgramClosed } from "@/seo/support-programs-xml";
import { fetchWeeklyClosingPrograms } from "@/server/weekly-closing-programs";
import { fetchSupportProgramListPage } from "@/server/support-programs";

export const metadata = buildPageMetadata({
  title: SUPPORT_PROGRAMS_TITLE,
  description: SUPPORT_PROGRAMS_DESCRIPTION,
  path: "/support-programs",
  rssPath: "/rss.xml",
});

export default async function SupportProgramListPage({
  searchParams,
}: {
  searchParams: Promise<{ deadline?: string | string[]; status?: string | string[] }>;
}) {
  await connection();
  const filters = landingRedesignEnabled ? await searchParams : {};
  const weekly = filters.deadline === "this-week";
  const openOnly = filters.status === "open";
  const programs = await (
    weekly ? fetchWeeklyClosingPrograms() : fetchSupportProgramListPage(0, openOnly ? "no-store" : undefined).then((result) => result.items)
  ).catch(() => undefined);
  if (!programs) return <SupportProgramErrorTemplate />;
  const now = new Date();
  return (
    <SupportProgramListTemplate programs={openOnly ? programs.filter((p) => !isSupportProgramClosed(p, now)) : programs} weekly={weekly} />
  );
}
