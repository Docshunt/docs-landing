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
    title: "문제 인식",
    example: "여행자는 현지 생활을 경험할 숙소를 찾기 어렵다. 빈방을 빌려주고 싶은 집주인도 대금을 받지 못하거나 집이 파손될까 걱정한다.",
    tip: "양쪽 고객이 거래를 망설인 이유를 나눠 보세요. 인터뷰에서 실제로 예약이나 등록을 포기한 순간을 찾으면 첫 문장이 됩니다.",
    page: 3,
    section: "1-2 문제 정의",
  },
  {
    title: "실현 가능성",
    example:
      "집주인이 빈방 사진과 가격을 올리면 여행자가 지역과 날짜로 숙소를 찾아 예약하고 결제한다. 숙박이 끝나면 양쪽이 서로 후기를 남긴다.",
    tip: "시제품으로 무엇을 검증할지 정하세요. 예를 들어 처음 방문한 사람이 도움 없이 예약을 마치는지, 어느 단계에서 멈추는지 기록합니다.",
    page: 6,
    section: "2-2 핵심 기능",
  },
  {
    title: "성장 전략",
    example: "숙소 예약이 성사되면 예약 금액에 따라 여행자와 집주인 양쪽에서 수수료를 받는다.",
    tip: "첫 고객을 모을 지역과 방법을 정하세요. 그 지역에서 몇 건의 예약이 성사돼야 목표 수수료 매출에 도달하는지 계산합니다.",
    page: 13,
    section: "가격 정책",
  },
  {
    title: "팀 구성",
    example:
      "운영 책임자가 이용 중 겪은 불편을 모아 기술 책임자와 대표에게 전달한다. 기술 책임자는 서비스를 개선하고 대표는 운영 전략을 조정한다.",
    tip: "실현 가능성에서 정한 검증 과제마다 담당자를 붙이세요. 예약을 중단한 고객에게 누가 이유를 묻고, 누가 결제 화면을 고칠지 적습니다.",
    page: 30,
    section: "4-3 팀 역량과 협업",
  },
] as const;
