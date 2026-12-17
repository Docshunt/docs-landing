"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { LandingBreak, LandingText } from "../../design-system/atoms";
import { LandingCopy, LandingSection } from "../../design-system/molecules";
import styles from "./home-features.module.css";

const step = (index: number, height?: number) => ({ "--i": index, ...(height && { "--h": `${height}%` }) }) as CSSProperties;

const bars = [
  ["2024", "1,000", 41],
  ["2025", "1,200", 49],
  ["2026", "1,440", 59],
  ["2027", "1,728", 71],
  ["2028", "2,074", 84],
  ["2029", "2,488", 100],
] as const;

const documentSections = [
  ["목표 시장 진입 전략", "창업 커뮤니티 설명회로 초기 사용자 확보", "창업지원기관에 기관용 이용권 공급"],
  ["자금 조달 계획", "정부지원금 1억 원, 자기부담금 4천만 원", "개발과 마케팅 비용으로 나누어 집행"],
  ["추진 일정", "1분기 시범 운영, 2분기 정식 출시", "3분기 제휴 확대, 4분기 해외 시장 검증"],
] as const;

const answers = [
  ["경쟁사와 무엇이 다른가요?", "범용 챗봇은 공고 양식을 몰라요. 저희는 한글 양식을 읽어 칸마다 맞게 채워요."],
  ["목표 시장은 어느 정도인가요?", "지원사업 신청은 한 해 약 30만 건이에요. 먼저 4만 곳을 노려요."],
  ["고객을 어떻게 모을 계획인가요?", "창업지원센터 설명회에서 무료 체험을 열어요."],
] as const;

/** Shows the finished picture; plays once on hover, or once when a touch screen scrolls to it. */
function FeatureCard({ title, body, label, children }: { title: string; body: string; label: string; children: ReactNode }) {
  const figure = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = figure.current;
    if (!element || window.matchMedia("(hover: hover)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.7 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      className="draft-workflow-card"
      onPointerEnter={(event) => event.pointerType === "mouse" && setPlaying(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setPlaying(false)}
    >
      <div className={`draft-workflow-image ${styles.image}`} ref={figure} role="img" aria-label={label}>
        <div className={`${styles.figure} ${playing ? styles.playing : ""}`} aria-hidden="true">
          {children}
        </div>
      </div>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}

export function HomeFeaturesSection() {
  return (
    <LandingSection className={`draft-dark-workflow ${styles.section}`} labelledBy="draft-workflow-title">
      <LandingCopy inverted title="사업계획서, 작성부터 제출까지" titleId="draft-workflow-title">
        <LandingText>
          자료를 찾고, 정리하고, 제출 형식까지 맞추세요.
          <LandingBreak />
          다음 공고에는 저장한 사업 정보를 다시 활용하세요.
        </LandingText>
      </LandingCopy>
      <div className={`draft-workflow-grid ${styles.grid}`}>
        <FeatureCard
          title="단번에 이해되는 시각 자료"
          body="복잡한 사업 구조를 직관적인 이미지로 변환해 심사자에게 확실히 각인시킵니다."
          label="시장 규모를 적은 문장이 막대그래프로 바뀌는 화면"
        >
          <div className={styles.padded}>
            <b className={styles.lead}>시장 규모와 성장</b>
            <span className={styles.sentence}>
              <span className={styles.mark}>2024년 1,000억 원에서 2029년 2,488억 원</span>으로 커질 전망입니다.
            </span>
            <div className={styles.chart}>
              <b className={styles.lead}>5년 동안 2.5배 커지는 시장</b>
              <small>단위 억 원 · 2026년부터 전망값</small>
              <div className={styles.bars}>
                {bars.map(([year, value, height], index) => (
                  <div key={year} style={step(index, height)}>
                    <span className={styles.value}>{value}</span>
                    <span className={styles.bar} />
                    <span className={styles.year}>{year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard
          title="클릭 한 번, 서식 일괄 적용"
          body="매번 글꼴과 간격을 맞추는 수작업 없이, 한 번에 스타일을 적용해 내용에만 집중하세요."
          label="소제목 서식을 적용하면 문서의 소제목이 한꺼번에 바뀌는 화면"
        >
          <div className={styles.toolbar}>
            <span>소제목</span>
            <span className={styles.pill}>16pt</span>
            <span className={styles.pill}>굵게</span>
            <span className={styles.pill}>■</span>
            <span className={styles.apply}>적용</span>
          </div>
          <div className={styles.document}>
            <div className={styles.box}>3. 성장전략(Scale-up)</div>
            {documentSections.map(([title, ...lines]) => (
              <div className={styles.block} key={title}>
                <div className={styles.heading}>
                  <b className={styles.before}>• {title}</b>
                  <b className={styles.after}>{title}</b>
                </div>
                {lines.map((line) => (
                  <span className={styles.item} key={line}>
                    - {line}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </FeatureCard>

        <FeatureCard
          title="기존 사업 정보 자동 반영"
          body="저장된 핵심 정보를 새 공고 양식에 알아서 채워주어 처음부터 다시 쓰는 수고를 없앱니다."
          label="저장된 사업 정보로 새 공고의 질문이 채워지는 화면"
        >
          <div className={styles.padded}>
            <div className={styles.saved}>
              <small>저장된 사업 아이템</small>
              <b>AI 신청서 작성 서비스</b>
            </div>
            <div className={styles.questions}>
              {answers.map(([question, answer], index) => (
                <div key={question} style={step(index)}>
                  <b>{question}</b>
                  <div className={styles.answer}>
                    <span>{answer}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FeatureCard>
      </div>
    </LandingSection>
  );
}
