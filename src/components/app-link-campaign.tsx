"use client";

import { useEffect } from "react";

import { currentCampaign, rememberLandingAttribution, subscribeLocationSearch, withCampaign } from "@/components/landing/data/attribution";
import { APP_URL } from "@/seo/metadata";

/**
 * Remembers the campaign a visitor arrived with and adds it to every app link they press,
 * including links inside blog HTML. Links that already carry a utm are left alone, except the blog form buttons.
 */
export function AppLinkCampaign() {
  useEffect(() => {
    rememberLandingAttribution();
    const unsubscribe = subscribeLocationSearch(() => rememberLandingAttribution());
    const onPress = (event: Event) => {
      rememberLandingAttribution();
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (link?.origin === APP_URL) link.href = withCampaign(link.href, currentCampaign());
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
