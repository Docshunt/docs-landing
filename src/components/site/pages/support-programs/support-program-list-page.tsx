import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";

import { SupportProgramListTemplate } from "@/components/site/templates/support-programs/support-program-list-template";
import { SupportProgramErrorTemplate } from "@/components/site/templates/support-programs/support-program-error-template";
import { SUPPORT_PROGRAMS_DESCRIPTION, SUPPORT_PROGRAMS_TITLE, buildPageMetadata } from "@/seo/metadata";
import { isSupportProgramClosed } from "@/seo/support-programs-xml";
import { SUPPORT_PROGRAM_LIST_SIZE, getSupportProgramDiscovery, supportProgramListPath } from "@/server/support-program-discovery";

type SearchParams = Record<string, string | string[] | undefined>;
type SupportProgramListPageProps = { searchParams: Promise<SearchParams> };

function readPage(params: SearchParams) {
  const raw = params.page;
  if (raw === undefined) return 1;
  if (typeof raw !== "string" || !/^[1-9][0-9]*$/.test(raw) || !Number.isSafeInteger(Number(raw))) notFound();
  const page = Number(raw);
  if (page === 1) {
    const query = new URLSearchParams();
    for (const [key, values] of Object.entries(params)) {
      if (key === "page" || values === undefined) continue;
      for (const value of typeof values === "string" ? [values] : values) query.append(key, value);
    }
    permanentRedirect(supportProgramListPath(1) + (query.size ? `?${query}` : ""));
  }
  return page;
}

const getListPage = cache(async (page: number) => {
  const entries = await getSupportProgramDiscovery().catch(() => undefined);
  if (!entries) return undefined;
  const now = new Date();
  const openPrograms = entries.filter((program) => !isSupportProgramClosed(program, now));
  const totalPages = Math.max(1, Math.ceil(openPrograms.length / SUPPORT_PROGRAM_LIST_SIZE));
  if (page > totalPages) notFound();
  const offset = (page - 1) * SUPPORT_PROGRAM_LIST_SIZE;
  return { programs: openPrograms.slice(offset, offset + SUPPORT_PROGRAM_LIST_SIZE), totalPages };
});

function listPageSeo(page: number) {
  return {
    path: supportProgramListPath(page),
    title: page === 1 ? SUPPORT_PROGRAMS_TITLE : `정부지원사업 공고 ${page}페이지 | 독스헌트`,
    description: SUPPORT_PROGRAMS_DESCRIPTION,
  };
}

export async function generateMetadata({ searchParams }: SupportProgramListPageProps) {
  const page = readPage(await searchParams);
  return buildPageMetadata({
    ...listPageSeo(page),
    rssPath: "/rss.xml",
    ...((await getListPage(page)) ? {} : { robots: { index: false, follow: false } }),
  });
}

export default async function SupportProgramListPage({ searchParams }: SupportProgramListPageProps) {
  const page = readPage(await searchParams);
  const result = await getListPage(page);
  return result ? <SupportProgramListTemplate {...result} {...listPageSeo(page)} page={page} /> : <SupportProgramErrorTemplate />;
}
