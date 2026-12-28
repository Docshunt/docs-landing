import { JsonLd } from "@/components/json-ld";
import { ProgramNotice, ProgramOverview } from "@/components/landing/organisms/startup-programs-2027/program-overview";
import { StartupPrograms2027 } from "@/components/landing/organisms/startup-programs-2027/startup-programs-2027";
import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { districtsOf, REGIONS } from "@/data/startup-programs-2027/match";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";

const PATH = "/2027";
const PAGE_TITLE = "2027 창업지원사업 통합공고, 내 조건에 맞는 사업 찾기 | 독스헌트";
const PAGE_DESCRIPTION = `2027년 창업지원사업 통합공고에 실린 사업 ${STARTUP_PROGRAMS.length}개를 지역, 업력, 나이, 분야에 맞춰 골라 보세요. 초기창업패키지, 창업중심대학, 청년창업사관학교 등 월별 공고 예정 시기를 로그인 없이 확인할 수 있어요.`;

export const metadata = buildPageMetadata({
  path: PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ["2027 창업지원사업", "2027 창업지원사업 통합공고", "창업지원사업 통합공고", "초기창업패키지 2027", "정부지원사업", "독스헌트"],
});

const districts = Object.fromEntries(REGIONS.map((region) => [region, districtsOf(STARTUP_PROGRAMS, region)]));

const overviewMonths = ["2027-01", "2027-02", "2027-03", "2027-04"].map((month) => ({
  month,
  programs: STARTUP_PROGRAMS.filter((program) => program.region === "전국" && program.type === "사업화 자금" && program.month === month)
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 6),
}));

export default function StartupPrograms2027Page() {
  return (
    <BlogPageShell mainClassName="programs-2027-main">
      <JsonLd data={webPageJsonLd({ name: PAGE_TITLE, description: PAGE_DESCRIPTION, path: PATH })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "2027 창업지원사업 찾기", path: PATH },
        ])}
      />
      <StartupPrograms2027 districts={districts} notice={<ProgramNotice />} programCount={STARTUP_PROGRAMS.length}>
        <ProgramOverview months={overviewMonths} />
      </StartupPrograms2027>
    </BlogPageShell>
  );
}
