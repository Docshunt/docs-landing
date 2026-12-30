import Link from "next/link";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";

import type { GuidePage } from "@/data/guides/types";
import { APP_URL } from "@/seo/metadata";

type StartButton = NonNullable<GuidePage["startButton"]>;

const DEFAULT_START_BUTTON: StartButton = { path: "/business-plan", label: "기본 사업계획서 시작하기" };

type GuideStartLinkProps = {
  campaign: string;
  button: StartButton | undefined;
  /** 버튼 대신 본문 링크 모양으로 그릴 때의 글자 */
  textLabel?: string;
};

function GuideStartLink({ campaign, button = DEFAULT_START_BUTTON, textLabel }: GuideStartLinkProps) {
  return (
    <GuideAppLink appUrl={`${APP_URL}${button.path}`} campaign={campaign} className={textLabel ? undefined : "dh-cta-button"}>
      {textLabel ?? button.label}
    </GuideAppLink>
  );
}

type GuideTopCtaProps = { campaign: string; button: StartButton | undefined; link: GuidePage["topLink"] };

/**
 * 상태 상자 바로 아래 버튼. link가 있으면 버튼은 우리 사이트 페이지로 보내고, 앱 시작은 아래 작은 링크로 둔다.
 * 클릭 기록은 문단 class(guide-top-cta, guide-top-start)로 둘을 나눠 센다.
 */
export function GuideTopCta({ campaign, button, link }: GuideTopCtaProps) {
  if (!link) {
    return (
      <p className="guide-top-cta">
        <GuideStartLink campaign={campaign} button={button} />
      </p>
    );
  }
  return (
    <>
      <p className="guide-top-cta">
        <Link className="dh-cta-button" href={link.href} prefetch={false}>
          {link.label}
        </Link>
      </p>
      <p className="guide-top-start">
        <GuideStartLink campaign={campaign} button={button} textLabel={link.startLabel} />
      </p>
    </>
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
