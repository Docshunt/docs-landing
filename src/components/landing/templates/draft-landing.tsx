"use client";

import type { Attribution } from "@/components/landing/data/attribution";
import type { StartHandler } from "../data";
import { LandingMain } from "../design-system/molecules";
import { ReviewedFaqSection } from "../organisms/reviewed-landing-content";
import { ComposerHero, CursorDemo } from "../organisms/redesign/landing-intro";
import redesignStyles from "../organisms/redesign/landing-intro.module.css";
import styles from "./draft-landing-updates.module.css";
import {
  DraftFinalCtaSection,
  DraftHeroSection,
  DraftProofSection,
  DraftRefineSection,
  DraftSecuritySection,
  DraftStorySection,
  DraftWorkflowSection,
} from "../organisms/landing-draft-sections";

export function DraftLandingTemplate({
  attribution = {},
  onStart,
  selectedUpdates = false,
  redesign = false,
}: {
  attribution?: Attribution;
  onStart: StartHandler;
  selectedUpdates?: boolean;
  redesign?: boolean;
}) {
  return (
    <LandingMain
      className={`draft-landing-main${selectedUpdates ? ` ${styles.main}` : ""}${redesign ? ` ${redesignStyles.main}` : ""}`}
      aria-label="독스헌트 새 랜딩 시안"
    >
      {redesign ? (
        <>
          <ComposerHero attribution={attribution} />
          <CursorDemo />
        </>
      ) : (
        <DraftHeroSection onStart={onStart} selectedUpdates={selectedUpdates} />
      )}
      <DraftStorySection redesign={redesign} selectedUpdates={selectedUpdates} />
      <DraftProofSection showEyebrow={!redesign} marquee={selectedUpdates} />
      {!selectedUpdates && <DraftRefineSection />}
      <DraftWorkflowSection redesign={redesign} selectedUpdates={selectedUpdates} />
      {!selectedUpdates && <DraftSecuritySection selectedUpdates={selectedUpdates} />}
      {selectedUpdates && <ReviewedFaqSection />}
      <DraftFinalCtaSection attribution={attribution} redesign={redesign} onStart={onStart} selectedUpdates={selectedUpdates} />
    </LandingMain>
  );
}
