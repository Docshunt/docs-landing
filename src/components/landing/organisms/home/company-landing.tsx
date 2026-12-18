"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { WebinarStrip } from "@/components/site/molecules/webinar-strip/webinar-strip";
import type { WeeklyNoticesData } from "@/server/weekly-support-programs-model";
import { trackLanding } from "../../data/analytics";
import { LandingBreak, LandingText } from "../../design-system/atoms";
import { LandingCopy, LandingMain, LandingSection } from "../../design-system/molecules";
import updateStyles from "../../templates/draft-landing-updates.module.css";
import { InterviewMarquee } from "../interview-marquee";
import { LandingFooter } from "../landing-footer";
import { LandingHeader } from "../landing-header";
import { LandingPromotionBanner } from "../landing-promotion-banner";
import { LandingShell } from "../landing-shell";
import { ReviewedFaqSection } from "../reviewed-landing-content";
import { WeeklyNoticesSection } from "../weekly-notices/weekly-notices-section";
import companyStyles from "./company-landing.module.css";
import { HomeDemoSection } from "./home-demo";
import { HomeFeaturesSection } from "./home-features";
import homeStyles from "./home-landing.module.css";
import { HomeResultSection } from "./home-result";
import { LandingComposer } from "./landing-composer";

export function CompanyLanding({ data }: { data: WeeklyNoticesData }) {
  const main = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [onLight, setOnLight] = useState(true);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    trackLanding("viewed", { placement: "main" });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 360);
      const under = [...(main.current?.querySelectorAll("main > section") ?? [])].find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= 32 && bottom > 32;
      });
      setOnLight(!under || !under.matches(".hero, .draft-dark-workflow"));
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
    const close = (event: PointerEvent) => {
      if (!(event.target instanceof Element && event.target.closest(".mobile-menu, .menu-button"))) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menuOpen]);

  const scrollToNotices = () => {
    const el = document.getElementById("notices");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <LandingShell draftLanding className={homeStyles.home}>
      <LandingHeader
        mobileMenuOpen={menuOpen}
        onLogoClick={() => undefined}
        onStart={(event) => {
          event.preventDefault();
          scrollToNotices();
        }}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        scrolled={onLight}
      />
      <WebinarStrip />
      <LandingPromotionBanner hidden={!pastHero} />

      <div ref={main} className={homeStyles.content}>
        <LandingMain
          className={`draft-landing-main ${updateStyles.main} ${homeStyles.main}`}
          aria-label="독스헌트 기존 창업자용 사업계획서 AI"
        >
          <section id="notices" className={companyStyles.noticesSection} aria-label="이번 주 마감 지원사업">
            <WeeklyNoticesSection
              data={data}
              headingAs="h1"
              showFreeBanner
              customHeading={{
                line1: "공고만 고르세요,",
                line2: "사업계획서는 써 드릴게요",
                leadSuffix: `${data.thisWeekEndLabel}까지 마감순 · 몇 가지 질문에 답하면 공고 양식 그대로 채워 드려요.`,
              }}
            />
          </section>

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
            <div className={homeStyles.interviews}>
              <InterviewMarquee />
            </div>
          </LandingSection>

          <HomeFeaturesSection />
          <ReviewedFaqSection />

          <LandingSection className={`hero ${homeStyles.start}`} labelledBy="draft-final-title">
            <div className={`hero-copy ${homeStyles.startCopy}`}>
              <h2 className="hero-title" id="draft-final-title">
                사업계획서에 쓰던 시간,
                <br /> 이제 사업에 쓰세요
              </h2>
              <LandingComposer placement="final" />
              <div className={homeStyles.below}>
                <span>대표 15,000명이 선택한 독스헌트</span>
                <Link href="/this-week">
                  이번 주 마감 공고 보기
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </LandingSection>
        </LandingMain>
      </div>
      <LandingFooter />
    </LandingShell>
  );
}
