export const sampleBusinessPlans = {
  docsHunt: {
    title: "DocsHunt AI",
    href: "/docshunt-assets/samples/docshunt-ai-business-plan.pdf",
    pages: 31,
    focus: "문서 자동화 서비스",
    description:
      "고객의 반복 업무를 줄이는 제품이라면, 양식마다 같은 내용을 다시 쓰는 문제를 초안 생성과 양식 변환에 연결한 이 예시를 보세요.",
  },
  airbnc: {
    title: "Airbnc",
    href: "/docshunt-assets/samples/airbnc-business-plan.pdf",
    pages: 30,
    focus: "숙소 공유 플랫폼",
    description: "서로 다른 두 고객군을 연결하는 서비스라면, 여행자와 호스트의 문제를 나눠 쓰고 예약 수수료로 연결한 이 예시를 보세요.",
  },
} as const;

export const sampleWritingSections = [
  {
    title: "1. 문제 인식",
    example: "창업팀은 투자사와 지원기관의 양식이 달라 같은 사업 내용을 여러 번 다시 작성한다.",
    tip: "고객이 반복하는 일 한 가지를 고르세요. 최근 작성한 문서와 작업 기록을 바탕으로 제출처 수, 재작성에 걸린 시간, 현재 쓰는 대안을 적으세요.",
    source: sampleBusinessPlans.docsHunt,
    page: 3,
    section: "1-2 문제 정의",
  },
  {
    title: "2. 실현 가능성",
    example: "호스트가 숙소를 등록하면 여행자가 검색해 예약·결제하고, 숙박 뒤 양쪽이 서로 후기를 남긴다.",
    tip: "고객이 서비스를 쓰기 시작해 결과를 얻기까지의 순서를 쓰세요. 예약과 결제처럼 첫 시제품에서 확인할 범위를 정하고, 사용자가 도움 없이 예약을 마치는지 기록하세요.",
    source: sampleBusinessPlans.airbnc,
    page: 6,
    section: "2-2 핵심 기능",
  },
  {
    title: "3. 성장 전략",
    example: "여행자와 호스트의 숙소 예약이 성사될 때 거래 수수료가 발생한다.",
    tip: "첫 거래가 일어날 지역과 고객을 좁히고 어디서 양쪽 고객을 모을지 적으세요. 예상 매출은 완료 예약 건수 × 평균 예약 금액 × 수수료율로 계산하고, 각 값이 관측치인지 가정인지 표시하세요.",
    source: sampleBusinessPlans.airbnc,
    page: 11,
    section: "3-1 비즈니스 모델",
  },
  {
    title: "4. 팀 구성",
    example: "기술 책임자는 예약 플랫폼을 개발하고, 운영 책임자는 고객 문의에서 발견한 예약 문제를 개발팀에 전달한다.",
    tip: "팀원마다 이번 사업에서 맡을 산출물과 그 일을 해본 근거를 한 줄씩 적으세요. 아직 담당자가 없는 과업에는 채용이나 협업 시점을 붙이세요.",
    source: sampleBusinessPlans.airbnc,
    page: 30,
    section: "4-3 팀 핵심 역량과 시너지",
  },
] as const;
