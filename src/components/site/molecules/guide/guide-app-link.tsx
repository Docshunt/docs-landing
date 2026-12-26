"use client";

import { type SyntheticEvent, useEffect, useSyncExternalStore } from "react";

import { campaignSearch, rememberLandingAttribution, subscribeLocationSearch } from "@/components/landing/data/attribution";

import { buildGuideAppUrl } from "./guide-app-url";

type GuideAppLinkProps = {
  appUrl: string;
  campaign: string;
  source?: string | undefined;
  content?: string | undefined;
  className?: string | undefined;
  ariaLabel?: string | undefined;
  children: string;
};

const getServerSearch = () => "";

export function GuideAppLink({ appUrl, campaign, source, content, className, ariaLabel, children }: GuideAppLinkProps) {
  const search = useSyncExternalStore(subscribeLocationSearch, campaignSearch, getServerSearch);
  const href = buildGuideAppUrl(appUrl, campaign, search, source, content);

  useEffect(() => {
    rememberLandingAttribution();
  }, [search]);

  const refreshHref = (event: SyntheticEvent<HTMLAnchorElement>) => {
    rememberLandingAttribution();
    event.currentTarget.href = buildGuideAppUrl(appUrl, campaign, campaignSearch(), source, content);
  };

  return (
    <a className={className} aria-label={ariaLabel} href={href} onPointerDown={refreshHref} onClick={refreshHref} onFocus={refreshHref}>
      {children}
    </a>
  );
}
