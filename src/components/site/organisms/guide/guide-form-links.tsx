"use client";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import { useHasPassed } from "@/components/site/organisms/guide/guide-status";

import type { GuideBlock } from "@/data/guides/types";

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
