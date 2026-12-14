import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";

import { APP_URL } from "@/seo/metadata";

const GUIDE_APP_URL = `${APP_URL}/business-plan`;
const GUIDE_CTA_LABEL = "기본 사업계획서 무료로 시작";

function GuideStartLink({ campaign }: { campaign: string }) {
  return (
    <GuideAppLink appUrl={GUIDE_APP_URL} campaign={campaign} className="dh-cta-button">
      {GUIDE_CTA_LABEL}
    </GuideAppLink>
  );
}

/** 상태 상자 바로 아래 버튼 */
export function GuideTopCta({ campaign }: { campaign: string }) {
  return (
    <p className="guide-top-cta">
      <GuideStartLink campaign={campaign} />
    </p>
  );
}

/** 본문 끝 버튼 상자. 앱 기본 사업계획서로 가고, utm 규칙은 GuideAppLink가 맡는다. */
export function GuideCta({ text, campaign }: { text: string; campaign: string }) {
  return (
    <div className="dh-cta">
      <p>{text}</p>
      <GuideStartLink campaign={campaign} />
    </div>
  );
}
