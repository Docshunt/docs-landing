import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { SupportProgramErrorTemplate } from "@/components/site/templates/support-programs/support-program-error-template";
import { WeeklyNoticesSection } from "@/components/landing/organisms/weekly-notices/weekly-notices-section";
import { buildPageMetadata } from "@/seo/metadata";
import { getWeeklyNoticesData } from "@/server/weekly-support-programs";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "이번 주 마감하는 지원사업 공고 | 독스헌트";
const PAGE_DESCRIPTION =
  "이번 주와 다음 주에 마감하는 정부지원사업·창업지원사업 공고를 날짜순으로 확인하고, 공고 양식에 맞춘 사업계획서 초안을 바로 만들어 보세요.";

export const metadata = buildPageMetadata({
  path: "/this-week",
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
});

export default async function ThisWeekPage() {
  const data = await getWeeklyNoticesData();
  if (!data) return <SupportProgramErrorTemplate />;

  return (
    <BlogPageShell mainClassName="this-week-main" pageClassName="this-week-page">
      <WeeklyNoticesSection data={data} headingAs="h1" showFreeBanner />
    </BlogPageShell>
  );
}
