import Link from "next/link";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import type { CalendarItem } from "@/data/support-calendar/types";

/** 앱의 지난 공고 양식이 앞 버튼이고 준비 방법은 옆 글자 링크다. 양식이 없으면 준비 방법이 버튼 자리에 오고, 둘 다 없으면 그리지 않는다. */
export function CalendarProgramAction({
  item,
  appOrigin,
  campaign,
  className,
  buttonClassName,
  linkClassName,
}: {
  item: CalendarItem;
  appOrigin: string;
  campaign: string;
  className: string | undefined;
  buttonClassName: string | undefined;
  linkClassName: string | undefined;
}) {
  if (!item.action) return null;
  const { form, guide } = item.action;
  return (
    <span className={className}>
      {form ? (
        <GuideAppLink
          appUrl={`${appOrigin}${form.path}`}
          campaign={campaign}
          content={item.id}
          className={buttonClassName}
          ariaLabel={`${item.name} ${form.label}`}
        >
          {form.label}
        </GuideAppLink>
      ) : null}
      {guide ? (
        <Link className={form ? linkClassName : buttonClassName} href={guide} aria-label={`${item.name} 준비 방법 보기`}>
          준비 방법 보기
        </Link>
      ) : null}
    </span>
  );
}
