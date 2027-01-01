import { JsonLd } from "@/components/json-ld";
import { SupportMatch } from "@/components/landing/organisms/support-match/support-match";
import { BlogPageShell } from "@/components/site/layout/blog-page-shell";
import { countAgencies } from "@/data/startup-programs-2027/listing/agencies";
import { parseReportQuery } from "@/data/startup-programs-2027/report";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { breadcrumbJsonLd, buildPageMetadata, webPageJsonLd } from "@/seo/metadata";
import { getOpenNotices } from "@/server/open-notices";

export const dynamic = "force-dynamic";

const PATH = "/match";
const PAGE_TITLE = "내게 맞는 지원사업 찾기 - 2027 창업지원사업 통합공고 | 독스헌트";
const PAGE_DESCRIPTION = `지금 모집 중인 지원사업 공고와 2027년 창업지원사업 통합공고 ${STARTUP_PROGRAMS.length}개를 지역, 업력, 나이, 분야에 맞춰 골라 보세요. 초기창업패키지, 청년창업사관학교 등 월별 공고 예정 시기도 확인할 수 있어요.`;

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

function currentTime() {
  return Date.now();
}

type MatchPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** PDF의 링크를 누르면 같은 조건의 문서가 열린다. */
function conditionsOf(query: Awaited<MatchPageProps["searchParams"]>) {
  const params = new URLSearchParams(Object.entries(query).flatMap(([key, value]) => [value ?? []].flat().map((item) => [key, item])));
  return parseReportQuery(params);
}

export default async function MatchPage({ searchParams }: MatchPageProps) {
  const initialConditions = conditionsOf(await searchParams);
  const notices = await getOpenNotices().catch(() => null);
  return (
    <BlogPageShell mainClassName="match-main">
      <JsonLd data={webPageJsonLd({ name: PAGE_TITLE, description: PAGE_DESCRIPTION, path: PATH })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "홈", path: "/" },
          { name: "내게 맞는 지원사업", path: PATH },
        ])}
      />
      <SupportMatch
        agencyCount={countAgencies(notices ?? [])}
        initialConditions={initialConditions}
        notices={notices}
        now={currentTime()}
      />
    </BlogPageShell>
  );
}
