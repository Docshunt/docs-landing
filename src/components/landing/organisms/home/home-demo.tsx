"use client";

import { useEffect, useRef, useState } from "react";

import { LandingBreak, LandingText } from "../../design-system/atoms";
import { LandingCopy, LandingSection } from "../../design-system/molecules";
import styles from "./home-landing.module.css";

// On phones only the 600px wide document part of the 1440px screen is shown.
const SCREEN = { width: 1440, x: 0, y: 0, src: "/docshunt-assets/landing/draft-writing-demo.html" };
const DOCUMENT = { width: 600, x: 670, y: 112, src: `${SCREEN.src}#document` };

export function HomeDemoSection() {
  const view = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [width, setWidth] = useState(0);
  const [phone, setPhone] = useState(false);

  // The demo runs timers, so it only exists while it is near the screen.
  useEffect(() => {
    const element = view.current;
    if (!element) return;
    const visibility = new IntersectionObserver(([entry]) => setNear(entry?.isIntersecting ?? false), { rootMargin: "300px 0px" });
    const size = new ResizeObserver(() => {
      setWidth(element.clientWidth);
      setPhone(window.matchMedia("(max-width: 767.98px)").matches);
    });
    visibility.observe(element);
    size.observe(element);
    return () => {
      visibility.disconnect();
      size.disconnect();
    };
  }, []);

  const crop = phone ? DOCUMENT : SCREEN;
  const scale = width / crop.width;

  return (
    <LandingSection className={styles.demo!} labelledBy="landing-demo-title">
      <LandingCopy
        titleId="landing-demo-title"
        title={
          <>
            공고 양식 그대로,
            <LandingBreak />
            AI들이 나눠서 채워요
          </>
        }
      >
        <LandingText>
          공고 분석, 시장 조사, 표 만들기, 문장 쓰기, 검토까지
          <LandingBreak />
          각자 맡은 칸을 동시에 채워 3분이면 초안이 나와요.
        </LandingText>
      </LandingCopy>
      <div className={styles.window}>
        <div className={styles.windowBar} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.view} ref={view}>
          {near && width > 0 && (
            <iframe
              key={crop.src}
              src={crop.src}
              title="독스헌트가 사업계획서 초안을 쓰는 모습"
              tabIndex={-1}
              inert
              style={{ transform: `scale(${scale}) translate(${-crop.x}px, ${-crop.y}px)` }}
            />
          )}
        </div>
      </div>
    </LandingSection>
  );
}
