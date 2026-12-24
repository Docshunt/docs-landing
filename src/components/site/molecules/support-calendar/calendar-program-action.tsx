import Link from "next/link";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import type { CalendarItem } from "@/data/support-calendar/types";

/** 사업마다 버튼 하나. 안내 페이지나 앱의 지난 공고 양식으로 가고, 갈 곳이 없으면 그리지 않는다. */
export function CalendarProgramAction({
  item,
  appOrigin,
  campaign,
  className,
}: {
  item: CalendarItem;
  appOrigin: string;
  campaign: string;
  className: string | undefined;
}) {
  if (!item.action) return null;
  if ("href" in item.action) {
    return (
      <Link className={className} href={item.action.href} aria-label={`${item.name} 준비 방법 보기`}>
        준비 방법 보기
      </Link>
    );
  }
  return (
    <GuideAppLink
      appUrl={`${appOrigin}/f/template?detailNoticeId=${item.action.noticeId}`}
      campaign={campaign}
      content={item.id}
      className={className}
    >
      지난 공고 양식으로 미리 써 보기
    </GuideAppLink>
  );
}
