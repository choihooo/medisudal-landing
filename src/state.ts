import type { DocumentValue } from "@medisudal/ui/components/document-editor";
export const jobs = [
  {
    id: "haneul",
    eligibility: "임상병리사 면허 소지자",
    number: "01",
    role: "임상병리사",
    hospital: "하늘의료원",
    department: "건강검진센터",
    region: "인천",
    field: "건강검진",
    career: "신입 가능",
    color: "#b3c6bb",
    focus: "대상자 안내와 검사 준비",
    tasks: "검진 대상자 안내, 검체 접수와 검사 준비",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 오전 검진 중심",
  },
  {
    id: "ongyeol",
    eligibility: "임상병리사 면허 소지자",
    number: "02",
    role: "임상병리사",
    hospital: "온결검진센터",
    department: "건강검진팀",
    region: "경기",
    field: "건강검진",
    career: "신입 가능",
    color: "#d3d8bd",
    focus: "대상자가 이해하기 쉬운 설명",
    tasks: "검진 안내, 채혈 보조 및 검사 결과 정리",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 주간 근무",
  },
  {
    id: "saebom",
    eligibility: "대학 졸업 예정자 지원 가능",
    number: "03",
    role: "임상병리사",
    hospital: "새봄의료원",
    department: "진단검사의학과",
    region: "서울",
    field: "임상검사",
    career: "신입 가능",
    color: "#058556",
    focus: "검체와 의뢰 정보를 정확히 확인하는 태도",
    tasks: "검체 접수와 분류, 검사 준비 및 결과 기록",
    qualification: "임상병리사 면허 소지자 또는 취득 예정자",
    schedule: "주 5일 · 교대 근무 협의",
  },
  {
    id: "bada",
    eligibility: "임상병리사 면허 소지자",
    number: "04",
    role: "임상병리사",
    hospital: "바다의료원",
    department: "진단검사의학과",
    region: "부산",
    field: "임상검사",
    career: "신입 가능",
    color: "#8eb4b0",
    focus: "검사 과정의 정확한 기록과 협업",
    tasks: "진단검사 준비, 검체 관리 및 팀 기록 확인",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 주간 근무",
  },
  {
    id: "naru",
    eligibility: "임상병리사 면허 소지자",
    number: "05",
    role: "임상병리사",
    hospital: "나루검사센터",
    department: "분자진단팀",
    region: "대전",
    field: "분자진단",
    career: "경력 1년 이상",
    color: "#c0bca9",
    focus: "표준 절차를 따르는 실험 습관",
    tasks: "검체 전처리, 분자검사 준비 및 장비 점검",
    qualification: "임상병리사 면허 및 관련 경력 1년 이상",
    schedule: "주 5일 · 주간 근무",
  },
  {
    id: "onbit",
    eligibility: "임상병리사 면허 소지자",
    number: "06",
    role: "임상병리사",
    hospital: "온빛의료원",
    department: "생리기능검사실",
    region: "광주",
    field: "생리기능검사",
    career: "신입 가능",
    color: "#b7c4d2",
    focus: "검사 절차를 차분하게 안내하는 소통",
    tasks: "생리기능검사 준비, 대상자 안내 및 장비 관리",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 주간 근무",
  },
  {
    id: "pureun",
    eligibility: "임상병리사 면허 소지자",
    number: "07",
    hospital: "푸른숲병원",
    role: "임상병리사",
    department: "검진의학팀",
    region: "경기",
    field: "건강검진",
    career: "신입 가능",
    focus: "차분한 대상자 안내와 정확한 검사 준비",
    tasks: "건강검진 접수, 검체 확인 및 결과 정리",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 오전 검진 중심",
    color: "#058556",
  },
  {
    id: "daon",
    eligibility: "대학 졸업 예정자 지원 가능",
    number: "08",
    hospital: "다온종합병원",
    role: "임상병리사",
    department: "진단검사의학과",
    region: "서울",
    field: "진단검사",
    career: "신입 가능",
    focus: "검사 절차의 일관성과 팀 간 소통",
    tasks: "검체 분류, 검사 장비 점검 및 기록 관리",
    qualification: "임상병리사 면허 소지자 또는 취득 예정자",
    schedule: "주 5일 · 교대 근무 협의",
    color: "#058556",
  },
  {
    id: "haeon",
    eligibility: "임상병리사 면허 소지자",
    number: "09",
    hospital: "해온병원",
    role: "임상병리사",
    department: "생리기능검사실",
    region: "울산",
    field: "생리기능검사",
    career: "신입 가능",
    focus: "대상자가 이해하기 쉬운 검사 안내",
    tasks: "심전도 검사 준비, 대상자 안내 및 검사실 운영",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "leaf",
    eligibility: "보건·의료 전공자",
    number: "10",
    hospital: "리프메디컬",
    role: "검진 운영 담당",
    department: "검진운영팀",
    region: "인천",
    field: "건강검진 운영",
    career: "신입 가능",
    focus: "검진 일정과 검사 정보의 정확한 연결",
    tasks: "검진 일정 관리, 대상자 안내 및 결과 자료 정리",
    qualification: "보건·의료 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "ieum",
    eligibility: "임상병리사 면허 소지자",
    number: "11",
    hospital: "이음진단랩",
    role: "임상병리사",
    department: "분자진단팀",
    region: "경기",
    field: "분자진단",
    career: "신입 가능",
    focus: "표준 절차를 이해하고 꼼꼼하게 기록하는 태도",
    tasks: "검체 전처리, 분자검사 준비 및 실험 기록",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "moa",
    eligibility: "대학 졸업 예정자 지원 가능",
    number: "12",
    hospital: "모아바이오",
    role: "연구 지원",
    department: "분석연구팀",
    region: "대전",
    field: "생체시료 분석",
    career: "신입 가능",
    focus: "시료 관리와 실험 과정의 재현성",
    tasks: "시료 정리, 분석 실험 보조 및 데이터 기록",
    qualification: "임상병리·생명과학 등 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "lumi",
    eligibility: "임상병리사 면허 소지자",
    number: "13",
    hospital: "루미랩",
    role: "검사실 운영",
    department: "검사운영팀",
    region: "부산",
    field: "임상검사",
    career: "신입 가능",
    focus: "정확한 접수와 검사 과정의 연결",
    tasks: "검체 접수, 장비 점검표 관리 및 검사 일정 정리",
    qualification: "임상병리사 면허 소지자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "nuri",
    eligibility: "임상병리·생명과학 전공자",
    number: "14",
    hospital: "누리진단",
    role: "학술 지원",
    department: "학술지원팀",
    region: "서울",
    field: "체외진단",
    career: "신입 가능",
    focus: "검사 원리를 이해하고 쉽게 전달하는 소통",
    tasks: "진단 제품 자료 정리, 고객 교육 및 문의 확인",
    qualification: "임상병리·생명과학 등 관련 전공자",
    schedule: "주 5일 · 교육 일정에 따른 외근",
    color: "#058556",
  },
  {
    id: "clear",
    eligibility: "보건·의료·바이오 전공자",
    number: "15",
    hospital: "클리어메드",
    role: "의료기기 학술 지원",
    department: "메디컬팀",
    region: "경기",
    field: "의료기기",
    career: "신입 가능",
    focus: "장비의 원리를 정확하게 설명하는 역량",
    tasks: "의료기기 교육 자료 작성, 사용 안내 및 문의 기록",
    qualification: "보건·의료·바이오 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "seum",
    eligibility: "대학 졸업 예정자 지원 가능",
    number: "16",
    hospital: "세움헬스",
    role: "임상연구 지원",
    department: "임상운영팀",
    region: "서울",
    field: "임상연구",
    career: "신입 가능",
    focus: "연구 절차와 자료의 정확한 확인",
    tasks: "연구 일정 지원, 문서 확인 및 자료 관리",
    qualification: "보건·의료·생명과학 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "raon",
    eligibility: "임상병리·바이오 전공자",
    number: "17",
    hospital: "라온진단기기",
    role: "진단기기 품질관리",
    department: "품질팀",
    region: "충북",
    field: "품질관리",
    career: "신입 가능",
    focus: "정해진 기준에 따른 검사와 기록",
    tasks: "진단기기 검사 보조, 품질 기록 및 문서 관리",
    qualification: "임상병리·바이오 등 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "aureum",
    eligibility: "관련 전공·경험자 지원 가능",
    number: "18",
    hospital: "아우름헬스케어",
    role: "검진 서비스 운영",
    department: "서비스운영팀",
    region: "대구",
    field: "검진 서비스",
    career: "신입 가능",
    focus: "기관과 이용자 사이의 명확한 정보 전달",
    tasks: "검진 기관 소통, 예약 정보 확인 및 운영 자료 정리",
    qualification: "보건·의료 관련 전공자 또는 관련 경험자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "onyu",
    eligibility: "대학 졸업 예정자 지원 가능",
    number: "19",
    hospital: "온유바이오",
    role: "바이오 연구 지원",
    department: "연구지원팀",
    region: "대전",
    field: "바이오 연구",
    career: "신입 가능",
    focus: "실험 과정을 성실하게 기록하는 습관",
    tasks: "실험 준비, 시약·시료 관리 및 결과 정리",
    qualification: "생명과학·임상병리 등 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
  {
    id: "carelink",
    eligibility: "보건·의료 전공자",
    number: "20",
    hospital: "케어링크",
    role: "고객 교육·학술 지원",
    department: "고객지원팀",
    region: "서울",
    field: "디지털 헬스케어",
    career: "신입 가능",
    focus: "의료 정보를 이해하고 사용자의 질문을 정리하는 역량",
    tasks: "의료 서비스 사용 안내, 교육 자료 작성 및 문의 관리",
    qualification: "보건·의료 관련 전공자",
    schedule: "주 5일 · 주간 근무",
    color: "#058556",
  },
] as const;
export type JobId = (typeof jobs)[number]["id"];
export type Experience = "lab" | "blood" | "team";
export type Question = "strength" | "teamwork" | `custom-${number}`;
export const questions = {
  strength: "직무를 위해 준비한 역량을 소개해 주세요.",
  teamwork: "함께 문제를 해결한 경험을 소개해 주세요.",
} as const;
export const experiences = {
  lab: {
    title: "검체 확인",
    detail: "검사실 실습에서 확인 절차를 익혔어요.",
    draft:
      "검사실 실습에서 검체와 의뢰 정보를 대조하는 절차를 익혔습니다. 작은 확인 하나가 검사 과정의 신뢰로 이어진다는 것을 배웠습니다. 확인이 필요한 내용은 담당자에게 질문하고, 팀원과 확인 항목을 맞춰 보며 정확하게 기록하는 습관을 들였습니다.",
  },
  blood: {
    title: "채혈 실습",
    detail: "검사 절차를 차분하게 설명했어요.",
    draft:
      "채혈 실습에서 대상자에게 검사 절차를 차분히 설명하는 연습을 했습니다. 설명이 충분했는지 상대의 반응을 살피고 필요한 내용을 다시 안내했습니다. 동료와 안내 순서를 함께 점검하며 정확한 검사 준비와 편안한 소통을 생각하게 됐습니다.",
  },
  team: {
    title: "팀 프로젝트",
    detail: "팀원과 실험 기록을 맞춰 봤어요.",
    draft:
      "팀 프로젝트에서 실험 결과를 정리하고 팀원들과 서로의 기록을 대조했습니다. 결과가 다른 부분은 측정 과정부터 함께 확인했습니다. 역할을 나눠 확인한 내용을 다시 모으며, 누가 보아도 과정을 이해할 수 있는 기록을 남기려 노력했습니다.",
  },
} as const;
export interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}
export interface Progress {
  extraQuestions: { id: Question; title: string }[];
  messages: ChatTurn[];
  documents: Partial<Record<Question, DocumentValue>>;
  saved: boolean;
  experience: Experience;
  question: Question;
  drafts: Partial<Record<Question, string>>;
  candidate: string | null;
  started: boolean;
  readyQuestion: Question | null;
}
export interface State {
  selected: JobId;
  progress: Partial<Record<JobId, Progress>>;
}
export type Action =
  | { type: "select"; value: JobId }
  | { type: "save"; value: boolean }
  | { type: "experience"; value: Experience }
  | { type: "question"; value: Question }
  | { type: "question-title"; value: string }
  | { type: "chat"; value: string }
  | { type: "edit"; value: string; document?: DocumentValue }
  | {
      type:
        | "generate"
        | "accept-candidate"
        | "dismiss-candidate"
        | "start-writing"
        | "add-question"
        | "finish-writing";
    };
export const initialState: State = { selected: "saebom", progress: {} };
export function currentJob(state: State) {
  return jobs.find((job) => job.id === state.selected)!;
}
export function currentProgress(state: State): Progress {
  return (
    state.progress[state.selected] ?? {
      extraQuestions: [],
      messages: [],
      documents: {},
      saved: false,
      experience: "lab",
      question: "strength",
      drafts: {},
      candidate: null,
      started: false,
      readyQuestion: null,
    }
  );
}
export function currentDraft(state: State): string {
  const p = currentProgress(state);
  return p.drafts[p.question] ?? "";
}
export function questionList(
  progress: Progress,
): { id: Question; title: string }[] {
  return [
    { id: "strength", title: questions.strength },
    { id: "teamwork", title: questions.teamwork },
    ...progress.extraQuestions,
  ];
}
export function questionText(
  progress: Progress,
  id = progress.question,
): string {
  const list = questionList(progress);
  const index = list.findIndex((question) => question.id === id);
  return list[index]?.title.trim() || `Q${index + 1}`;
}
export function boardStage(p: Progress): "saved" | "writing" | "ready" {
  if (p.readyQuestion && p.drafts[p.readyQuestion]?.trim()) return "ready";
  return p.started || Object.values(p.drafts).some((text) => text?.trim())
    ? "writing"
    : "saved";
}
export type GuideAction = "write" | "generate" | "apply" | "finish";
export function guidedAction(
  state: State,
  view: "browse" | "board" | "write" | "submit",
): GuideAction | null {
  const progress = currentProgress(state);
  if (view === "browse") return null;
  if (!progress.saved || view === "submit") return null;
  if (view === "board") return "write";
  if (progress.candidate !== null) return "apply";
  return currentDraft(state).trim() ? "finish" : "generate";
}
function example(state: State): string {
  const job = currentJob(state);
  const p = currentProgress(state);
  const intro =
    p.question === "teamwork"
      ? "함께 확인하는 과정에서 더 나은 결과를 만들 수 있다는 것을 배웠습니다."
      : `${job.field} 업무를 준비하며, ‘${job.focus}’에 집중했습니다.`;
  return `${intro}\n\n${experiences[p.experience].draft}\n\n${job.hospital}에서도 배운 절차를 성실히 익히고, 모르는 점은 확인하며 맡은 역할을 해내겠습니다.`;
}
export function transition(state: State, action: Action): State {
  if (action.type === "select") return { ...state, selected: action.value };
  const previous = currentProgress(state);
  let p = { ...previous };
  switch (action.type) {
    case "save":
      p.saved = action.value;
      if (!p.saved) p.readyQuestion = null;
      break;
    case "start-writing":
      if (p.saved) p.started = true;
      break;
    case "finish-writing":
      if (p.saved && currentDraft(state).trim() && p.candidate === null)
        p.readyQuestion = p.question;
      break;
    case "experience":
      p.experience = action.value;
      p.candidate = null;
      break;
    case "question":
      if (!questionList(p).some((question) => question.id === action.value))
        return state;
      p.question = action.value;
      p.candidate = null;
      break;
    case "add-question": {
      const id: Question = `custom-${p.extraQuestions.length + 1}`;
      p.extraQuestions = [...p.extraQuestions, { id, title: "" }];
      p.question = id;
      p.candidate = null;
      break;
    }
    case "question-title": {
      const question = p.extraQuestions.find((item) => item.id === p.question);
      if (!question || question.title === action.value) return state;
      p.extraQuestions = p.extraQuestions.map((item) =>
        item.id === p.question
          ? { ...item, title: action.value.slice(0, 200) }
          : item,
      );
      p.candidate = null;
      if (p.readyQuestion === p.question) p.readyQuestion = null;
      break;
    }
    case "edit":
      if (
        p.readyQuestion === p.question &&
        action.value !== currentDraft(state)
      )
        p.readyQuestion = null;
      p.documents = { ...p.documents, [p.question]: action.document };
      p.drafts = { ...p.drafts, [p.question]: action.value };
      p.candidate = null;
      break;
    case "generate": {
      p.candidate = example(state);
      p.messages = [
        ...p.messages,
        { role: "user", text: experiences[p.experience].detail },
        {
          role: "assistant",
          text: "이 경험으로 초안을 준비했어요. 읽어보고 문서에 적용해 보세요.",
        },
      ];
      break;
    }
    case "chat": {
      const input = action.value.trim().slice(0, 1000);
      if (!input || !p.saved) return state;
      const job = currentJob(state);
      p.candidate = `${job.field} 업무를 준비하며 다음 경험을 쌓았습니다.\n\n${input}\n\n${job.hospital}에서도 배운 절차를 성실히 익히고, 모르는 점은 확인하며 맡은 역할을 해내겠습니다.`;
      p.messages = [
        ...p.messages,
        { role: "user", text: input },
        {
          role: "assistant",
          text: "적어준 경험으로 초안을 준비했어요. 읽어보고 문서에 적용해 주세요.",
        },
      ];
      break;
    }
    case "accept-candidate":
      if (p.candidate !== null)
        p = {
          ...p,
          drafts: { ...p.drafts, [p.question]: p.candidate },
          documents: { ...p.documents, [p.question]: undefined },
          candidate: null,
          readyQuestion:
            p.readyQuestion === p.question ? null : p.readyQuestion,
        };
      break;
    case "dismiss-candidate":
      p.candidate = null;
      break;
  }
  return { ...state, progress: { ...state.progress, [state.selected]: p } };
}
export function summaryText(state: State): string {
  const job = currentJob(state);
  const p = currentProgress(state);
  return [
    "메디수달 · 나의 첫 지원 준비 노트",
    "",
    "가상 공고와 준비된 AI 작성 예시를 사용한 체험 결과입니다.",
    "실제 지원서가 전송되지 않았습니다. 계정·서버에 저장한 기록이 아닙니다.",
    "",
    `공고: MD-${job.number} · ${job.hospital} ${job.department}`,
    `직무: ${job.role} · ${job.field}`,
    `지역·경력: ${job.region} · ${job.career}`,
    `내 공고: ${p.saved ? "담음" : "아직 담지 않음"}`,
    `지원 상태: ${boardStage(p) === "ready" ? "제출 준비 · 아직 제출하지 않음" : "작성 중 · 아직 제출하지 않음"}`,
    `선택한 경험 예시: ${experiences[p.experience].title}`,
    "",
    ...questionList(p).flatMap(({ id }) =>
      p.drafts[id] === undefined
        ? []
        : [`문항: ${questionText(p, id)}`, p.drafts[id] ?? "", ""],
    ),
    "다음에 할 일",
    "1. 실제 공고의 자격·문항·마감과 지원 주소를 확인하기",
    "2. 예시 문장을 실제 본인의 경험으로 바꾸고 최종 확인하기",
    "3. 실제 기관 채용 사이트에서 지원서 제출하기",
  ].join("\n");
}
