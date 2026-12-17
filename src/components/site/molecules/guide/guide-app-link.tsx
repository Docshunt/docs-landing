"use client";

import { useEffect, useState } from "react";

import { campaignSearch } from "@/components/landing/data/attribution";

import { buildGuideAppUrl } from "./guide-app-url";

type GuideAppLinkProps = {
  appUrl: string;
  campaign: string;
  source?: string;
  className?: string;
  children: string;
};

export function GuideAppLink({ appUrl, campaign, source, className, children }: GuideAppLinkProps) {
  const [href, setHref] = useState(() => buildGuideAppUrl(appUrl, campaign, "", source));

  useEffect(() => {
    setHref(buildGuideAppUrl(appUrl, campaign, campaignSearch(), source));
  }, [appUrl, campaign, source]);

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
