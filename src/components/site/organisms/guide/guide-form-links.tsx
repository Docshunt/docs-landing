"use client";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import { useHasPassed } from "@/components/site/organisms/guide/guide-status";

import type { GuideBlock } from "@/data/guides/types";

/*
 * 여기로 넘긴 값은 페이지 자료(RSC)에 글자 그대로 남는다. "/f/template?..."처럼 앱 도메인이 빠진 주소를 넘기면
 * 검색 로봇이 docshunt.ai 주소로 읽어 404를 만나므로, 서버에서 완성한 주소(appUrl)만 받는다.
 */
type AppFormLink = { appUrl: string; label: string };

type GuideInlineFormLinkProps = {
  link: AppFormLink & Pick<NonNullable<Extract<GuideBlock, { type: "filledForm" }>["formLink"]>, "until" | "note">;
  campaign: string;
  passed: boolean;
};

/** 예시 표 바로 아래의 글 안 링크. 버튼이 아니라 본문 링크 모양이고, 끝 버튼과는 utm_content로 나눠 본다. */
export function GuideInlineFormLink({ link, campaign, passed }: GuideInlineFormLinkProps) {
  if (useHasPassed(link.until, passed)) return null;

  return (
    <p>
      <GuideAppLink appUrl={link.appUrl} campaign={campaign} content="example_first_table">
        {link.label}
      </GuideAppLink>{" "}
      ({link.note})
    </p>
  );
}

type GuideFormLinksProps = {
  block: Pick<Extract<GuideBlock, { type: "formLinks" }>, "text" | "until"> & { links: AppFormLink[] };
  campaign: string;
  /** 페이지를 만든 때 마감이 지났는지. 브라우저에서는 지금 시각으로 다시 본다. */
  passed: boolean;
};

/** 접수 중인 공고의 양식을 앱에서 여는 링크 묶음. 마감이 지나면 통째로 사라진다. */
export function GuideFormLinks({ block, campaign, passed }: GuideFormLinksProps) {
  if (useHasPassed(block.until, passed)) return null;

  return (
    <div className="guide-form-links">
      <p>{block.text}</p>
      <ul>
        {block.links.map(({ appUrl, label }) => (
          <li key={appUrl}>
            <GuideAppLink appUrl={appUrl} campaign={campaign}>
              {label}
            </GuideAppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
