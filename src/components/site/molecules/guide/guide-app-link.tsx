"use client";

import { useEffect, useState } from "react";

import { buildGuideAppUrl } from "./guide-app-url";

type GuideAppLinkProps = {
  appUrl: string;
  campaign: string;
  className?: string;
  children: string;
};

export function GuideAppLink({ appUrl, campaign, className, children }: GuideAppLinkProps) {
  const [href, setHref] = useState(() => buildGuideAppUrl(appUrl, campaign));

  useEffect(() => {
    setHref(buildGuideAppUrl(appUrl, campaign, window.location.search));
  }, [appUrl, campaign]);

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
