"use client";

import { useEffect, useState } from "react";

import { campaignSearch } from "@/components/landing/data/attribution";

import { buildGuideAppUrl } from "./guide-app-url";

type GuideAppLinkProps = {
  appUrl: string;
  campaign: string;
  source?: string | undefined;
  content?: string | undefined;
  className?: string | undefined;
  children: string;
};

export function GuideAppLink({ appUrl, campaign, source, content, className, children }: GuideAppLinkProps) {
  const [href, setHref] = useState(() => buildGuideAppUrl(appUrl, campaign, "", source, content));

  useEffect(() => {
    setHref(buildGuideAppUrl(appUrl, campaign, campaignSearch(), source, content));
  }, [appUrl, campaign, source, content]);

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
