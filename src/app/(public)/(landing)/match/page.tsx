import { JsonLd } from "@/components/json-ld";
import { ClosingNotices, ProgramNotice, ProgramOverview } from "@/components/landing/organisms/startup-programs-2027/program-overview";
import { StartupPrograms2027 } from "@/components/landing/organisms/startup-programs-2027/startup-programs-2027";
import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { districtsOf, REGIONS } from "@/data/startup-programs-2027/match";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";
import { getOpenNotices } from "@/server/open-notices";

export const dynamic = "force-dynamic";

const PATH = "/match";
const PAGE_TITLE = "내게 맞는 지원사업 찾기 - 2027 창업지원사업 통합공고 | 독스헌트";
const PAGE_DESCRIPTION = `지금 모집 중인 지원사업 공고와 2027년 창업지원사업 통합공고 ${STARTUP_PROGRAMS.length}개를 지역, 업력, 나이, 분야에 맞춰 골라 보세요. 초기창업패키지, 청년창업사관학교 등 월별 공고 예정 시기도 로그인 없이 확인할 수 있어요.`;

export const metadata = buildPageMetadata({
  path: PATH,
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "지원사업 찾기",
    "내게 맞는 지원사업",
    "2027 창업지원사업",
    "2027 창업지원사업 통합공고",
    "창업지원사업 통합공고",
    "초기창업패키지 2027",
    "정부지원사업",
    "독스헌트",
  ],
});

const districts = Object.fromEntries(REGIONS.map((region) => [region, districtsOf(STARTUP_PROGRAMS, region)]));

const overviewMonths = ["2027-01", "2027-02", "2027-03", "2027-04"].map((month) => ({
  month,
  programs: STARTUP_PROGRAMS.filter((program) => program.region === "전국" && program.type === "사업화 자금" && program.month === month)
    .sort((a, b) => b.budget - a.budget)
    .slice(0, 6),
}));

async function loadNotices() {
  const now = Date.now();
  const notices = (await getOpenNotices().catch(() => [])).filter(({ closesAt }) => !closesAt || closesAt > now);
  const closing = notices
    .filter(({ closesAt }) => closesAt)
    .toSorted((a, b) => (a.closesAt ?? 0) - (b.closesAt ?? 0))
    .slice(0, 5);
  return { closing, openCount: notices.length };
}

export default async function MatchPage() {
  const { closing, openCount } = await loadNotices();
  return (
    <BlogPageShell mainClassName="match-main">
      <JsonLd data={webPageJsonLd({ name: PAGE_TITLE, description: PAGE_DESCRIPTION, path: PATH })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "내게 맞는 지원사업 찾기", path: PATH },
        ])}
      />
      <StartupPrograms2027 districts={districts} notice={<ProgramNotice />} openCount={openCount} programCount={STARTUP_PROGRAMS.length}>
        <ClosingNotices notices={closing} />
        <ProgramOverview months={overviewMonths} />
      </StartupPrograms2027>
    </BlogPageShell>
  );
}
