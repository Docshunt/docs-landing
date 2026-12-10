"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";

import { LandingFooter, LandingHeader, LandingShell } from "../organisms";
import { buildAppUrl, type LandingPageClientProps } from "../data";
import { rememberLandingAttribution, type Attribution } from "../data/attribution";
import { DraftLandingTemplate, LegacyLandingTemplate } from "../templates";
import { ReviewedLandingTemplate } from "../templates/reviewed-landing";
import { LandingPromotionBanner } from "../organisms/landing-promotion-banner";
import { WebinarStrip } from "@/components/site/molecules/webinar-strip/webinar-strip";

function focusHero(event: MouseEvent<HTMLAnchorElement>) {
  const input = document.getElementById("landing-hero-line");
  if (!input) return;
  event.preventDefault();
  input.focus({ preventScroll: true });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  if (!reducedMotion) {
    input
      .closest("form")
      ?.animate([{ boxShadow: "0 0 0 5px var(--color-primary)" }, { boxShadow: "0 0 0 14px transparent" }], { duration: 900 });
  }
}

export function LandingPageClient({
  initialDraft = false,
  attribution = {},
  reviewed = false,
  redesign = false,
  selectedUpdates = false,
  showNavigation = true,
}: LandingPageClientProps & {
  attribution?: Attribution;
  reviewed?: boolean;
  redesign?: boolean;
  selectedUpdates?: boolean;
  showNavigation?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [draftLanding, setDraftLanding] = useState(initialDraft);
  const logoTapCountRef = useRef(0);
  const logoTapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const threshold = redesign ? 560 : window.matchMedia("(max-width: 767px)").matches ? 780 : 1080;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [redesign]);

  useEffect(() => {
    return () => {
      if (logoTapTimerRef.current) {
        window.clearTimeout(logoTapTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    rememberLandingAttribution();
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const draftQueryEnabled = new URLSearchParams(window.location.search).get("draft") === "1";
      setDraftLanding(initialDraft || pathname === "/new-landing" || draftQueryEnabled);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialDraft, pathname]);

  const handleStart = (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    event.preventDefault();
    window.location.assign(buildAppUrl());
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (initialDraft) {
      return;
    }

    event.preventDefault();
    if (logoTapTimerRef.current) {
      window.clearTimeout(logoTapTimerRef.current);
    }

    logoTapCountRef.current += 1;
    if (logoTapCountRef.current >= 5) {
      logoTapCountRef.current = 0;
      const nextDraftLanding = !draftLanding;
      const nextPath = nextDraftLanding ? "/new-landing" : "/";
      setDraftLanding(nextDraftLanding);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.push(nextPath);
      return;
    }

    logoTapTimerRef.current = window.setTimeout(() => {
      logoTapCountRef.current = 0;
    }, 1400);
  };

  return (
    <LandingShell draftLanding={draftLanding} redesign={redesign}>
      {showNavigation && (
        <LandingHeader
          mobileMenuOpen={mobileMenuOpen}
          onLogoClick={handleLogoClick}
          startHref={redesign ? "#landing-hero-line" : undefined}
          onStart={redesign ? focusHero : handleStart}
          onToggleMenu={() => setMobileMenuOpen((value) => !value)}
          scrolled={scrolled}
        />
      )}

      {showNavigation && pathname === "/" && <WebinarStrip />}
      {showNavigation && pathname === "/" && <LandingPromotionBanner hidden={redesign && !scrolled} />}

      {reviewed ? (
        <ReviewedLandingTemplate onStart={handleStart} />
      ) : draftLanding ? (
        <DraftLandingTemplate attribution={attribution} redesign={redesign} onStart={handleStart} selectedUpdates={selectedUpdates} />
      ) : (
        <LegacyLandingTemplate onStart={handleStart} />
      )}

      <LandingFooter />
    </LandingShell>
  );
}
