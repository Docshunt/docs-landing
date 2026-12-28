import details from "@/data/startup-programs-2027/details.json";
import { districtsOf } from "@/data/startup-programs-2027/match";
import { STARTUP_PROGRAMS } from "@/data/startup-programs-2027/programs";
import { parseReportQuery } from "@/data/startup-programs-2027/report";
import { renderNoticeReport } from "@/server/notice-report-pdf";
import { getOpenNotices } from "@/server/open-notices";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FILE_NAME = "내게 맞는 지원사업.pdf";
const NO_INDEX = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };

/** 카카오톡 같은 앱 안의 브라우저에서도 받아지도록 화면 인쇄 대신 파일로 내려 준다. */
export async function GET(request: Request) {
  const conditions = parseReportQuery(new URL(request.url).searchParams, (region) => districtsOf(STARTUP_PROGRAMS, region));
  if (!conditions) return Response.json({ error: "Invalid conditions" }, { status: 400, headers: NO_INDEX });
  try {
    const notices = await getOpenNotices().catch(() => null);
    const pdf = await renderNoticeReport(notices, STARTUP_PROGRAMS, details, conditions, new Date());
    return new Response(new Uint8Array(pdf), {
      headers: {
        ...NO_INDEX,
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="docshunt-2027.pdf"; filename*=UTF-8''${encodeURIComponent(FILE_NAME)}`,
      },
    });
  } catch (error) {
    console.error("Notice report failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Report unavailable" }, { status: 500, headers: NO_INDEX });
  }
}
