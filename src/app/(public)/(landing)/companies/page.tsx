import { CompanyLanding } from "@/components/landing/organisms/home/company-landing";
import { SupportProgramErrorTemplate } from "@/components/site/templates/support-programs/support-program-error-template";
import { buildPageMetadata } from "@/seo/metadata";
import { getWeeklyNoticesData } from "@/server/weekly-support-programs";

export const dynamic = "force-dynamic";

const PAGE_TITLE = "공고만 고르세요, 사업계획서는 써 드릴게요 | 독스헌트";
const PAGE_DESCRIPTION =
  "이번 주 마감하는 정부지원사업 공고를 조건별로 골라 보세요. 몇 가지 질문에 답하면 공고 한글 양식 그대로 사업계획서 초안을 채워 드려요.";

export const metadata = buildPageMetadata({
  path: "/companies",
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
});

export default async function CompaniesLandingPage() {
  const data = await getWeeklyNoticesData();
  if (!data) return <SupportProgramErrorTemplate />;

  return <CompanyLanding data={data} />;
}
