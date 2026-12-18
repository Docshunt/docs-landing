"use client";

import Link from "next/link";

import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import { useHasPassed } from "@/components/site/organisms/guide/guide-status";
import type { GuideBlock } from "@/data/guides/types";

import styles from "./guide-track-cards.module.css";

type TrackCardItem = Extract<GuideBlock, { type: "trackCards" }>["cards"][number] & {
  detailHref: string;
};

type GuideTrackCardsProps = {
  cards: TrackCardItem[];
  until: string;
  pcNote?: string | undefined;
  appOrigin: string;
  campaign: string;
  passed: boolean;
};

/** 공고 트랙별 2단 CTA 카드. 마감 시각이 지나면 양식 작성 CTA를 숨기고 공고 상세 링크만 남긴다. */
export function GuideTrackCards({ cards, until, pcNote, appOrigin, campaign, passed }: GuideTrackCardsProps) {
  const closed = useHasPassed(until, passed);

  return (
    <div className={styles.group}>
      <div className={styles.cards}>
        {cards.map((card) => (
          <div className={styles.card} key={card.noticeId}>
            <div className={styles.header}>
              <h3 className={styles.title}>{card.title}</h3>
              {card.badge ? <span className={styles.badge}>{card.badge}</span> : null}
            </div>
            <p className={styles.summary}>{card.summary}</p>
            <ul className={styles.highlights}>
              {card.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {card.caution || card.attachmentLinkLabel ? (
              <div className={styles.caution}>
                {card.caution ? <p>{card.caution}</p> : null}
                {card.attachmentLinkLabel ? (
                  <p className={styles.attachmentRow}>
                    <GuideAppLink
                      appUrl={`${appOrigin}/f/template?detailNoticeId=notice:${encodeURIComponent(card.noticeId)}`}
                      campaign={campaign}
                      content={`${card.utmContent}_attachments`}
                      className={styles.attachmentLink}
                    >
                      {card.attachmentLinkLabel}
                    </GuideAppLink>
                  </p>
                ) : null}
              </div>
            ) : null}
            <div className={styles.actions}>
              {!closed ? (
                <GuideAppLink
                  appUrl={`${appOrigin}/start?notice=${encodeURIComponent(card.noticeId)}`}
                  campaign={campaign}
                  content={card.utmContent}
                  className={styles.primary}
                >
                  이 양식으로 초안 만들기
                </GuideAppLink>
              ) : null}
              <Link prefetch={false} href={card.detailHref} className={styles.secondary}>
                공고 상세 보기
              </Link>
            </div>
          </div>
        ))}
      </div>
      {!closed && pcNote ? <p className={styles.pcNote}>{pcNote}</p> : null}
    </div>
  );
}
