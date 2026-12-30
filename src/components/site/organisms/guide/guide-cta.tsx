import Link from "next/link";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";

import type { GuidePage } from "@/data/guides/types";
import { APP_URL } from "@/seo/metadata";

type StartButton = NonNullable<GuidePage["startButton"]>;

const DEFAULT_START_BUTTON: StartButton = { path: "/business-plan", label: "기본 사업계획서 시작하기" };

function GuideStartLink({ campaign, button = DEFAULT_START_BUTTON }: { campaign: string; button: StartButton | undefined }) {
  return (
    <GuideAppLink appUrl={`${APP_URL}${button.path}`} campaign={campaign} className="dh-cta-button">
      {button.label}
    </GuideAppLink>
  );
}

type GuideTopCtaProps = { campaign: string; button: StartButton | undefined; link: GuidePage["topLink"] };

/** 상태 상자 바로 아래 버튼. link가 있으면 앱 대신 우리 사이트 페이지로 보낸다. */
export function GuideTopCta({ campaign, button, link }: GuideTopCtaProps) {
  return (
    <p className="guide-top-cta">
      {link ? (
        <Link className="dh-cta-button" href={link.href} prefetch={false}>
          {link.label}
        </Link>
      ) : (
        <GuideStartLink campaign={campaign} button={button} />
      )}
    </p>
  );
}

/** 본문 끝 버튼 상자. 도착지는 안내 데이터의 startButton(없으면 앱 기본 사업계획서)이고, utm 규칙은 GuideAppLink가 맡는다. */
export function GuideCta({
  text,
  campaign,
  button,
  note,
}: {
  text: string;
  campaign: string;
  button: StartButton | undefined;
  note?: string | undefined;
}) {
  return (
    <div className="dh-cta">
      <p>{text}</p>
      <GuideStartLink campaign={campaign} button={button} />
      {note ? <p className="guide-cta-note">{note}</p> : null}
    </div>
  );
}
