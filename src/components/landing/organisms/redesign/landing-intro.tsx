import Link from "next/link";
import { useEffect, useRef } from "react";
import { LandingComposer } from "../landing-composer";
import styles from "./landing-intro.module.css";

export function ComposerHero() {
  return (
    <section className={styles.hero} aria-labelledby="draft-hero-title">
      <h1 id="draft-hero-title">
        모든 지원사업 사업계획서,
        <br />한 줄로 시작하세요
      </h1>
      <LandingComposer mode="hero" />
      <p className={styles.proofLine}>
        대표 15,000명이 선택한 독스헌트
        <span aria-hidden="true">·</span>
        <Link href="/support-programs?deadline=this-week" prefetch={false}>
          이번 주 마감 공고 보기 ›
        </Link>
      </p>
    </section>
  );
}

export function CursorDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (motion.matches || !visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = "/docshunt-assets/landing/business-plan-ai-cursors.mp4";
      void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    observer.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);
  return (
    <section className={styles.demo} aria-labelledby="generation-demo-title">
      <h2 id="generation-demo-title">
        한 줄을 넣으면,
        <br />
        AI들이 나눠서 양식을 채워요
      </h2>
      <p>
        공고 분석, 시장 조사, 표 만들기, 문장 쓰기, 검토까지
        <br />
        각자 맡은 칸을 동시에 채워 1분이면 초안이 나와요.
      </p>
      <div className={styles.window} role="img" aria-label="다섯 AI 커서가 입력한 사업 정보를 사업계획서 양식에 옮겨 초안을 작성하는 모습">
        <div className={styles.chrome} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <video
          className={styles.recording}
          ref={videoRef}
          width={1440}
          height={1000}
          poster="/docshunt-assets/landing/business-plan-ai-cursors-poster.webp"
          preload="none"
          muted
          playsInline
          loop
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
