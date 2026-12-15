import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";

import type { GuidePage } from "@/data/guides/types";
import { APP_URL } from "@/seo/metadata";

type StartButton = NonNullable<GuidePage["startButton"]>;

const DEFAULT_START_BUTTON: StartButton = { path: "/business-plan", label: "기본 사업계획서 무료로 시작" };

function GuideStartLink({ campaign, button = DEFAULT_START_BUTTON }: { campaign: string; button: StartButton | undefined }) {
  return (
    <GuideAppLink appUrl={`${APP_URL}${button.path}`} campaign={campaign} className="dh-cta-button">
      {button.label}
    </GuideAppLink>
  );
}

/** 첫 화면 시작 버튼. note가 있으면 버튼 바로 위에 한 줄로 둔다. */
export function GuideTopCta({ note, campaign, button }: { note: string | undefined; campaign: string; button: StartButton | undefined }) {
  return (
    <>
      {note && <p>{note}</p>}
      <p className="guide-top-cta">
        <GuideStartLink campaign={campaign} button={button} />
      </p>
    </>
  );
}

/** 본문 끝 버튼 상자. 도착지는 안내 데이터의 startButton(없으면 앱 기본 사업계획서)이고, utm 규칙은 GuideAppLink가 맡는다. */
export function GuideCta({ text, campaign, button }: { text: string; campaign: string; button: StartButton | undefined }) {
  return (
    <div className="dh-cta">
      <p>{text}</p>
      <GuideStartLink campaign={campaign} button={button} />
    </div>
  );
}
