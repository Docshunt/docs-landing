import type { Attribution } from "@/components/landing/data/attribution";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LandingComposer } from "../landing-composer";
import styles from "./landing-intro.module.css";

export function ComposerHero({ attribution }: { attribution: Attribution }) {
  return (
    <section className={styles.hero} aria-labelledby="draft-hero-title">
      <h1 id="draft-hero-title">
        모든 지원사업 사업계획서,
        <br />한 줄로 시작하세요
      </h1>
      <LandingComposer mode="hero" attribution={attribution} />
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

function playRecording(video: HTMLVideoElement) {
  if (!video.hasAttribute("src")) video.src = "/docshunt-assets/landing/business-plan-ai-cursors.mp4";
  void video.play().catch(() => {});
}

export function CursorDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrolled = window.scrollY > 0;
    let visible = false;
    let cancelIdle: (() => void) | undefined;
    const update = () => {
      cancelIdle?.();
      if (document.hidden || !visible || motion.matches || pausedByUser.current || !scrolled) {
        video.pause();
        return;
      }
      const start = () => {
        if (!pausedByUser.current && !document.hidden && visible && !motion.matches) playRecording(video);
      };
      if (typeof window.requestIdleCallback === "function") {
        const idle = window.requestIdleCallback(start, { timeout: 1500 });
        cancelIdle = () => window.cancelIdleCallback(idle);
      } else {
        const timer = window.setTimeout(start, 250);
        cancelIdle = () => window.clearTimeout(timer);
      }
    };
    const onScroll = () => {
      if (window.scrollY < 1) return;
      scrolled = true;
      window.removeEventListener("scroll", onScroll);
      update();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = (entry?.intersectionRatio ?? 0) >= 0.25;
        update();
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(video);
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelIdle?.();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, []);
  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) playRecording(video);
    else video.pause();
  };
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
      <div className={styles.window}>
        <div className={styles.chrome}>
          <i />
          <i />
          <i />
          <button
            className={styles.playback}
            type="button"
            onClick={togglePlayback}
            aria-controls="generation-demo-recording"
            aria-label={playing ? "초안 작성 영상 일시정지" : "초안 작성 영상 재생"}
          >
            {playing ? "Ⅱ" : "▶"}
          </button>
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
          id="generation-demo-recording"
          aria-label="다섯 AI 커서가 입력한 사업 정보를 사업계획서 양식에 옮겨 초안을 작성하는 모습"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
    </section>
  );
}
