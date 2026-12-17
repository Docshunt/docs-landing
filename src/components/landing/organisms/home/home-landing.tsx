"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { WebinarStrip } from "@/components/site/molecules/webinar-strip/webinar-strip";
import { trackLanding } from "../../data/analytics";
import { rememberLandingAttribution } from "../../data/attribution";
import { LandingBreak, LandingText } from "../../design-system/atoms";
import { LandingCopy, LandingMain, LandingSection } from "../../design-system/molecules";
import updateStyles from "../../templates/draft-landing-updates.module.css";
import { InterviewMarquee } from "../interview-marquee";
import { LandingFooter } from "../landing-footer";
import { LandingHeader } from "../landing-header";
import { LandingPromotionBanner } from "../landing-promotion-banner";
import { LandingShell } from "../landing-shell";
import { ReviewedFaqSection } from "../reviewed-landing-content";
import { HomeDemoSection } from "./home-demo";
import { HomeFeaturesSection } from "./home-features";
import styles from "./home-landing.module.css";
import { HomeResultSection } from "./home-result";
import { LandingComposer } from "./landing-composer";

function StartSection({ placement }: { placement: "hero" | "final" }) {
  const first = placement === "hero";
  const Title = first ? "h1" : "h2";
  const titleId = `draft-${placement}-title`;
  return (
    <LandingSection className={`hero ${styles.start}`} labelledBy={titleId}>
      <div className={`hero-copy ${styles.startCopy}`}>
        <Title className="hero-title" id={titleId}>
          {first ? "모든 지원사업 사업계획서," : "사업계획서에 쓰던 시간,"}
          <br /> {first ? "한 줄로 시작하세요" : "이제 사업에 쓰세요"}
        </Title>
        <LandingComposer placement={placement} />
        <div className={styles.below}>
          <span>대표 15,000명이 선택한 독스헌트</span>
          <Link href="/support-programs">
            이번 주 마감 공고 보기
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </LandingSection>
  );
}

export function HomeLanding() {
  const main = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [onLight, setOnLight] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    rememberLandingAttribution();
    trackLanding("viewed", { placement: "main" });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 560);
      // The header turns dark-on-light while a light section is under it.
      const under = [...(main.current?.querySelectorAll("main > section") ?? [])].find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= 32 && bottom > 32;
      });
      setOnLight(Boolean(under && !under.matches(".hero, .draft-dark-workflow")));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    // iPhones do not send a click for taps on plain content, so listen to the pointer.
    const close = (event: PointerEvent) => {
      if (!(event.target instanceof Element && event.target.closest(".mobile-menu, .menu-button"))) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menuOpen]);

  return (
    <LandingShell draftLanding className={styles.home}>
      <LandingHeader
        mobileMenuOpen={menuOpen}
        onLogoClick={() => undefined}
        onStart={(event) => {
          const input = document.getElementById("landing-hero-line");
          if (!input) return;
          event.preventDefault();
          // Focus inside the tap itself, or iPhones keep the keyboard closed.
          input.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        scrolled={onLight}
      />
      <WebinarStrip />
      <LandingPromotionBanner hidden={!pastHero} />

      <div ref={main} className={styles.content}>
        <LandingMain className={`draft-landing-main ${updateStyles.main} ${styles.main}`} aria-label="독스헌트 사업계획서 AI">
          <StartSection placement="hero" />
          <HomeDemoSection />
          <HomeResultSection />
          <LandingSection className="draft-proof-section" labelledBy="draft-proof-title">
            <LandingCopy
              titleId="draft-proof-title"
              title={
                <>
                  똑똑한 대표들은 독스헌트로
                  <LandingBreak />
                  지원사업을 더 빠르게 준비합니다
                </>
              }
            >
              <LandingText className="draft-proof-intro">
                <span className="draft-proof-intro-desktop">
                  하루에 사업계획서 5개를 작성하는 대표부터, 첫 지원사업에 합격한 대표까지
                  <LandingBreak />
                  직접 사용해보며 그 진가를 확인해 보세요.
                </span>
                <span className="draft-proof-intro-mobile">
                  <span>하루에 사업계획서 5개를 작성하는 대표부터,</span>
                  <span>첫 지원사업에 합격한 대표까지</span>
                  <span>직접 사용해보며 그 진가를 확인해 보세요.</span>
                </span>
              </LandingText>
            </LandingCopy>
            <div className={styles.interviews}>
              <InterviewMarquee />
            </div>
          </LandingSection>
          <HomeFeaturesSection />
          <ReviewedFaqSection />
          <StartSection placement="final" />
        </LandingMain>
      </div>
      <LandingFooter />
    </LandingShell>
  );
}
