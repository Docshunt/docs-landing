import Link from "next/link";

import { guidePath } from "@/data/guides";
import { guideForNotice } from "@/data/guides/notice-programs";

/** 공고 상세 위쪽: 같은 사업 안내 페이지로 가는 한 줄. 마감 공고는 새 공고를 찾도록 안내한다. */
export function SupportProgramGuideLink({
  id,
  title,
  agency,
  closed,
}: {
  id?: string | null | undefined;
  title: string;
  agency?: string | null | undefined;
  closed: boolean;
}) {
  const match = guideForNotice(title, agency, id);
  if (!match) return null;
  const label = match.forOperators ? "신청자용 안내는 여기" : closed ? "접수가 끝난 공고입니다. 새 공고 안내 보기" : "관련 사업 전체 정리";

  return (
    <p className="support-program-guide-link">
      {label}: <Link href={guidePath(match.guide.slug)}>{match.guide.heading}</Link>
      {match.secondGuide ? (
        <>
          {" · "}
          <Link href={guidePath(match.secondGuide.slug)}>{match.secondGuide.heading}</Link>
        </>
      ) : null}
    </p>
  );
}
