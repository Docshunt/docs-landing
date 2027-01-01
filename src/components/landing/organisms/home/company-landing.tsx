"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { StartupProgramsStrip } from "@/components/site/molecules/startup-programs-strip/startup-programs-strip";
import type { WeeklyNoticesData } from "@/server/weekly-support-programs-model";
import { SiteFooter } from "@/components/site/organisms/site-footer/site-footer";
import { SiteHeader } from "@/components/site/organisms/site-header/site-header";
import { buildAppUrl } from "../../data";
import { trackLanding } from "../../data/analytics";
import { LandingBreak, LandingText } from "../../design-system/atoms";
import { LandingCopy, LandingMain, LandingSection } from "../../design-system/molecules";
import updateStyles from "../../templates/draft-landing-updates.module.css";
import { InterviewMarquee } from "../interview-marquee";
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
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    trackLanding("viewed", { placement: "main" });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <LandingShell draftLanding className={homeStyles.home}>
      <SiteHeader
        onStart={(event) => {
          event.preventDefault();
          window.location.assign(buildAppUrl());
        }}
      />
      <StartupProgramsStrip />
      <LandingPromotionBanner hidden={!pastHero} />

      <div className={homeStyles.content}>
        <LandingMain
          className={`draft-landing-main ${updateStyles.main} ${homeStyles.main}`}
          aria-label="독스헌트 기존 창업자용 사업계획서 AI"
        >
          <section id="notices" className={companyStyles.noticesSection} aria-label="이번 주 마감 지원사업">
            <WeeklyNoticesSection
              data={data}
              headingAs="h1"
              customHeading={{
                line1: "공고만 고르세요,",
                line2: "사업계획서는 써 드릴게요",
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
      <SiteFooter />
    </LandingShell>
  );
}
