"use client";

import { useEffect } from "react";

import { rememberLandingAttribution, subscribeLocationSearch, withVisitSource } from "@/components/landing/data/attribution";
import { isAppLink } from "@/seo/metadata";

/**
 * Remembers the campaign or the site a visitor arrived from and adds it to every app link they press,
 * including links inside blog HTML. Links that already carry a utm are left alone, except the blog form buttons.
 */
export function AppLinkCampaign() {
  useEffect(() => {
    rememberLandingAttribution();
    const unsubscribe = subscribeLocationSearch(() => rememberLandingAttribution());
    const onPress = (event: Event) => {
      rememberLandingAttribution();
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (link && isAppLink(link)) link.href = withVisitSource(link.href);
    };
    // pointerdown also covers opening in a new tab; click covers the keyboard.
    document.addEventListener("pointerdown", onPress, true);
    document.addEventListener("click", onPress, true);
    return () => {
      unsubscribe();
      document.removeEventListener("pointerdown", onPress, true);
      document.removeEventListener("click", onPress, true);
    };
  }, []);

  return null;
}
