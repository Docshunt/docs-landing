import type { GuideBlock, GuideSection } from "../types";

/**
 * 2027 양식이 나오면 바꿀 자리. 앱에서 2027 양식이 열리는 것을 확인한 뒤 한꺼번에 바꾼다.
 * 비율(limits)이나 협약기간이 달라지면 아래 SETS·budget과 일정표, 산출물 완료일도 맞춘다.
 * 본문에서 "2026년 공고"와 "8개월"로 찾아 협약기간과 베껴 쓰기 제재를, "2,000만 원", "시금형", "재료비"로 찾아 관리지침 내용을 새 공고와 대조한다.
 * src/seo/crawler-content.ts의 "2026년 창업중심대학 지역기반 양식"과 /sample의 2026년 문장도 함께 바꾼다.
 */
const FORM = {
  label: "2026년 지역기반 공고 양식",
  noticeUrl: "https://www.k-startup.go.kr/web/contents/bizpbanc-deadline.do?schM=view&pbancSn=176503",
  appPath: "/f/template?detailNoticeId=88431467-7474-f740-69c6-872521a12c5f",
  buttonLabel: "2026년 양식에 내 사업 넣어 보기",
  buttonUntil: "2027-12-31T23:59:59+09:00",
  /** 창업기업의 총사업비 대비 비율. 예비창업자는 자부담이 없다. */
  limits: { governmentMax: 70, cashMin: 10, inKindMax: 20 },
} as const;

const comma = (amount: number) => amount.toLocaleString("ko-KR");

/** 상자 수(세트). 산출물, 일정, 매출, 사업비가 함께 쓴다. */
const SETS = { trial: 30, sale: 150, spare: 20, nextYear: 500 };
const setTotal = SETS.trial + SETS.sale + SETS.spare;

/** 단위: 만 원 */
const PRICE = 19;
const PACKING = { months: 3, monthly: 220 };
const packingCost = PACKING.months * PACKING.monthly;
const UNIT = { wood: 5, cutting: 3.5, lining: 3.5 };
const outsidePerSet = UNIT.wood + UNIT.cutting + UNIT.lining;
const costPerSet = outsidePerSet + packingCost / setTotal;
const marginPerSet = PRICE - costPerSet;
const sales = SETS.sale * PRICE;
const nextYearSales = SETS.nextYear * PRICE;
const nextYearCost = SETS.nextYear * outsidePerSet;

/** 단위: 만 원. 금액은 집행 계획의 곱셈과 같아야 한다. */
const budget = [
  { item: "재료비", plan: `목재 ${setTotal}세트 × ${UNIT.wood}만 원`, government: setTotal * UNIT.wood, cash: 0, inKind: 0 },
  { item: "재료비", plan: `방수 천과 흙 ${setTotal}세트 × 35,000원`, government: 0, cash: setTotal * UNIT.lining, inKind: 0 },
  { item: "외주용역비", plan: "연결 부품 시금형 1벌", government: 1400, cash: 0, inKind: 0 },
  { item: "외주용역비", plan: `목재 가공 ${setTotal}세트 × 35,000원`, government: setTotal * UNIT.cutting, cash: 0, inKind: 0 },
  { item: "외주용역비", plan: "조립 설명서와 영상 1벌", government: 240, cash: 0, inKind: 0 },
  { item: "지급수수료", plan: "안전 시험 3종 × 150만 원", government: 3 * 150, cash: 0, inKind: 0 },
  { item: "광고선전비", plan: "시범 기관 10곳의 사용 사진과 안내 자료 × 45만 원", government: 10 * 45, cash: 0, inKind: 0 },
  {
    item: "인건비(검수·포장 직원)",
    plan: `1명 × ${PACKING.months}개월 × ${PACKING.monthly}만 원`,
    government: packingCost,
    cash: 0,
    inKind: 0,
  },
  { item: "인건비(대표자)", plan: "월 250만 원 × 8개월 × 참여율 70%", government: 0, cash: 0, inKind: (250 * 8 * 70) / 100 },
];

const sum = (key: "government" | "cash" | "inKind") => budget.reduce((total, row) => total + row[key], 0);
const [government, cash, inKind] = [sum("government"), sum("cash"), sum("inKind")];
const total = government + cash + inKind;
const won = (amount: number) => (amount ? comma(amount) : "-");
const share = (amount: number) => (amount / total) * 100;

if (share(government) > FORM.limits.governmentMax || share(cash) < FORM.limits.cashMin || share(inKind) > FORM.limits.inKindMax) {
  throw new Error("창업중심대학 작성 예시의 사업비가 공고의 자부담 비율을 벗어났습니다.");
}

const formLink = { path: FORM.appPath, label: FORM.buttonLabel, until: FORM.buttonUntil, note: "초안 전체 보기는 Pro 이상 유료" };

const blocks: GuideBlock[] = [
  {
    type: "paragraph",
    text: `공구 없이 조립하는 텃밭 상자를 만들어 어린이집과 학교에 파는 2년 차 회사를 예로 들어 [${FORM.label}](${FORM.noticeUrl})을 일반현황부터 외부 네트워크까지 채웠습니다. 독스헌트 AI가 쓴 초안을 다시 줄이고 숫자를 맞춘 가상 예시입니다. 회사, 설문, 시험 기록, 매출, 금액은 모두 지어낸 것이며 선정된 사업계획서가 아닙니다.`,
  },
  {
    type: "paragraph",
    text: "예비창업자가 아니라 이미 사업자등록을 한 창업기업의 예시라서 자부담이 들어 있습니다. 기업명과 소재지, 지원 분야 선택, 이미지, 직원별 경력은 뺐으니 직접 채워야 합니다.",
  },
  {
    type: "filledForm",
    title: "일반현황",
    content: [
      {
        type: "table",
        caption: "일반현황 (일부)",
        columns: ["양식의 칸", "채운 내용"],
        rows: [
          ["창업아이템명", "못과 공구 없이 끼워서 조립하고 겨울에는 풀어 두는 텃밭 상자"],
          ["산출물 (협약기간 내 목표)", `텃밭 상자(${setTotal}세트), 조립 설명서와 영상(1벌)`],
          [
            "총 사업비 구성 계획",
            `정부지원 ${government / 100}백만 원 + 현금 ${cash / 100}백만 원 + 현물 ${inKind / 100}백만 원 = ${total / 100}백만 원`,
          ],
          ["팀 구성 현황", "상담·납품 직원 1명(완료), 검수·포장 직원 1명(예정 '26.8)"],
        ],
      },
    ],
    formLink,
    why: `산출물을 형태와 개수로 적었습니다. ${setTotal}세트는 뒤의 산출물 표, 일정표, 사업비 표에 같은 숫자로 다시 나옵니다.`,
    swap: "협약이 끝나는 날 세어 볼 수 있는 결과물로 바꾸세요. 지금 있는 직원은 '완료', 뽑을 직원은 '예정'과 채용할 달을 적습니다.",
    check: "소재지 칸에는 앱의 회사 정보에 저장해 둔 주소가 들어갈 수 있으니 지금 본점 주소가 맞는지 보세요.",
  },
  {
    type: "filledForm",
    title: "창업아이템 개요(요약)",
    content: [
      {
        type: "table",
        caption: "창업아이템 개요 (일부)",
        columns: ["양식의 칸", "채운 내용"],
        rows: [
          [
            "아이템 개요",
            `나무판을 연결 부품에 끼워 세우는 텃밭 상자. 교사 1명이 20분 안에 조립하는 것이 목표. 겨울에는 풀어서 쌓아 두고, 부러진 판만 바꿈. 1세트 ${PRICE}만 원.`,
          ],
          ["배경 및 필요성", "지금 상자는 공구로 2명이 70분을 조립함. 담당자 15명 중 11명이 겨울에 둘 자리가 없다고 답함."],
          [
            "현황 및 구체화 방안",
            `손으로 만든 상자 24개를 어린이집·학교 8곳에 한 학기 빌려줌. 협약기간에 연결 부품과 안전 시험을 마치고 ${setTotal}세트를 만듦.`,
          ],
          [
            "목표시장 및 사업화 전략",
            `지역 어린이집과 초등학교에 직접 판매. 새 기관 10곳의 시범 사용 뒤 30곳에 ${SETS.sale}세트, 매출 ${comma(sales)}만 원.`,
          ],
        ],
      },
    ],
    why: "아직 확인하지 않은 20분에는 '목표'라고 붙였습니다. 이미 확인한 70분과 앞으로 확인할 20분이 섞이지 않습니다.",
    swap: "본문을 다 쓴 뒤 마지막에 채우세요. 본문에 있는 숫자만 가져옵니다.",
  },
  {
    type: "filledForm",
    title: "1-1. 창업아이템 배경 및 필요성",
    content: [
      {
        type: "points",
        heading: "외부 배경: 세우기 힘들고, 겨울에 둘 곳이 없음",
        items: [
          "어린이집·학교 8곳에 상자를 빌려줘 보니 조립할 때마다 공구를 든 어른 2명이 70분을 씀.",
          "담당자 15명에게 물으니 11명이 겨울에 상자를 둘 자리가 없다고 답함.",
        ],
      },
      {
        type: "points",
        heading: "내부 배경: 가구 공방에서 9년 일하며 익힌 끼움 구조",
        items: [
          "대표자가 가구 공방에서 9년 동안 목재 가공과 제작을 맡음. 못 없이 판을 끼우는 방법을 텃밭 상자에 옮기려고 함.",
          "나무는 지역 숲에서 솎아 낸 것을 제재소에서 사서 씀.",
        ],
      },
    ],
    why: "양식이 외부 배경과 내부 배경을 따로 물어 제목부터 나눴습니다. 외부에는 고객이 겪는 일을, 내부에는 대표자가 풀 수 있는 이유를 적었습니다.",
    swap: "내 고객이 그 일에 쓰는 사람 수와 시간을 직접 재서 넣으세요. [고객 인터뷰를 근거 문장으로 바꾸는 법](/blog_detail/customer-interview-evidence-business-plan)도 참고하세요.",
    check: "'친환경', '교육 효과'처럼 누구나 쓸 수 있는 말이 앞에 있지 않은지 보세요. 재 본 숫자가 먼저 나와야 합니다.",
  },
  {
    type: "filledForm",
    title: "1-2. 창업아이템 목표시장(고객) 현황 분석",
    content: [
      {
        type: "points",
        heading: "쓰는 사람은 교사, 돈을 내는 사람은 원장과 행정실",
        items: [
          "담당 교사: 혼자 세울 수 있고 수업 뒤에 치우기 쉬운 상자가 필요함.",
          "원장·학교 행정실: 해마다 새로 사지 않고 부러진 곳만 고쳐 쓰기를 원함.",
        ],
      },
      {
        type: "table",
        caption: "고객이 지금 쓰는 상자와 비교",
        columns: ["구분", "이 상자", "완제품 나무 화분", "플라스틱 화분"],
        rows: [
          ["설치", "1명이 20분 (목표)", "무거워서 옮기기 어려움", "바로 놓음"],
          ["겨울 보관", "풀어서 쌓아 둠", "그대로 둠", "겹쳐 둠"],
          ["깊이", "깊음", "깊음", "얕은 제품이 많음"],
          ["부러졌을 때", "판 한 장만 바꿈", "고치거나 새로 삼", "새로 삼"],
        ],
      },
    ],
    why: "쓰는 사람과 돈을 내는 사람을 나눴습니다. 플라스틱 화분이 더 나은 점(바로 놓음, 겹쳐 둠)도 그대로 적어 비교가 한쪽으로 기울지 않습니다.",
    swap: "이 예시에는 시장 규모와 경쟁 강도가 빠져 있습니다. 양식이 묻는 내용이니 출처가 있는 통계로 채우세요. 지역 어린이집과 초등학교 수처럼 공공 통계로 셀 수 있는 숫자가 좋습니다.",
    check: "출처 없이 '수요가 꾸준히 늘고 있다'고 쓴 문장이 있으면 지우거나 통계를 붙입니다.",
  },
  {
    type: "filledForm",
    title: "2-1. 창업아이템의 개발/개선 준비현황",
    content: [
      {
        type: "points",
        heading: "손으로 만든 상자 24개를 8곳에 빌려줌",
        items: [
          "2024년 6월 개업. 2025년 나무 화분 주문 제작으로 120개 × 12만 원 = 1,440만 원의 매출을 냄.",
          "텃밭 상자는 어린이집·학교 8곳에 3개씩 한 학기 동안 무료로 빌려줌. 상자를 팔아 번 돈은 아직 없음.",
          "조립 시간 70분과 겨울 보관 문제를 확인해 연결 부품을 새로 그림.",
        ],
      },
    ],
    why: "화분 매출과 상자 시험을 나눠 적었습니다. 무료로 빌려준 것을 판매 실적처럼 쓰면 뒤의 매출 목표까지 믿기 어려워집니다.",
    swap: "신청 전까지 만든 개수, 써 본 곳, 기간, 고친 점을 순서대로 적으세요.",
    check:
      "앞에서는 '검증 완료', 뒤에서는 '시험 예정'으로 적지 않았는지 보세요. 이 예시에서 확인한 것은 문제이고, 새 상자의 20분 조립은 아직 확인하지 않았습니다.",
  },
  {
    type: "filledForm",
    title: "2-2. 창업아이템 실현 및 구체화/고도화 방안",
    content: [
      {
        type: "points",
        heading: "문제마다 바꿀 곳을 하나씩 정함",
        items: [
          "조립 70분: 못 대신 연결 부품에 판을 끼움. 처음 보는 교사 1명이 20분 안에 세우는지 시험함.",
          "겨울 보관: 판과 부품을 풀어 납작하게 쌓음.",
          "안전: 하중, 넘어짐, 표면 유해물질 시험 3종을 시범 사용 전에 마침.",
          "기술 보호: 연결 부품의 디자인 출원을 준비함. 등록된 권리는 없고, 출원 비용은 회사 돈으로 냄.",
        ],
      },
      {
        type: "table",
        caption: "최종 산출물 (전체 사업단계)",
        columns: ["구분", "최종 산출물", "수량", "완료 일정"],
        rows: [
          ["단기", "조립 설명서와 영상", "1벌", "~'26.8.31."],
          ["단기", "공구 없이 조립하는 텃밭 상자", `${setTotal}세트`, "~'26.10.31."],
          ["중·장기", "높이를 올린 텃밭 상자(복지관용)", "1종", "~'28.6.30."],
        ],
        note: `${setTotal}세트는 시범 ${SETS.trial}, 판매 ${SETS.sale}, 예비와 교환용 ${SETS.spare}세트입니다.`,
      },
    ],
    why: "양식은 단기 산출물을 근거로 최종 점검을 하고, 불가피한 이유가 없으면 바꿀 수 없다고 적었습니다. 그래서 판매량처럼 고객이 정하는 숫자가 아니라 회사가 만들 수 있는 숫자를 넣었습니다.",
    swap: "8개월 안에 끝낼 수 있는 것만 단기에 적으세요. 완료일은 협약 마지막 날이 아니라 실제로 끝낼 날로 정합니다.",
    check: "산출물 완료일이 뒤의 일정표와 같은지 보세요. 설명서는 시범 사용을 시작하는 9월보다 먼저 끝나야 합니다.",
  },
  {
    type: "filledForm",
    title: "3-1. 창업아이템 비즈니스 모델",
    content: [
      {
        type: "table",
        caption: "1세트를 팔 때 남는 돈 (단위: 만 원)",
        columns: ["항목", "금액"],
        rows: [
          ["판매 가격", String(PRICE)],
          ["목재", String(UNIT.wood)],
          ["목재 가공", String(UNIT.cutting)],
          ["방수 천과 흙", String(UNIT.lining)],
          [`검수·포장 인건비 (${packingCost}만 원 ÷ ${setTotal}세트)`, String(packingCost / setTotal)],
          ["남는 돈", marginPerSet.toFixed(1)],
        ],
        note: "양식에 있는 표가 아니라 설명하려고 넣은 표입니다. 배송비와 상담 직원 인건비는 들어 있지 않습니다.",
      },
    ],
    why: "가격만 적지 않고 만드는 돈을 빼 봤습니다. 사업비 표의 재료비, 가공비, 인건비를 세트 수로 나눈 값이라 두 표가 맞습니다.",
    swap: `이 예시에는 약점이 있습니다. ${SETS.nextYear}세트를 팔아도 남는 돈은 ${comma(Math.round(SETS.nextYear * marginPerSet))}만 원이라 직원 한 명의 1년 인건비에도 모자랍니다. 내 사업도 이렇게 계산해 보고 가격, 만드는 방법, 파는 양 가운데 무엇을 바꿀지 적으세요.`,
    check: "지원금으로 산 재료를 빼고 이익을 계산하지 않았는지 보세요. 협약이 끝난 뒤에는 그 돈도 회사가 냅니다.",
  },
  {
    type: "filledForm",
    title: "3-2. 창업아이템 시장 진입 등 사업화 전략",
    content: [
      {
        type: "points",
        heading: "빌려 쓴 8곳, 시범 10곳, 판매 30곳 순서",
        items: [
          "상자를 빌려 썼던 8곳에 새 상자를 먼저 보여 줌.",
          `새 기관 10곳에서 3세트씩 ${SETS.trial}세트를 무료로 시범 사용하고 조립 시간을 잼.`,
          "사용 사진과 조립 영상으로 안내 자료를 만들어 지역 어린이집과 학교에 보냄. 직원 1명이 상담과 납품을 맡음.",
        ],
      },
      {
        type: "table",
        caption: "협약기간 안에 달성할 성과",
        columns: ["성과", "목표", "계산"],
        rows: [
          ["매출", `${comma(sales)}만 원`, `30곳 × 5세트 × ${PRICE}만 원 ('26.10 ~ 12)`],
          ["고용", "1명", "검수·포장 직원 ('26.8 ~ 10, 3개월)"],
          ["투자", "없음", "협약기간에는 유치하지 않음"],
        ],
        note: "양식에 있는 표가 아니라 본문에 넣은 표입니다. 나무 화분 매출은 계산에 넣지 않았습니다.",
      },
    ],
    why: "양식이 매출, 투자, 고용 성과를 함께 물어 세 줄로 답했습니다. 계획이 없는 투자는 없다고 적었습니다.",
    swap: "이 예시에는 약점이 하나 더 있습니다. 텃밭 수업은 봄에 시작하는데 판매는 10~12월입니다. 내 고객이 언제 예산을 쓰고 언제 사는지 먼저 묻고, 계절이 어긋나면 다음 봄 물량을 미리 주문받는 방법까지 적으세요.",
    check: "채용한 직원이 협약 뒤에도 남는지 보세요. 3개월만 일하는 사람을 '고용 1명'으로만 적으면 계속 일하는 것처럼 읽힙니다.",
  },
  {
    type: "filledForm",
    title: "3-3-1, 3-3-2. 로드맵과 추진 일정",
    content: [
      {
        type: "table",
        caption: "사업 추진 일정 (전체 사업단계)",
        columns: ["추진 내용", "추진 기간", "세부 내용"],
        rows: [
          ["제품 완성과 첫 판매", "26.05 ~ 26.12", `${setTotal}세트 제작, ${SETS.sale}세트 판매`],
          ["판매 기관 확대", "27.01 ~ 27.12", `100곳 × 5세트 = ${SETS.nextYear}세트, 매출 ${comma(nextYearSales)}만 원`],
          ["새 고객", "28.01 ~ 28.12", "높이를 올린 상자를 만들어 복지관에 판매"],
        ],
        note: "양식의 3-3-1에 있는 표입니다. 아래 표는 3-3-2에 있습니다.",
      },
      {
        type: "table",
        caption: "사업 추진 일정 (협약기간 내)",
        columns: ["추진 내용", "추진 기간", "세부 내용"],
        rows: [
          ["연결 부품", "26.05 ~ 26.06", "설계, 시금형 1벌 제작"],
          ["조립·안전 시험", "26.07 ~ 26.08", "대표자가 깎은 판으로 교사 1명 20분 조립 시험, 안전 시험 3종"],
          ["설명서와 영상", "26.08", "조립 시험에서 막힌 곳을 반영해 1벌 제작"],
          ["제작과 포장", "26.08 ~ 26.10", `직원 1명 채용, ${setTotal}세트 가공·검수·포장`],
          ["시범 사용", "26.09 ~ 26.10", `새 기관 10곳에 ${SETS.trial}세트`],
          ["판매", "26.10 ~ 26.12", `30곳에 ${SETS.sale}세트`],
        ],
      },
    ],
    why: "첫 표는 협약이 끝난 뒤까지, 둘째 표는 협약기간 8개월만 적었습니다. 둘째 표에는 2-2의 단기 산출물이 언제 나오는지가 모두 들어 있습니다.",
    swap: "새 공고의 협약 시작 월과 종료 월을 먼저 적고 그 사이를 나누세요. 2026년 양식의 협약기간은 5월부터 12월까지였습니다.",
    check:
      "아이들이 쓰는 제품이라면 어린이제품 안전 기준 대상인지 시험기관에 먼저 물어보세요. 필요한 시험과 기간이 늘면 시범 사용 날짜도 함께 미뤄야 합니다.",
  },
  {
    type: "filledForm",
    title: "3-3-3. 자금 필요성 및 조달계획",
    content: [
      {
        type: "points",
        heading: `다음 해 ${SETS.nextYear}세트를 만들 돈 ${comma(nextYearCost)}만 원`,
        items: [
          `필요한 돈: 목재, 가공, 방수 천과 흙이 1세트에 ${outsidePerSet}만 원. ${SETS.nextYear}세트면 ${comma(nextYearCost)}만 원.`,
          `마련할 방법: 협약기간 판매 대금 ${comma(sales)}만 원과 정책자금 융자 ${comma(nextYearCost - sales)}만 원.`,
          `지금까지 받은 정부지원사업비와 투자는 없음. 자기부담 현금 ${comma(cash)}만 원은 회사 보유 자금으로 냄.`,
        ],
      },
    ],
    why: "필요한 돈을 1세트 값에서 계산했습니다. 이 칸은 지원금 말고 더 필요한 돈을 묻는 곳이라 협약기간의 사업비는 되풀이하지 않았습니다.",
    swap: "융자를 적는다면 어느 자금을 언제 신청할지, 받지 못하면 몇 세트로 줄일지도 적으세요. 이 예시에는 빠져 있습니다.",
    check: "판매 대금을 전부 다음 재료비로 쓴다고 적으면 그동안의 인건비와 임차료를 무엇으로 내는지 물을 수 있습니다.",
  },
  {
    type: "filledForm",
    title: "3-3-4. 사업비 집행계획",
    content: [
      {
        type: "table",
        caption: "사업비 집행 계획 (단위: 만 원)",
        columns: ["비목: 집행 계획", "정부지원", "현금", "현물", "합계"],
        rows: [
          ...budget.map((row) => [
            `${row.item}: ${row.plan}`,
            won(row.government),
            won(row.cash),
            won(row.inKind),
            won(row.government + row.cash + row.inKind),
          ]),
          ["합계", won(government), won(cash), won(inKind), won(total)],
          ["비율", `${share(government).toFixed(1)}%`, `${share(cash).toFixed(1)}%`, `${share(inKind).toFixed(1)}%`, "100%"],
        ],
        note: "양식에는 비목과 집행 계획 칸이 나뉘어 있고 원 단위로 적습니다. 비율 줄은 설명하려고 더한 것이며 양식에는 없습니다.",
      },
    ],
    why: `${setTotal}세트, 시험 3종, 시범 기관 10곳, 직원 3개월이 앞의 산출물 표와 일정표에 있는 숫자입니다. 지급수수료와 광고선전비는 다른 비목이라 줄을 나눴습니다.`,
    swap: "수량과 단가를 내 견적서 값으로 바꾸세요. 외주 한 건이 부가세를 포함해 2,000만 원을 넘으면 견적서를 두 곳 이상에서 받고 사전 심의도 거쳐야 합니다. 예비창업자는 자부담 없이 정부지원사업비만으로 짤 수 있습니다.",
    check: `정부지원이 ${FORM.limits.governmentMax}% 이하, 현금이 ${FORM.limits.cashMin}% 이상, 현물이 ${FORM.limits.inKindMax}% 이하인지 나눠 보세요. 금형은 시제품용 시금형만 되고 양산용 금형은 안 됩니다. 재료비는 시제품에 쓰는 재료를 사는 돈이고, 인건비는 시제품 제작에 직접 참여하는 직원의 급여입니다. 판매할 ${SETS.sale}세트의 재료비와 목재 가공비, 판매분 포장까지 맡을 새 직원의 인건비가 인정되는지는 주관기관에 먼저 확인하세요. 직원 월급이 최저임금보다 낮지 않은지도 봅니다.`,
  },
  {
    type: "filledForm",
    title: "4-1. 조직구성원 보유역량",
    content: [
      {
        type: "points",
        heading: "4-1-1. 대표자 및 조직 현황",
        items: [
          "대표자: 가구 공방에서 9년 동안 목재 가공과 제작을 맡음. 나무 화분 120개를 주문받아 만들고, 텃밭 상자 24개를 직접 만들어 8곳에 빌려줌. 연결 부품 설계와 조립 시험을 맡음.",
          "직원 1명(완료): 어린이집·학교 상담과 납품.",
        ],
      },
      {
        type: "table",
        caption: "4-1-2. 추가 고용 및 활용 계획",
        columns: ["주요 담당업무", "요구역량", "채용 시기"],
        rows: [[`나무판 검수, 부품 담기, 포장 ${setTotal}세트`, "목재 제품 검수나 포장 경험", "26.08"]],
      },
    ],
    why: "지금 있는 사람과 뽑을 사람을 양식대로 나눴습니다. 뽑을 1명은 일반현황, 일정표, 사업비 표에 모두 나옵니다.",
    swap: `직원의 경력을 채우세요. 이 예시에는 빠져 있습니다. 또 한 달에 20일씩 3개월 동안 ${setTotal}세트를 포장하면 하루 서너 세트라, 3개월이 다 필요한지 물을 수 있습니다. 하루에 몇 세트를 하는지 재서 기간을 정하세요.`,
    check: "이름, 학교명, 직장명이 들어 있지 않은지 보세요. '가구 공방에서 9년'처럼 직업과 맡은 일만 적습니다.",
  },
  {
    type: "filledForm",
    title: "4-2. 외부 네트워크 현황 및 세부 활용 계획",
    content: [
      {
        type: "table",
        caption: "네트워크 구축 및 활용 계획",
        columns: ["파트너", "보유역량", "협업방안", "협력 시기"],
        rows: [
          ["지역 제재소 (거래 중)", "솎아 낸 나무의 제재", `${setTotal}세트에 쓸 판재 공급`, "26.08"],
          ["어린이집·학교 8곳 (대여 경험)", "텃밭 수업 운영", "새 상자를 조립해 보고 의견 전달", "26.07"],
          ["시금형 제작 업체 (선정 전)", "연결 부품 시금형 제작", "견적을 비교해 선정", "26.05"],
          ["시험기관 (선정 전)", "하중·유해물질 시험", "안전 시험 3종", "26.07"],
        ],
        note: "실제로 낼 때는 파트너명 칸에 협력할 곳의 이름을 적습니다.",
      },
    ],
    why: "이미 거래하는 곳과 아직 정하지 않은 곳을 구분했습니다. 정하지 않은 업체를 협력기관처럼 적으면 확인할 때 답할 수 없습니다.",
    swap: "파트너마다 맡길 일과 달을 적으세요. 대학의 장비나 시험실을 쓸 계획이 있으면 [협력기관 활용 계획 예시](/guides/startup-central-university#evidence)처럼 장비, 시험할 것, 시기를 함께 적습니다.",
    check: "협력 시기가 일정표의 달과 같은지 보세요. 시금형 업체는 5월, 시험기관은 7월, 제재소는 8월로 두 표가 같습니다.",
  },
  { type: "subheading", text: "AI 초안을 받았다면 이 다섯 가지부터 보세요" },
  {
    type: "list",
    ordered: true,
    items: [
      "회사 정보에 저장해 둔 주소가 들어갈 수 있으니 지금 본점 주소가 맞는지 봅니다. 협력기관은 실제로 함께하는 곳만 남깁니다.",
      "단기 산출물의 수량과 완료일이 일반현황, 일정표, 사업비 표에서 같은지 봅니다.",
      "사업비의 정부지원, 현금, 현물 비율을 직접 나누고, 한 줄에 비목이 두 개 섞여 있으면 나눕니다.",
      "가격에서 만드는 돈을 빼 봅니다. 지원금이 끝난 뒤에도 남는지 봅니다.",
      "비어 있는 직원 경력 칸을 채우고, 남아 있는 파란색 안내 문구를 지웁니다.",
    ],
  },
  {
    type: "note",
    title: "이 예시를 그대로 옮기지 마세요.",
    text: `[2026년 공고](${FORM.noticeUrl})는 다른 사람의 사업계획서를 베껴 신청하면 3년 동안 참여를 제한하고 지원금을 모두 환수한다고 적었습니다. 구조와 계산 방법만 가져가고 내용은 내 사업에서 확인한 사실로 쓰세요.`,
  },
  {
    type: "formLinks",
    text: "같은 양식에 내 사업 내용을 넣어 초안을 만들어 볼 수 있습니다. 지난 공고의 양식이니 2027년 양식이 나오면 항목을 비교해 옮기세요. 초안 전체 보기, AI 편집, 한글(HWPX) 파일은 Pro 이상 유료 요금제에서 이용할 수 있습니다.",
    until: formLink.until,
    links: [formLink],
  },
];

export const startupCentralUniversityExample: GuideSection = {
  id: "full-example",
  shortcutLabel: "작성 예시 전체",
  heading: "창업중심대학 사업계획서 예시 (2026년 지역기반 공고 양식)",
  blocks,
};
