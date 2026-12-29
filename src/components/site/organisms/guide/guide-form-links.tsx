"use client";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import { useHasPassed } from "@/components/site/organisms/guide/guide-status";

import type { GuideBlock } from "@/data/guides/types";

type GuideInlineFormLinkProps = {
  link: NonNullable<Extract<GuideBlock, { type: "filledForm" }>["formLink"]>;
  appOrigin: string;
  campaign: string;
  passed: boolean;
};

/** 예시 표 바로 아래의 글 안 링크. 버튼이 아니라 본문 링크 모양이고, 끝 버튼과는 utm_content로 나눠 본다. */
export function GuideInlineFormLink({ link, appOrigin, campaign, passed }: GuideInlineFormLinkProps) {
  if (useHasPassed(link.until, passed)) return null;

  return (
    <p>
      <GuideAppLink appUrl={`${appOrigin}${link.path}`} campaign={campaign} content="example_first_table">
        {link.label}
      </GuideAppLink>{" "}
      ({link.note})
    </p>
  );
}

type GuideFormLinksProps = {
  block: Extract<GuideBlock, { type: "formLinks" }>;
  appOrigin: string;
  campaign: string;
  /** 페이지를 만든 때 마감이 지났는지. 브라우저에서는 지금 시각으로 다시 본다. */
  passed: boolean;
};

/** 접수 중인 공고의 양식을 앱에서 여는 링크 묶음. 마감이 지나면 통째로 사라진다. */
export function GuideFormLinks({ block, appOrigin, campaign, passed }: GuideFormLinksProps) {
  if (useHasPassed(block.until, passed)) return null;

  return (
    <div className="guide-form-links">
      <p>{block.text}</p>
      <ul>
        {block.links.map(({ path, label }) => (
          <li key={path}>
            <GuideAppLink appUrl={`${appOrigin}${path}`} campaign={campaign}>
              {label}
            </GuideAppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
