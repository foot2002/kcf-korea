export const GUARD_PAGE = {
  title: "개인정보지킴이 100만 국민행동",
  metaTitle: "개인정보지킴이 100만 국민행동 | 개인정보보호진흥원",
  eyebrow: "SURE-GUARD",
  badge: "참여",
  lead: "유출 통지를 받은 개인정보에 대해 법이 정한 배상 범위를 확인하고, 개인정보지킴이 100만 국민행동에 참여합니다.",
  law: "「개인정보 보호법」 제39조의2는 개인정보가 유출등이 된 경우, 그 개인정보처리자에 대해 300만 원 이하의 범위에서 상당한 금액을 손해액으로 청구할 수 있게 합니다. 인정 금액은 법원이 정합니다. 유출 건수에 300만 원을 곱해 받는 금액이 아닙니다.",
  alone: "실제 인정 금액은 사건마다 다르고, 혼자 청구하기에는 절차가 깁니다. 법적 절차가 필요한 사건은 참여한 국민이 법무법인을 선정해 진행합니다.",
  calculatorTitle: "참고 산정",
  calculatorLead: "아래 답변으로 참여 수준과 참고 산정액을 계산합니다. 이 페이지의 참고 척도이며, 판례 평균이나 법원 인정액이 아닙니다.",
  calculatorFormula: "참고 산정액(만 원) = 유출 통지 횟수 × 10 × 정보 수준 + 참여 빈도 × 10 + 피해 경험",
  calculatorPrivacy: "산정 과정에서는 이름과 연락처를 받지 않습니다.",
  calculate: "참고 등급과 산정액 보기",
  missing: "네 가지 질문에 모두 답해 주세요.",
  resultTitle: "산정 결과",
  estimateLabel: "참고 산정액",
  lawLabel: "법이 정한 범위",
  lawValue: "개인정보처리자마다 300만 원 이하에서 법원이 정하는 금액",
  resultNote: "이 결과는 회원 자격이나 배상 확정액이 아닙니다.",
  whyTitle: "100만 명을 모으는 이유",
  whyLead: "국민이 믿을 수 있는 개인정보 보호 기술·기업·법무법인을 직접 고르고, 공익 목적에 맞게 집행하기 위해서입니다. 참여 인원이 늘면 실행할 수 있는 일이 늘어납니다.",
  milestoneCaption: "결집 인원과 단계별 계획",
  milestoneGoal: "결집 인원",
  milestonePlan: "계획",
  joinTitle: "참여하기",
  joinLead: "처음에는 별명과 연락처만 받습니다. 실명과 증빙은 집단소송이나 보상 참여가 실제로 열릴 때 따로 동의를 받습니다.",
  joinFree: "참여비와 수수료는 받지 않습니다.",
  nickLabel: "별명",
  nickHint: "회원 안내와 관리자 화면에 이 이름으로 표시됩니다. 실명이 아니어도 됩니다.",
  contactLabel: "연락처",
  contactHint: "휴대폰 번호 또는 이메일",
  joinSubmit: "국민행동 참여 접수",
  joinSuccess: "별명, 연락처, 산정 등급이 접수되었습니다. 접수 번호로 참여를 확인할 수 있습니다.",
  joinMailto: "[개인정보지킴이 참여] 별명",
  joinMailLabel: "이메일로 참여 접수",
  withdrawTitle: "참여 철회",
  withdrawLead: "등록한 휴대폰 번호 또는 이메일을 보내 주시면 관리자가 확인한 뒤 해당 연락처의 참여 정보를 파기합니다.",
  withdrawSubmit: "철회 요청 보내기",
  withdrawSuccess: "철회 요청이 접수되었습니다. 관리자가 확인한 뒤 해당 연락처의 참여 정보를 파기합니다.",
  withdrawMailto: "[개인정보지킴이 철회] 연락처",
  withdrawMailLabel: "이메일로 철회 요청",
  shareTitle: "지인에게 알리기",
  shareLead: "아래 문구를 복사해 메신저나 문자로 보낼 수 있습니다.",
  shareCopy: "문구 복사",
  shareCopied: "문구를 복사했습니다.",
  shareIntro: "[개인정보보호진흥원] 개인정보지킴이 100만 국민행동",
  shareBody: "유출된 개인정보의 배상 범위와 나의 참여 수준을 확인합니다.",
  gradeLabel: "나의 참고 등급",
  nav: [
    { id: "about", label: "안내" },
    { id: "calculator", label: "참고 산정" },
    { id: "why", label: "100만 명" },
    { id: "join", label: "참여" },
  ],
  steps: [
    { title: "참고 산정", body: "유출 통지, 남긴 정보, 참여 빈도, 피해 경험을 고릅니다." },
    { title: "나의 등급", body: "답변으로 참고 등급과 참고 산정액을 확인합니다." },
    { title: "참여", body: "별명과 연락처만 남겨 국민행동에 참여합니다." },
  ],
  disclaimers: [
    "개인정보보호진흥원은 개인정보보호위원회·한국인터넷진흥원이 아닌, 공익법인 한국컨설팅산업재단 부설 민간 공익기구입니다.",
    "소송과 법률 대리는 국민이 선정한 법무법인이 수행합니다. 진흥원이 법률 대리를 하지 않습니다.",
    "공식 침해 신고는 개인정보 침해신고센터(privacy.kisa.or.kr, 국번 없이 118)로 합니다. 이 참여는 그 신고를 대신하지 않습니다.",
  ],
} as const;

export const GUARD_QUESTIONS = [
  {
    id: "leaks",
    prompt: "최근 3년간 개인정보 유출 통지를 받은 횟수는 어느 정도입니까?",
    options: [
      { label: "없다", value: 0 },
      { label: "1~3건", value: 3 },
      { label: "4~5건", value: 5 },
      { label: "6건 이상", value: 7 },
    ],
  },
  {
    id: "sensitivity",
    prompt: "유출되었거나, 회원가입·이벤트에 자주 남기는 정보는 어느 수준입니까?",
    options: [
      { label: "이름·연락처·이메일", value: 0.5 },
      { label: "주소·생년월일·아이디", value: 1 },
      { label: "주민등록번호·계좌·카드·건강정보", value: 2.5 },
    ],
  },
  {
    id: "frequency",
    prompt: "기관의 관리 밖에 개인정보를 남기는 설문·경품 행사에는 얼마나 참여합니까?",
    options: [
      { label: "거의 참여하지 않는다", value: 0 },
      { label: "한 달에 1~2회", value: 1 },
      { label: "일주일에 1회 이상", value: 2 },
    ],
  },
  {
    id: "harm",
    prompt: "유출 통지 이후 스팸·피싱 연락을 경험했습니까?",
    options: [
      { label: "체감 변화 없다", value: 0 },
      { label: "스팸 문자·전화가 늘었다", value: 5 },
      { label: "스미싱·보이스피싱 시도를 겪었다", value: 15 },
    ],
  },
] as const;

export type GuardQuestionId = (typeof GUARD_QUESTIONS)[number]["id"];

export const GUARD_GRADES = [
  {
    name: "관심",
    body: "유출 통지나 피해 경험이 적은 단계입니다. 개인정보 유출 통지는 이후에 올 수 있습니다.",
  },
  {
    name: "주의",
    body: "설문·이벤트에 개인정보를 남긴 적이 있는 단계입니다.",
  },
  {
    name: "경고",
    body: "여러 곳에 개인정보가 남아 스팸·광고 연락이 늘 수 있는 단계입니다.",
  },
  {
    name: "위험",
    body: "유출 통지와 피싱 시도가 함께 있는 단계입니다.",
  },
] as const;

export const GUARD_MILESTONES = [
  { goal: "1천 명", plan: "개인정보지킴이 발대식을 열고, 대국민 선언과 공개된 수집 화면 감시 활동을 시작합니다." },
  { goal: "1만 명", plan: "피해를 본 국민을 대리할 법무법인을 참여한 국민이 선정하고, 집단소송 절차를 진행합니다." },
  { goal: "10만 명", plan: "개인정보 유출이 확인된 기업·공공기관에 개선을 요청하고, 필요한 사건은 선정된 법무법인이 소송으로 진행합니다." },
  { goal: "100만 명", plan: "개인정보 관련 법·제도 강화를 정부와 국회에 요청하고, 기업·기관이 국민의 개인정보를 이용할 때 합당한 대가를 국민에게 돌리는 보상 방안을 추진합니다." },
] as const;

export type GuardScore = {
  estimate: number;
  grade: (typeof GUARD_GRADES)[number];
};

export function scoreGuard(answers: Record<GuardQuestionId, number>): GuardScore {
  const estimate = Math.round(answers.leaks * 10 * answers.sensitivity + answers.frequency * 10 + answers.harm);
  const grade = estimate < 15 ? GUARD_GRADES[0] : estimate < 35 ? GUARD_GRADES[1] : estimate < 60 ? GUARD_GRADES[2] : GUARD_GRADES[3];
  return { estimate, grade };
}

export function formatEstimate(estimate: number) {
  return `약 ${estimate.toLocaleString("ko-KR")}만 원`;
}

export function guardShareText(pageUrl: string, result: GuardScore | null) {
  const lines = [GUARD_PAGE.shareIntro, GUARD_PAGE.shareBody];
  if (result) {
    lines.push(`${GUARD_PAGE.gradeLabel}: ${result.grade.name}`);
    lines.push(`${GUARD_PAGE.estimateLabel}: ${formatEstimate(result.estimate)}`);
  }
  lines.push(pageUrl);
  return lines.join("\n");
}
