"use client";

import { useEffect } from "react";

import {
  currentCampaign,
  rememberLandingAttribution,
  subscribeLocationSearch,
  withBlogCtaCampaign,
  withCampaign,
} from "@/components/landing/data/attribution";
import { APP_URL } from "@/seo/metadata";

/**
 * Remembers the campaign a visitor arrived with and adds it to every app link they press,
 * including links inside blog HTML. A blog's default CTA tags yield to the visit's campaign.
 */
export function AppLinkCampaign() {
  useEffect(() => {
    rememberLandingAttribution();
    const unsubscribe = subscribeLocationSearch(() => rememberLandingAttribution());
    // The same anchor can be pressed again after a same-page query change.
    const blogLinks = new WeakMap<HTMLAnchorElement, { original: string; resolved: string }>();
    const onPress = (event: Event) => {
      rememberLandingAttribution();
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (link?.origin !== APP_URL) return;

      const campaign = currentCampaign();
      const blogSlug = link.classList.contains("dh-cta-button")
        ? link.closest<HTMLElement>("[data-blog-cta-slug]")?.dataset.blogCtaSlug
        : undefined;
      const previous = blogLinks.get(link);
      const original = previous?.resolved === link.href ? previous.original : link.href;
      const blogHref = blogSlug ? withBlogCtaCampaign(original, blogSlug, campaign) : undefined;
      if (blogHref === undefined) {
        link.href = withCampaign(link.href, campaign);
        return;
      }
      blogLinks.set(link, { original, resolved: blogHref });
      link.href = blogHref;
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
