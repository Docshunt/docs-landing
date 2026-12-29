import Link from "next/link";

import { GuideLink } from "@/components/site/molecules/guide/guide-rich-text";
import { sampleBusinessPlans, sampleWritingSections } from "@/data/sample-business-plans";

import styles from "./sample-writing-guide.module.css";

export function SampleWritingGuide() {
  return (
    <section className={styles.guide} aria-labelledby="sample-writing-title">
      <nav className={styles.jump} aria-label="사업계획서 예시 바로가기">
        <a href="#sample-writing-title">PSST 예문</a>
        <a href="#sample-forms">지원사업별 작성 예</a>
        <a href="#sample-pdfs">영문 PDF 2종</a>
      </nav>
      <h2 id="sample-writing-title">PSST 사업계획서는 어떻게 쓰나요?</h2>
      <p>
        PSST는 문제 인식(Problem), 실현 가능성(Solution), 성장 전략(Scale-up), 팀 구성(Team)의 첫 글자를 딴 말입니다. 앞에서 짚은 문제를
        뒤에서 누가 어떻게 해결하는지 확인하세요.
      </p>
      {sampleWritingSections.map(({ title, example, tip, page, section }, index) => (
        <section className={styles.item} key={title}>
          <h3>
            {index + 1}. {title}
          </h3>
          <p>{example}</p>
          <p className={styles.tip}>
            <strong>내 계획서에 적용</strong> {tip}
          </p>
          <a href={`${sampleBusinessPlans.airbnc.href}#page=${page}`} target="_blank" rel="noopener noreferrer">
            Airbnc PDF {page}쪽 · {section} (새 탭)
          </a>
        </section>
      ))}
      <h2 id="sample-forms">지원사업 양식에는 어떻게 옮겨 쓰나요?</h2>
      <p>아래 일정과 금액은 2026년 양식에 맞춰 만든 가상 예시입니다. 지원할 때는 해당 연도의 모집공고와 첨부 양식을 확인하세요.</p>
      <section className={styles.item}>
        <h3>2026년 초기창업패키지 일반형 · 일정표 두 개 구분하기</h3>
        <p>
          실현 가능성에는 협약기간에 끝낼 일과 산출물을 적습니다. 성장전략에는 그 결과를 바탕으로 사업을 어떻게 확장할지까지 보여줍니다.
        </p>
        <dl className={styles.tip}>
          <dt>사업추진 일정(협약기간 내)</dt>
          <dd>1~2개월 차에 숙소 등록과 예약·결제가 가능한 시제품 1개를 만든다. 3개월 차에 집주인 10명과 시범 운영한다.</dd>
          <dt>사업추진 일정(전체 사업단계)</dt>
          <dd>첫해에는 한 지역에서 시제품을 검증한다. 예약 취소율이 5% 이하로 3개월간 유지되면 이듬해 인접 지역 두 곳으로 넓힌다.</dd>
        </dl>
        <GuideLink
          href="/guides/early-startup-package#full-example"
          label="일반현황부터 팀 구성까지 채운 초기창업패키지 사업계획서 예시 보기"
        />
        <a
          href="https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176019"
          target="_blank"
          rel="noopener noreferrer"
        >
          2026년 공고 원문 · 별첨 1 (새 탭)
        </a>
      </section>
      <section className={styles.item}>
        <h3>2026년 청년창업사관학교 기본과정 · 매출 목표 맞추기</h3>
        <p>
          일반현황과 3-2-3의 매출 목표는 신청 연도 11월 30일 기준으로 맞춥니다. 두 칸 모두 단위가 백만 원이므로 목표가 2천만 원이면 20을
          적습니다.
        </p>
        <dl className={styles.tip}>
          <dt>목표 계산</dt>
          <dd>예약 2,000건 × 평균 예약 금액 10만 원 × 양쪽 수수료율 합계 10% = 수수료 매출 2천만 원</dd>
          <dt>3-2-3 달성 방안</dt>
          <dd>지역 숙소 100곳을 모집하고 관광 안내소와 제휴해 11월 말까지 숙소당 평균 20건의 예약을 성사시킨다.</dd>
        </dl>
        <GuideLink
          href="/guides/youth-startup-academy#full-example"
          label="과제 개요부터 팀 구성까지 채운 청년창업사관학교 사업계획서 예시 보기"
        />
        <a
          href="https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176107"
          target="_blank"
          rel="noopener noreferrer"
        >
          2026년 공고 원문 · 첨부 3 (새 탭)
        </a>
      </section>
      <section className={styles.item}>
        <h3>2026년 창업도약패키지 일반형&nbsp;· 매출 실적과 추정 매출 나누기</h3>
        <p>
          이미 번 돈은 2-2의 매출 실적 표에, 협약기간에 벌 돈은 3-1의 추정 매출 표에 적습니다. 두 표의 가격과 고객 이름을 똑같이 씁니다.
        </p>
        <dl className={styles.tip}>
          <dt>2-2 매출 실적</dt>
          <dd>숙소 관리 구독 50곳 × 12개월 × 월 5만 원 = 3,000만 원</dd>
          <dt>3-1 추정 매출</dt>
          <dd>기존 50곳 × 10개월 × 월 5만 원 = 2,500만 원, 새 숙소 20곳 × 4개월 × 월 5만 원 = 400만 원</dd>
        </dl>
        <GuideLink
          href="/guides/startup-leap-package#full-example"
          label="일반현황부터 기업 구성까지 채운 창업도약패키지 사업계획서 예시 보기"
        />
        <a
          href="https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176065"
          target="_blank"
          rel="noopener noreferrer"
        >
          2026년 공고 원문 · 별첨 1 (새 탭)
        </a>
      </section>
      <section className={styles.item}>
        <h3>2026년 창업중심대학 지역기반&nbsp;· 산출물과 완료일 맞추기</h3>
        <p>2-2의 단기 산출물은 최종 점검의 기준입니다. 형태, 수량, 완료일을 적고 3-3-2의 일정표에도 같은 날짜를 씁니다.</p>
        <dl className={styles.tip}>
          <dt>2-2 최종 산출물(단기)</dt>
          <dd>숙소 출입 단말기 시제품 10대, 9월 30일까지</dd>
          <dt>3-3-2 추진 일정</dt>
          <dd>5~6월 설계, 7~9월 시제품 10대 제작, 10~11월 숙소 5곳에서 시험</dd>
        </dl>
        <GuideLink
          href="/guides/startup-central-university#full-example"
          label="일반현황부터 외부 네트워크까지 채운 창업중심대학 사업계획서 예시 보기"
        />
        <a
          href="https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176503"
          target="_blank"
          rel="noopener noreferrer"
        >
          2026년 공고 원문 · 별첨 1 (새 탭)
        </a>
      </section>
      <p className={styles.related}>
        첫 문장에 쓸 근거가 필요하다면{" "}
        <Link href="/blog_detail/customer-interview-evidence-business-plan">고객 인터뷰를 근거 문장으로 바꾸는 법</Link>을 참고하세요.
      </p>
    </section>
  );
}
