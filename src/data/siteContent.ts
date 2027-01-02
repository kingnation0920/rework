export const CONTACT_EMAIL = 'lab.rework26@gmail.com';

export type Expert = {
  id: string;
  name: string;
  nameEn: string;
  image: string;
  title: string;
  quote: string;
  tags: string[];
  email: string;
  summary: string;
  competencies: string[];
};

export type MarketShift = {
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  implication: string;
};

export type DomainStep = {
  letter: string;
  name: string;
  title: string;
  phase: '진단' | '재설계' | '적용·확산';
  description: string;
  deliverable: string;
};

export type TaskQuadrantItem = {
  id: 'eliminate' | 'delegate' | 'assist' | 'retain';
  label: string;
  labelEn: string;
  criterion: string;
  action: string;
  examples: string[];
  tone: 'muted' | 'cobalt' | 'slate' | 'navy';
};

export type TaskDecompExample = {
  step: string;
  task: string;
  category: '없앨 일' | '맡길 일' | '도울 일' | '남길 일';
  roleShift: string;
};

export type ThreeKpiRow = {
  name: string;
  target: string;
  purpose: string;
  basis: string;
  examples: string;
};

export type CoreProgram = {
  id: string;
  slug: string;
  number: string;
  badge: string;
  domainLink: string;
  category: string;
  title: string;
  tagline: string;
  target: string;
  duration: string;
  summary: string;
  deliverables: string[];
  modules: {
    step: string;
    title: string;
    detail: string;
  }[];
  objectives: string[];
  points: string[];
  inquirySubject: string;
};

export type TrackRecordItem = {
  sector: string;
  period: string;
  program: string;
  scope: string;
};

export type ServiceCardItem = {
  title: string;
  eyebrow: string;
  domainSubModule: string;
  href: string;
  description: string;
  keywords: string[];
};

export type ServiceDetailContent = {
  eyebrow: string;
  domainSubModule: string;
  heading: string;
  summary: string;
  recommendedTarget: string;
  recommendedDuration: string;
  tags: string[];
  challenges: string[];
  approach: { title: string; description: string }[];
  deliverables: string[];
  relatedProgramId: string;
  relatedProgramSlug: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  tags: string[];
  paragraphs: string[];
  images?: Array<{
    afterParagraph: number;
    src: string;
    alt: string;
    caption: string;
    fit?: 'cover' | 'contain';
  }>;
  takeaways: string[];
  sources?: string[];
};

export type FieldNotePost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  tags: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
    image?: {
      src: string;
      alt: string;
      caption: string;
      fit?: 'cover' | 'contain';
    };
  }>;
  applicationGuide?: string;
  link?: {
    label: string;
    href: string;
  };
  poster?: {
    src: string;
    alt: string;
    caption: string;
  };
};

export const HERO_METRICS = [
  { value: '200+', label: '교육 · 컨설팅 프로젝트' },
  { value: '20+', label: '협력 기업 · 공공기관' },
  { value: '6+', label: '주요 대기업 AX 워크숍·자문' }
];

export const MARKET_SHIFTS_2027: MarketShift[] = [
  {
    number: '01',
    eyebrow: 'PAIN POINT 01 · 도입 대비 성과 부재',
    title: '툴은 깔았지만\nROI와 설명책임이 보이지 않는다',
    summary:
      '사내에 AI 계정을 배포하고 특강을 돌려도, 실제 팀 단위 업무 시간과 인력 운영에 어떤 변화가 생겼는지 숫자로 설명할 기준이 없습니다.',
    implication: '개인 툴 활용 → 팀 단위 업무 흐름 해체와 공수(FTE) 재설계'
  },
  {
    number: '02',
    eyebrow: 'PAIN POINT 02 · 개인과 팀 업무의 단절',
    title: '개인 프롬프트 학습만으로는\n업무 재구성이 안 된다',
    summary:
      '개인이 툴 사용법을 익혀도 부서의 보고 체계와 승인·검토 흐름이 그대로면 일은 바뀌지 않습니다. 숙련자의 판단 기준을 팀 워크플로우에 녹여야 합니다.',
    implication: '기능 습득 → 숙련자 판단 기준 객관화(Objectify) 및 과업 4분류'
  },
  {
    number: '03',
    eyebrow: 'PAIN POINT 03 · 기여 역설과 Shadow AI',
    title: 'AI로 일을 줄이면\n내 자리가 줄어드는 구조적 모순',
    summary:
      '구성원이 AI로 업무 시간을 단축할수록 역할 축소나 불이익을 우려하면, 노하우와 에이전트를 숨겨 쓰고(Shadow AI) 공유를 기피하게 됩니다.',
    implication: '단순 인원 감축 압박 → 구성원·AI·상호작용 3-KPI 분리 평가'
  }
];

export const DOMAIN_STEPS: DomainStep[] = [
  {
    letter: 'D',
    name: 'Discover',
    title: '업무 · 문제 발견',
    phase: '진단',
    description: '팀의 실제 업무를 과업 단위로 빠짐없이 분해하고 소요 시간·빈도·병목 지점을 파악합니다.',
    deliverable: '팀 업무 인벤토리 · 기준 공수표'
  },
  {
    letter: 'O',
    name: 'Objectify',
    title: '판단 기준 객관화',
    phase: '진단',
    description: '숙련자가 머릿속으로 수행하던 암묵적 판단 기준과 검증 조건을 설명 가능한 규칙으로 꺼냅니다.',
    deliverable: '현업 판단 기준 카드'
  },
  {
    letter: 'M',
    name: 'Map',
    title: '데이터 · 과업 4분류 매핑',
    phase: '재설계',
    description: '필요한 데이터의 위치·보안 접근성을 점검하고 모든 과업을 4분류(없앨·맡길·도울·남길 일)로 배치합니다.',
    deliverable: '자료 흐름 지도 · 과업 4분류표'
  },
  {
    letter: 'A',
    name: 'Accountable',
    title: '권한과 책임 경계 설정',
    phase: '재설계',
    description: 'AI에 위임할 범위와 인간이 최종 검토·승인해야 할 예외(Exception) 조건 및 책임자를 정의합니다.',
    deliverable: '검토 · 예외 책임 기준표'
  },
  {
    letter: 'I',
    name: 'Integrate',
    title: '사람–AI 협업 통합',
    phase: '적용·확산',
    description: '사내 AI 환경과 보안 기준 안에서 자동화·에이전트 MVP를 실제 팀 워크플로우에 결합합니다.',
    deliverable: 'To-Be 워크플로우 · 에이전트 MVP'
  },
  {
    letter: 'N',
    name: 'Navigate',
    title: '정착 · 성과 귀속 · 확산',
    phase: '적용·확산',
    description: '적용 전후 공수·품질 효과를 측정하고 3대 KPI와 연계해 조직 전반으로 확산 가능한 Playbook을 구축합니다.',
    deliverable: '효과 측정 리포트 · 확산 Playbook'
  }
];

export const TASK_QUADRANT: TaskQuadrantItem[] = [
  {
    id: 'eliminate',
    label: '없앨 일',
    labelEn: 'Eliminate',
    criterion: '결과를 소비하는 의사결정이 없거나 다른 절차에서 이미 중복 생산되는 보고·관행 업무',
    action: 'AI를 붙이기 전에 과감히 폐기하여 조직의 순수 여력을 먼저 확보합니다.',
    examples: ['관행적 중복 현황 보고', '읽히지 않는 단순 취합 문서'],
    tone: 'muted'
  },
  {
    id: 'delegate',
    label: '맡길 일',
    labelEn: 'Delegate to AI',
    criterion: '입력과 출력 형식이 명확하고, 규칙을 언어로 설명할 수 있으며 결과 검증이 빠른 반복 과업',
    action: '사내 AI 플랫폼·자동화 스크립트·에이전트에 전담 위임합니다.',
    examples: ['여러 양식의 데이터 취합·정규화', '표준 메일·안내문 초안 생성'],
    tone: 'cobalt'
  },
  {
    id: 'assist',
    label: '도울 일',
    labelEn: 'Co-work / Augment',
    criterion: '최종 해석과 맥락 판단은 사람이 해야 하지만, AI가 탐색·비교·초안 범위를 넓혀줄 수 있는 과업',
    action: 'AI가 1차 분석·이상치 탐지를 수행하고 사람이 핵심 판단만 내립니다.',
    examples: ['전월 대비 변동·이상치 탐지', '고객 피드백·설문 텍스트 군집화'],
    tone: 'slate'
  },
  {
    id: 'retain',
    label: '남길 일',
    labelEn: 'Human Core',
    criterion: '조직의 맥락, 이해관계자 조율, 윤리적 책임, 고부가가치 전략 판단이 결합된 핵심 과업',
    action: '절감된 시간을 이 영역으로 재배치하여 팀의 실질적 성과를 높입니다.',
    examples: ['원인 가설 확정 및 우선순위 결정', '이해관계자 협상 · 리더십 코칭'],
    tone: 'navy'
  }
];

export const TASK_DECOMP_EXAMPLES: TaskDecompExample[] = [
  { step: '01', task: '유관부서 자료 요청 및 취합', category: '맡길 일', roleShift: '양식 자동 취합·누락 알림' },
  { step: '02', task: '항목명 통일 및 수치 무결성 검증', category: '도울 일', roleShift: '오류 후보만 인간에게 하이라이트' },
  { step: '03', task: '기존 관행용 중복 요약 보고서', category: '없앨 일', roleShift: '보고 체계 통합으로 즉시 폐기' },
  { step: '04', task: '변동 원인 확인 및 핵심 의사결정', category: '남길 일', roleShift: '담당자·팀장이 전략 판단에 집중' }
];

export const EXCEPTION_CONDITIONS = [
  '원천 자료의 품목·분류 코드가 일치하지 않을 때',
  '변동 폭은 작으나 재무·고객 리스크 영향도가 임계치를 넘을 때',
  '변동 원인을 뒷받침할 내부 근거 데이터가 존재하지 않을 때'
];

export const THREE_KPI_ROWS: ThreeKpiRow[] = [
  {
    name: '구성원 KPI',
    target: '구성원 개인·팀',
    purpose: '구성원이 수행하는 직무 본연의 직접 성과 측정',
    basis: '기존 부서별 핵심 KPI 기반',
    examples: '의사결정 품질, 이해관계자 만족도, 핵심 과제 달성률'
  },
  {
    name: 'AI KPI',
    target: 'AI 에이전트 · 자동화',
    purpose: '도입된 AI 워크플로우가 직접 창출한 효율·품질 측정',
    basis: '동일 업무 기준 척도 확장',
    examples: '과업 처리시간 단축률, 산출량, 오류·재작업 감소율'
  },
  {
    name: '상호작용 KPI (DOMAIN)',
    target: 'AI 가치에 기여한 구성원',
    purpose: 'AI 설계·지식 객관화·검증·운영 유지보수에 대한 인간 기여 인정',
    basis: 'DOMAIN 6개 평가 영역',
    examples: '문제 정의, 판단 기준 카드화, 사내 재사용성(Star), 성능 고도화'
  }
];

export const CORE_PROGRAMS: CoreProgram[] = [
  {
    id: 'p1',
    slug: 'work-redesign',
    number: '01',
    badge: 'FLAGSHIP · WORK REDESIGN',
    domainLink: 'DOMAIN · AX 역량·업무 재설계 + 과업 4분류',
    category: '팀 단위 업무 재설계 컨설팅 · 워크숍',
    title: 'AI Work Redesign 파일럿 & 워크숍 (DOMAIN 6단계)',
    tagline: '개인의 툴 사용을 넘어 팀의 업무 흐름을 분해하고, 절감 공수와 핵심 업무 재배치 근거를 설계합니다.',
    target: 'AX 추진 조직, 현업 팀장 및 실무진, HRD · 변화관리 담당자',
    duration: '2일 집중 워크숍 (14H) 또는 8~10주 파일럿',
    summary:
      '개인에게 생성형 AI 계정을 배포해도 팀의 보고 체계와 검토 흐름이 그대로면 성과는 나오지 않습니다. DOMAIN 6단계 방법론으로 팀의 실제 업무를 과업 단위로 분해하고, 과업 4분류와 예외 책임 경계를 설정해 사내 환경에서 바로 작동하는 To-Be 워크플로우와 확산 Playbook을 완성합니다.',
    deliverables: [
      '팀 업무 인벤토리 및 기준 공수(As-Is)',
      '과업 4분류표 (없앨·맡길·도울·남길 일)',
      'To-Be 워크플로우 및 예외 검토 기준',
      '절감 공수(FTE) 산정 및 전사 확산 Playbook'
    ],
    modules: [
      {
        step: 'PHASE 01 · D·O (진단)',
        title: '업무 해체 및 숙련자 판단 기준 객관화',
        detail: '팀 업무를 과업 단위로 분해하여 시간·빈도를 기록하고, 숙련자의 암묵적 판단 규칙을 카드 형태로 구조화합니다.'
      },
      {
        step: 'PHASE 02 · M·A (재설계)',
        title: '과업 4분류 및 인간–AI 책임 경계 설정',
        detail: '없앨 일·맡길 일·도울 일·남길 일을 구분하고, AI 결과를 반드시 인간이 재검토해야 하는 예외 조건을 정의합니다.'
      },
      {
        step: 'PHASE 03 · I·N (적용·확산)',
        title: '현업 워크플로우 통합 및 효과 측정',
        detail: '사내 AI 플랫폼 기반 프로토타입을 현업에 2~4주 시범 적용하고, 절감 시간과 핵심업무 전환율을 검증합니다.'
      }
    ],
    objectives: [
      '개인 단위의 파편화된 AI 활용을 팀 단위 워크플로우 재설계로 전환한다.',
      '기계적 직무 분류가 아닌 현업 숙련자의 판단 기준을 토대로 과업 4분류를 직접 수행한다.',
      '단순 시간 절감에 그치지 않고 확보된 여력을 어떤 고부가가치 핵심 업무로 옮길지 실행 계획을 도출한다.'
    ],
    points: [
      'Domain First, AI Inside: 특정 툴 기능 설명이 아니라 고객사의 실제 업무와 판단 기준에서 출발합니다.',
      '현업 주도 4분류 설계: 같은 수치 확인 업무도 합계 검증(맡길 일)과 기준 선택(남길 일)을 현업이 직접 구분합니다.',
      '사내 복제 가능한 Playbook: 파일럿 종료 후 사내 퍼실리테이터가 타 부서로 확산할 수 있는 운영 가이드를 함께 남깁니다.'
    ],
    inquirySubject: '[도입 문의] 01. AI Work Redesign 파일럿 & 워크숍'
  },
  {
    id: 'p2',
    slug: 'kpi-governance',
    number: '02',
    badge: 'FLAGSHIP · GOVERNANCE & KPI',
    domainLink: 'DOMAIN · 3-KPI 통합 성과관리',
    category: '임원 · HR · 경영기획 자문',
    title: '구성원–AI 통합 성과관리 & 인력 운영 자문 (3대 KPI)',
    tagline: 'AI가 만든 성과와 이를 가능하게 한 인간의 기여를 분리 평가해, 합리적 인력 운영과 Shadow AI 해소를 동시에 해결합니다.',
    target: '경영진(CEO·CHO), 인사기획 · 평가보상 · HRD · 조직개발 리더',
    duration: '4~12주 자문 및 단일 부서 시범 시연(PoC)',
    summary:
      'AI로 업무 시간을 단축한 직원이 오히려 평가 불이익이나 역할 축소를 우려하는 ‘기여로 인한 자기 대체’ 역설을 방치하면 조직 혁신은 멈춥니다. 기존 ERP·인사평가 논리를 출발점으로 구성원 KPI, AI KPI, 상호작용(DOMAIN) KPI를 분리 설계하고 팀 내 역할 보완성을 고려한 인력 운영 기준을 수립합니다.',
    deliverables: [
      '구성원–AI 통합 성과관리 개념 구조(EA)',
      '3대 KPI 평가 척도 및 부서별 DOMAIN 기준표',
      '단일 부서 시범 적용(Mini PoC) 시연 리포트',
      '인력 운영 의사결정 가이드 및 거버넌스 쟁점 보고서'
    ],
    modules: [
      {
        step: 'STEP 01 · 현황 분석',
        title: '기존 KPI · 조직 구조 · AI 활용 현황 진단',
        detail: '현행 인사평가 지표와 부서별 산출물, 사내 AI 에이전트 활용·유지보수 실태를 분석합니다.'
      },
      {
        step: 'STEP 02 · 기준 설계',
        title: '3대 KPI 분리 및 DOMAIN 기여도 척도화',
        detail: '구성원·AI 직접 성과와 함께 문제 정의·기준 객관화·에이전트 개발/유지보수 기여(DOMAIN)를 평가하는 산식을 설계합니다.'
      },
      {
        step: 'STEP 03 · 시범 시연 & 가이드',
        title: '대표 부서 시범 적용 및 인력 운영 로직 검증',
        detail: '실제 부서 사례를 기반으로 통합 평가와 역할 보완성 시나리오를 시연하고, 오남용·보안 쟁점 대응안을 확정합니다.'
      }
    ],
    objectives: [
      '기존 인사평가 시스템의 큰 개조 없이 AI 시대 성과관리 확장 프레임워크를 수립한다.',
      '구성원의 AI 제작·검증·유지보수 기여를 공식 성과로 인정해 Shadow AI를 자발적으로 양지화한다.',
      '개인 서열화가 아닌 팀 내 역할 충족도와 역량 보완성 관점의 인력 재배치 판단 근거를 확보한다.'
    ],
    points: [
      '기여로 인한 자기 대체 방지: AI 에이전트를 만들고 고도화한 구성원의 암묵지 기여를 별도 KPI로 보호합니다.',
      '보유 ERP·HRM 존중: 무거운 신규 시스템 구축을 강요하지 않고 현행 평가 논리 위에서 확장 가능한 판단 로직을 설계합니다.',
      '직급·경력 공정성 반영: 커리어 패스별 기준 차이와 성과 귀속·이중 집계 방지 원칙을 함께 설계합니다.'
    ],
    inquirySubject: '[자문 문의] 02. 구성원-AI 통합 성과관리 & 인력 운영 자문'
  },
  {
    id: 'p3',
    slug: 'domain-agent-d3',
    number: '03',
    badge: 'FLAGSHIP · AGENT & D3',
    domainLink: 'DOMAIN · AX 역량·업무 재설계 (에이전트·D3)',
    category: '실무자 · 기획자 · 분석가 실전 트랙',
    title: '도메인 AI 에이전트 워크플로우 & D3 실전 과정',
    tagline: '사내 도메인 맥락을 녹인 업무 에이전트 구축과 데이터 기반 1-Page 의사결정(D3) 역량을 한 번에 완성합니다.',
    target: '현업 실무자, 사업·서비스 기획자, 데이터 기반 보고·의사결정 담당자',
    duration: '14~16시간 (2일 집중 또는 PBL 코호트)',
    summary:
      '비개발자 실무자가 복잡한 코딩 문법 대신 숙련자의 판단 기준(Objectify)과 데이터 흐름(Map)을 구조화해 실제 업무 에이전트 MVP를 설계합니다. 함께 결합된 D3(Data-Driven Decision Design) 모듈에서는 2줄 마스터 코드와 생성형 AI 협업으로 통계·공공/사내 데이터에서 1-Page 의사결정 리포트를 완성합니다.',
    deliverables: [
      '내 업무 맞춤형 AI 에이전트 / 자동화 워크플로우 MVP',
      '인간 최종 검토·예외 처리 체크리스트',
      'D3 (Data-Driven Decision) 1-Page 인사이트 리포트'
    ],
    modules: [
      {
        step: 'TRACK A · AGENT WORKFLOW',
        title: '도메인 맥락 기반 에이전트 설계 및 사내 도구 구축',
        detail: '업무 사슬(Task Chaining) 구간을 발굴해 프롬프트·사내 플랫폼·노코드 기반의 실무 에이전트를 직접 제작하고 검증합니다.'
      },
      {
        step: 'TRACK B · D3 DECISION DESIGN',
        title: '통계 직관 · 2줄 파이썬 · AI 협업 리포팅',
        detail: '종속/독립변수 문제 정의(D1) → 2줄 마스터 코드 실행 및 p-value·R² 해석(D2) → So-What 래더링 기반 1-Page 리포트(D3)를 완성합니다.'
      },
      {
        step: 'TRACK C · QUALITY & AUDIT',
        title: 'AI 환각 검증과 비판적 의사결정 훈련',
        detail: '생성형 AI의 분석 결과를 그대로 수용하지 않고 원천 데이터와 예외 조건으로 교차 검증하는 실무 습관을 내재화합니다.'
      }
    ],
    objectives: [
      '단발성 질의응답을 넘어 연속된 업무 과업을 처리하는 도메인 에이전트 워크플로우를 구축한다.',
      '비전공자도 데이터의 인과구조와 기초 통계량을 실무 언어로 번역해 의사결정 근거로 제시한다.',
      '교육 종료 즉시 현업 보고서와 업무 파이프라인에 투입 가능한 산출물을 손에 쥔다.'
    ],
    points: [
      '사내 보안 환경 맞춤 설계: 코파일럿·사내 LLM·Google Colab 등 조직의 허용 환경에 맞춰 실습 스택을 유연하게 구성합니다.',
      '문법 대신 문제 정의와 해석: 코딩 진입장벽은 마스터 템플릿으로 낮추고, 현업 가설 수립과 결과 검증에 집중합니다.',
      '즉시 활용 산출물 중심: 수료가 목표가 아닌 실제 작동하는 에이전트 MVP와 1-Page 리포트 시연으로 마무리합니다.'
    ],
    inquirySubject: '[교육 문의] 03. 도메인 AI 에이전트 & D3 실전 과정'
  },
  {
    id: 'p4',
    slug: 'ax-leadership',
    number: '04',
    badge: 'FLAGSHIP · LEADERSHIP & CULTURE',
    domainLink: 'DOMAIN · AX 역량·업무 재설계 (리더십·변화관리)',
    category: '임원 · 리더 · 조직문화 변화관리',
    title: 'AX 리더십 · 조직문화 변화관리 & 직무재설계',
    tagline: 'AI 도입기 구성원의 불안을 심리적 안전감과 자발적 직무 몰입(Job Crafting)으로 전환하는 리더십 솔루션입니다.',
    target: '임원, 팀장·중간관리자, 조직문화 · HRD · 사내 변화관리자(CA)',
    duration: '1일 집중 (6~8시간) 또는 리더십 코칭 모듈형',
    summary:
      'AI 전환의 성패는 기술 스펙이 아니라 구성원의 심리적 안전감과 리더의 학습 지향 행동에서 갈립니다. 자체 개발 동기 진단 도구(Desire 프리즘)와 잡 크래프팅 프레임워크를 기반으로 구성원이 AI를 위협이 아닌 성장 파트너로 재정의하게 돕고, 리더에게는 AI 시대 1on1 코칭 및 역할 재조정 실행 가이드를 제공합니다.',
    deliverables: [
      'Desire 프리즘 기반 개인·팀 동기 진단 리포트',
      '팀 맞춤형 AI 협업 그라운드룰 · 컬처 덱 초안',
      '리더용 AI 커넥티드 1on1 가이드북'
    ],
    modules: [
      {
        step: 'MODULE 01 · 심리적 안전감과 동기 진단',
        title: 'Desire 프리즘 & AI 전환기 저항 관리',
        detail: '6가지 핵심 직무 욕구(Design, Environment, Safety, Recognition, Identity, Enjoy)를 진단하고 AI 도입 불안을 효능감으로 전환합니다.'
      },
      {
        step: 'MODULE 02 · 리더의 역할 재설계',
        title: 'AI 시대 잡 크래프팅과 팀 업무 재편 리더십',
        detail: '과업·관계·인지의 3요소를 재해석해 팀원의 고부가가치 업무 집중을 지원하는 리더의 의사결정·위임 기준을 설계합니다.'
      },
      {
        step: 'MODULE 03 · 1on1 & 조직문화 정착',
        title: 'AI 페르소나 시뮬레이션 기반 1on1 코칭',
        detail: '저성과자·핵심인재·역할 변화 대상자 등 상황별 코칭 대화를 설계하고 AI 시대 팀 협업 규범을 수립합니다.'
      }
    ],
    objectives: [
      'AI 도입 및 인력 재편 과정에서 나타나는 구성원의 방어적 저항과 번아웃 신호를 조기에 관리한다.',
      '자체 개발 Desire 프리즘 진단을 통해 구성원별 동기 요인에 맞춘 직무재설계(Job Crafting) 전략을 세운다.',
      '리더가 AI 결과물의 단순 검수자가 아닌 학습 분위기 설계자·코치로 역할 모델을 확립한다.'
    ],
    points: [
      '학술 연구 기반 변화관리: 구현과학·심리적 안전감·학습 지향 리더십 실증 연구를 현업 워크숍 언어로 번역했습니다.',
      '15년+ 비즈니스 코칭 노하우 결합: 대기업 임원·팀장 1on1 및 갈등관리 전문 코치진이 퍼실리테이션에 직접 참여합니다.',
      '실천형 결과물: 추상적 다짐 대신 현장에서 바로 쓰는 팀 협업 원칙과 리더 1on1 가이드북을 제작합니다.'
    ],
    inquirySubject: '[교육 문의] 04. AX 리더십 · 조직문화 변화관리'
  }
];

export const TRACK_RECORD: TrackRecordItem[] = [
  {
    sector: '글로벌 화학 · 제조 대기업',
    period: '2026',
    program: '비즈니스 AI 실전 과정 및 직무별 업무 효율화 워크숍',
    scope: '전 임직원 대상 실습형 AI 업무 적용'
  },
  {
    sector: '대기업 유통 · 커머스',
    period: '2026',
    program: 'AX 전략 수립 및 직무 재설계(Work Re-design) 캠프',
    scope: '사업부장 · 팀장 대상 직무 해체 및 재결합 설계'
  },
  {
    sector: '대기업 IT · 플랫폼',
    period: '2026',
    program: '업무 자동화를 위한 실무 AI 에이전트 구축 워크숍',
    scope: '기획 · 운영 실무진 대상 16시간(8H×2일) 핸즈온'
  },
  {
    sector: '대기업 제조 · 반도체 / 그룹 임원',
    period: '2025–2026',
    program: '경영진 AX 리터러시 · AI Agent 워크숍 & 조직개발',
    scope: '전무·부사장급 임원 워크숍 및 다일차 조직개발 협업'
  },
  {
    sector: '공공 · 산업 인재양성 기관',
    period: '2026',
    program: 'AI 시대 직무재설계와 AI 에이전트 활용 · 데이터 기획자 과정',
    scope: '한국생산성본부 공개과정 및 장기 AX 데이터 인재 양성'
  }
];

export const EXPERTS: Expert[] = [
  {
    id: 'yoon',
    name: '윤지연',
    nameEn: 'Jiyeon Yoon',
    image: '/001.jpg',
    title: '데이터와 사람을 잇는 HRD 전문가',
    quote: '"빅데이터로 분석하고, 에듀테크로 설계하며, 코칭으로 변화를 이끌어냅니다."',
    tags: ['#교육컨설턴트', '#피플애널리스트', '#AX_러닝_디자이너', '#퍼실리테이터', '#KPC코치'],
    email: CONTACT_EMAIL,
    summary: '교육공학 석사와 빅데이터(비즈니스인포매틱스) 박사 과정을 통해 인적자원개발(HRD)과 데이터 과학의 융합을 실현하는 전문가입니다. 삼성인력개발원, 웅진씽크빅 등 선도 기업의 데이터 기반 교육 과정 설계 및 자문을 수행했으며, 현재는 생성형 AI와 빅데이터를 활용한 성과 창출형 교육 솔루션을 제공하고 있습니다. 정량적 데이터 분석 역량(파이썬 프로그래밍을 통한 빅데이터 분석, LDA, 텍스트마이닝)과 정성적 코칭/퍼실리테이션 역량(KPC)을 겸비하여 조직의 실질적인 변화를 지원합니다.',
    competencies: [
      'People Analytics: 텍스트 마이닝(LDA) 등을 활용한 조직 진단 및 직원 경험(EX) 설계',
      'AI & Data Literacy: 생성형 AI 및 데이터 분석 도구를 활용한 업무 효율화 및 문제해결',
      'Learning Experience Design: NCS 및 에듀테크 기반의 학습자 중심 교육과정 개발',
      'Facilitation & Coaching: 조직 활성화, 갈등 관리, 비전 수립을 위한 전문 퍼실리테이션'
    ]
  },
  {
    id: 'kim',
    name: '김기현',
    nameEn: 'Kihyun Kim',
    image: '/002.jpg',
    title: '데이터로 진단하고, AI로 설계하며, 교육으로 성과를 만듭니다.',
    quote: '"실전 M&A 경험과 AI 기술을 잇는 비즈니스 전략 파트너"',
    tags: ['#AI교육', '#빅데이터', '#창업교육', '#경영전략', '#마케팅', '#기획력향상', '#평가위원'],
    email: 'kingnation@naver.com',
    summary: '한양대학교에서 MBA 석사와 비즈니스 인포메틱스(빅데이터 전공) 박사 과정을 수료하며 데이터 과학과 경영 전략의 융합을 실현하는 전문가입니다. 라이프앤바이오(주)를 공동 창업하여 글로벌 투자은행(IB)인 모건스탠리PE에 약 800억 원 규모로 매각한 성공적인 엑시트(Exit) 경험을 보유하고 있습니다. 생성형 AI 교육, 빅데이터 분석, 창업 전략 등 기업과 스타트업의 실질적인 성과 창출을 돕는 맞춤형 교육을 제공하고 있습니다.',
    competencies: [
      'AI & Data Literacy: 생성형 AI 교육, 빅데이터 분석 서비스 개발 및 인공지능 융합 서비스 멘토링',
      'Startup & Business Strategy: 신사업 비즈니스 모델 기획, 실전 창업 교육 및 M&A 전략 수립 자문',
      'Business Consulting: 경영 전략, 마케팅, 기획력 향상을 위한 전문 강의 및 컨설팅 수행',
      'Expert Network: 창업진흥원 및 한국전력공사, 정보통신기획평가원, 기업기술정보진흥원 등 평가위원, 한국핀테크지원센터 멘토 활동'
    ]
  },
  {
    id: 'lee',
    name: '이창현',
    nameEn: 'ChangHyun Lee',
    image: '/003.jpg',
    title: '데이터로 AI 성과와 의사결정을 설계하는 MIS 박사',
    quote: '"문제를 정의하고, 데이터로 그 문제를 해결합니다."',
    tags: ['#경영정보시스템박사', '#디지털트랜스포메이션', '#데이터기반의사결정', '#Human_AI신뢰연구', '#AI성과관리', '#데이터기반신사업개발'],
    email: 'newdlckdgus@hanyang.ac.kr',
    summary: '한양대학교 경영학부에서 경영정보시스템(MIS) 학·석·박사를 취득하고, 한양대학교 경영연구소 Post-doc.을 거쳐 한국연구재단 인문사회학술연구교수로 재직 중인 데이터·AI 전략 연구자입니다. Human-AI 증강, AI 투명성·설명가능성 및 신뢰 형성 분야에서 SSCI Q1 국제 저널 논문과 AI·데이터 특허를 보유하고 있으며, 아모레퍼시픽·LG전자·KB금융 등 선도 기업과의 프로젝트를 통해 광고 구매율 최대 115% 향상, 추천시스템 CTR 최대 210% 향상 등 검증된 비즈니스 성과를 만들어 왔습니다. 현재 Lab Re:work에서는 업무 진단 데이터 분석, AI·구성원 성과관리 구조 설계 및 파일럿 효과 측정을 이끌며 기업의 디지털 트랜스포메이션과 데이터 기반 의사결정 역량 내재화를 지원합니다.',
    competencies: [
      'Digital Transformation & Industry Projects: 아모레퍼시픽 New CRM 초개인화 프로세스 도출(2025, 광고 구매율 최대 115% 향상), LG전자 생성형 AI 콘텐츠 추천 전략 연구(2024, 추천시스템 CTR 최대 210% 향상), KB금융 사장님 플러스 UX 컨셉 설계(2023), LG전자 Z세대 고객경험 디자인 및 신제품 기획 기여(2022, LG 리베로·스탠바이미 GO·그램 폴드)',
      'Data-driven Decision-making & AI Performance Design: 업무 진단 데이터 분석, AI·구성원 통합 성과관리 및 의사결정 로직 설계, 가설 검증·인과 추론·실험 설계 기반 파일럿 효과 측정 프로토콜 구축',
      'Human-AI Research (SSCI Q1): AI 증강·투명성·설명가능성·신뢰 분야 국제 최상위 저널 연구 — Information and Management (2026, 1st round R&R, SSCI Q1 / ABDC A*), International Journal of Human-Computer Interaction (2025, SSCI Q1 / ABDC B), International Journal of Human-Computer Studies (2023, SSCI Q1 / ABDC A)',
      'AI & Data Patents: 발성 학습 정보 제공 방법·서버 및 프로그램 특허 등록(2022.08., 등록번호 1024304480000), 멀티모달 AI 활용 건축물 관리 전문가 매칭 시스템 특허 출원(2024.10., 출원번호 10-2024-0142317)',
      'Academic & Corporate Lectures: 한양대학교 경영정보시스템 학·석·박사 및 경영연구소 Post-doc., 한국연구재단 인문사회학술연구교수 / 연세대·한양대·경기대(대학원·학부) 및 LG DX School·스마트인재개발원 등 기업·공공 다수 출강'
    ]
  },
  {
    id: 'nam',
    name: '남미진',
    nameEn: 'Mijin Nam',
    image: '/004.jpg',
    title: '개인과 조직의 잠재력을 ON하는 코칭전문가',
    quote: '"사람과 사람, 사람과 조직, 현재와 미래를 연결하여 지속 가능한 성장을 설계합니다."',
    tags: ['#전문코치', '#코칭', '#리더십', '#소통', '#갈등관리', '#마음챙김'],
    email: 'mindmj53@gmail.com',
    summary: '비즈니스 코칭 분야에서 15년간 100개 이상의 기업 프로젝트를 수행하며 현장 중심의 데이터와 노하우를 축적해온 코칭 전문가입니다. 신입사원부터 임원, 저성과자부터 핵심 인재에 이르기까지 폭넓은 대상과의 프로젝트 경험을 바탕으로 조직의 맥락을 이해하고 빠르게 공감대와 파트너십을 형성합니다. 심리학 기반의 깊이 있는 내면 통찰을 통해 표면적 변화를 넘어 지속가능한 행동 변화를 설계하며, 개인과 조직의 잠재력을 실질적인 성과로 연결하는 전략적 HRD 솔루션을 제공합니다.',
    competencies: [
      'Leadership & Executive 1:1 Coaching: 신임리더, 저성과자, 핵심인재 리더십 일대일 코칭',
      'Group Coaching: 리더십, 역량개발, 온보딩 그룹코칭',
      'Coaching Program Design: 1on1 및 코칭 프로그램 개발, 사내 코치 육성',
      'Organizational Development: 조직문화 개선',
      'Conflict Management: 갈등관리, 감정관리'
    ]
  },
  {
    id: 'jung',
    name: '정상은',
    nameEn: 'Sangeun Jung',
    image: '/005.jpg',
    title: '개인과 조직의 성장을 돕는 HRD전문가',
    quote: '"Crafting Growth Finding ME"',
    tags: ['#조직개발', '#리더십', '#커뮤니케이션', '#커리어개발', '#성격검사', '#코칭'],
    email: 'doingnow1211@gmail.com',
    summary: '조직개발과 리더십 코칭을 기반으로 개인·임원·팀·조직 단위의 변화를 설계해 온 코치·퍼실리테이터입니다. 대기업 및 공공기관을 대상으로 팀장·임원 코칭, 팀코칭, 조직문화 개선 워크숍을 다수 수행해 왔으며, 온보딩·승진 예정자·중간관리자 대상 리더십 프로그램을 통해 실제 현업 성과와 협업 방식을 변화시키는 데 집중해 왔습니다. 버크만 진단을 활용한 개인 및 리더 코칭과 성격 기반 맞춤형 접근을 강점으로 하며, 조직 맥락을 빠르게 이해하고 실천 가능한 변화로 연결하는 현장 중심 코칭을 지향합니다.',
    competencies: [
      'Leadership & Executive Coaching: 팀장·임원 대상 리더십 코칭, 승진자·온보딩 리더 코칭, 관리 역량 강화 코칭',
      'Team Coaching & Organizational Development: 조직문화 개선, 팀 성과 향상, 신규 조직 및 변화기 팀 대상 팀코칭 설계·운영',
      'Birkman-based Coaching: 버크만 진단을 활용한 개인·리더 맞춤형 코칭, 성격·역할 기반 커뮤니케이션 개선'
    ]
  }
];

export const SERVICES: ServiceCardItem[] = [
  {
    title: 'AI Work Redesign · 에이전트 교육',
    eyebrow: '01 · ORG TRAINING & AGENT',
    domainSubModule: 'DOMAIN 하위 체계 01 · AX 역량·업무 재설계',
    href: '/service/org-training',
    description: '단순 툴 사용법을 넘어 DOMAIN 6단계와 D3 방법론을 기반으로 도메인 AI 에이전트 워크플로우와 데이터 의사결정 역량을 구축합니다.',
    keywords: ['AX 역량·업무 재설계', '도메인 AI 에이전트', 'D3 의사결정']
  },
  {
    title: '직무 재설계 · 잡 크래프팅 워크숍',
    eyebrow: '02 · JOB CRAFTING & 4-TASK',
    domainSubModule: 'DOMAIN 하위 체계 02 · 과업 4분류',
    href: '/service/job-crafting',
    description: '팀 업무를 과업 4분류(없앨·맡길·도울·남길 일)로 해체하고, 구성원이 고부가가치 핵심 업무와 일의 의미를 재정의하도록 설계합니다.',
    keywords: ['과업 4분류', '인력·핵심업무 재배치', 'Desire 프리즘']
  },
  {
    title: 'AX 성과관리 · 조직문화 변화관리',
    eyebrow: '03 · AX GOVERNANCE & 3-KPI',
    domainSubModule: 'DOMAIN 하위 체계 03 · 3-KPI 통합 성과관리',
    href: '/service/ax-transformation',
    description: '구성원–AI 통합 3-KPI와 예외 책임 경계를 설계하여 ‘기여로 인한 자기 대체’ 역설과 Shadow AI 리스크를 해결합니다.',
    keywords: ['3-KPI 성과관리', '인력 운영 기준', '심리적 안전감']
  }
];

export const SERVICE_PAGE_CONTENT: Record<string, ServiceDetailContent> = {
  '/service/org-training': {
    eyebrow: 'AI WORK REDESIGN & DOMAIN AGENT',
    domainSubModule: 'DOMAIN 하위 체계 01 · AX 역량·업무 재설계',
    heading: 'AI Work Redesign · 도메인 에이전트 교육',
    summary: '개인의 프롬프트 실습에서 끝나는 교육을 넘어, 팀의 업무 맥락과 숙련자 판단 기준을 AI 에이전트 및 D3 데이터 의사결정 워크플로우로 통합합니다.',
    recommendedTarget: '현업 실무진, 사업·서비스 기획자, 데이터 기반 의사결정 담당자',
    recommendedDuration: '2일 집중 과정(14~16H) 또는 팀 맞춤형 PBL 워크숍',
    tags: ['AX 역량·업무 재설계', 'DOMAIN 6단계', '도메인 AI 에이전트', 'D3 데이터 의사결정'],
    challenges: [
      '전사에 유료 AI 계정을 배포했으나 메일 초안 외에 핵심 업무 활용률이 정체되어 있는 경우',
      '현업 비개발 직군이 데이터 분석과 AI 에이전트 제작에 심리적·기술적 장벽을 느끼는 경우',
      '교육 수료 후 실제 팀 업무에 적용되는 산출물이나 ROI가 남지 않는 경우'
    ],
    approach: [
      { title: '1. 업무 맥락 및 판단 기준 발굴', description: '일반 사례가 아닌 고객사 직무의 실제 과업과 숙련자 판단 기준(Objectify)에서 출발합니다.' },
      { title: '2. 사내 환경 맞춤형 에이전트 & D3 실습', description: '사내 LLM·코파일럿·파이썬 환경 안에서 바로 실행 가능한 에이전트 MVP와 1-Page 리포트를 만듭니다.' },
      { title: '3. 검증 및 현업 정착 멘토링', description: 'AI 환각 검증 기준과 인간 검토 예외 조건을 수립하고 2~4주 후속 적용을 점검합니다.' }
    ],
    deliverables: ['과업 4분류 기반 To-Be 워크플로우', '현업 적용 AI 에이전트 MVP', 'D3 1-Page 의사결정 리포트'],
    relatedProgramId: 'p3',
    relatedProgramSlug: 'domain-agent-d3'
  },
  '/service/job-crafting': {
    eyebrow: 'JOB CRAFTING & WORK DECOMPOSITION',
    domainSubModule: 'DOMAIN 하위 체계 02 · 과업 4분류',
    heading: '직무 재설계 · 잡 크래프팅 워크숍',
    summary: '팀의 업무를 과업 4분류(없앨 일 · 맡길 일 · 도울 일 · 남길 일)로 정밀하게 분해하고, 구성원이 주도적으로 고부가가치 역할을 설계하도록 돕습니다.',
    recommendedTarget: 'AX 추진 조직, 현업 팀장·실무진, HRD·조직문화 담당자',
    recommendedDuration: '1일 워크숍(6~8H) 또는 8~10주 파일럿 병행',
    tags: ['과업 4분류 매트릭스', '잡 크래프팅', 'Desire 프리즘', '핵심업무 재배치'],
    challenges: [
      '관행적 중복 보고와 단순 취합 업무 때문에 핵심 전략 업무에 쓸 시간이 부족한 조직',
      'AI 도입으로 내 직무 가치가 줄어들지 않을까 구성원의 불안과 소극적 태도가 커지는 경우',
      '부서별 특성이 달라 전사 공통의 업무 재설계 표준 프레임을 잡기 어려운 경우'
    ],
    approach: [
      { title: '1. 과업 인벤토리 및 시간 기준값 정리', description: '팀 단위로 반복·정형, 분석·보고, 전문·기술 과업을 쪼개 실제 공수를 시각화합니다.' },
      { title: '2. 현업 주도 과업 4분류 판정', description: '기계적 직무 분류가 아니라 현업이 직접 없앨 일과 AI 위임, 인간 핵심 과업을 구분합니다.' },
      { title: '3. Desire 프리즘 연계 역할 재정의', description: '구성원의 핵심 직무 욕구(6대 Desire)와 연결해 절감된 시간을 의미 있는 핵심 업무로 재배치합니다.' }
    ],
    deliverables: ['팀 업무 인벤토리 · 시간 기준표', '과업 4분류 판정 시트', 'Desire 프리즘 기반 직무 재설계 계획'],
    relatedProgramId: 'p1',
    relatedProgramSlug: 'work-redesign'
  },
  '/service/ax-transformation': {
    eyebrow: 'AX PERFORMANCE & GOVERNANCE',
    domainSubModule: 'DOMAIN 하위 체계 03 · 3-KPI 통합 성과관리',
    heading: 'AX 성과관리 · 조직문화 변화관리 자문',
    summary: '구성원 KPI · AI KPI · 상호작용(DOMAIN) KPI를 분리 설계하여 AI 활용의 정당한 기여 인정을 보장하고, 합리적 인력 운영과 조직 신뢰를 함께 확보합니다.',
    recommendedTarget: '경영진, 인사기획·평가보상·HRD·조직개발 리더',
    recommendedDuration: '4~12주 자문 및 단일 부서 시범 시연(Mini PoC)',
    tags: ['3-KPI 통합 성과관리', '기여로 인한 자기 대체 해소', 'Shadow AI 양지화', '인력 운영 기준'],
    challenges: [
      'AI를 도입했는데 실제로 얼마나 생산성이 높아졌고 어떤 인력 재배치가 필요한지 객관적 기준이 없는 경우',
      'AI로 업무를 줄인 직원이 오히려 불이익을 받을까 봐 노하우와 에이전트를 숨겨 쓰는(Shadow AI) 경우',
      '단기 효율화 압박 속에서 리더와 구성원 간 심리적 안전감과 협업 신뢰가 흔들리는 조직'
    ],
    approach: [
      { title: '1. 3-KPI 통합 성과관리 구조 설계', description: '기존 ERP·HRM 논리를 존중하면서 구성원·AI 직접 성과와 인간의 AI 기여(DOMAIN)를 분리 평가합니다.' },
      { title: '2. 단일 부서 시범 시연(Mini PoC)', description: '전사 시스템 개조 전 대표 부서 1곳의 실제 업무로 판단 기준과 역할 보완성 시나리오를 시연·검증합니다.' },
      { title: '3. 리더십 · 1on1 변화관리 병행', description: '성과 귀속 쟁점 관리와 함께 리더의 학습 지향 행동·1on1 코칭 가이드를 조직에 정착시킵니다.' }
    ],
    deliverables: ['구성원–AI 통합 성과관리 개념 구조도', '3-KPI · DOMAIN 평가 기준표', '인력 운영 의사결정 가이드 및 쟁점 보고서'],
    relatedProgramId: 'p2',
    relatedProgramSlug: 'kpi-governance'
  }
};

export const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: '랩리워크 (Lab Re:work) | AI 시대 업무 재설계 · 통합 성과관리 AX 자문 그룹',
    description: 'Domain First, AI Inside. 랩리워크는 DOMAIN 방법론(AX 역량·업무 재설계, 과업 4분류, 3-KPI)을 기반으로 기업의 AI 업무 재구성과 인력 재배치를 설계합니다.'
  },
  '/services': {
    title: '서비스 소개 | DOMAIN 기반 업무 재설계 · 과업 4분류 · 3-KPI - 랩리워크',
    description: '랩리워크의 자체 방법론 DOMAIN과 3대 하위 체계(AX 역량·업무 재설계, 과업 4분류, 3-KPI 통합 성과관리) 기반 자문·교육 서비스를 소개합니다.'
  },
  '/service/job-crafting': {
    title: '직무 재설계 · 잡 크래프팅 워크숍 | 과업 4분류 기반 업무 재편 - 랩리워크',
    description: '팀의 업무를 과업 4분류(없앨·맡길·도울·남길 일)로 분해하고 Desire 프리즘 진단을 결합해 고부가가치 핵심 업무로 재배치하는 워크숍입니다.'
  },
  '/service/org-training': {
    title: 'AI Work Redesign · 도메인 에이전트 교육 | AX 역량·업무 재설계 & D3 - 랩리워크',
    description: 'DOMAIN 6단계와 D3 데이터 의사결정 프레임을 결합해 현업에서 바로 작동하는 도메인 AI 에이전트 워크플로우를 구축합니다.'
  },
  '/service/ax-transformation': {
    title: 'AX 성과관리 · 조직문화 변화관리 | 구성원-AI 3-KPI - 랩리워크',
    description: '구성원 KPI, AI KPI, 상호작용(DOMAIN) KPI 분리 설계를 통해 기여로 인한 자기 대체 역설과 Shadow AI 리스크를 해소하는 AX 자문입니다.'
  },
  '/programs/work-redesign': {
    title: '01. AI Work Redesign 파일럿 & 워크숍 (DOMAIN 6단계) | 랩리워크',
    description: '팀 단위 업무 해체, 과업 4분류, To-Be 워크플로우, 절감 공수 산정과 확산 Playbook까지 완성하는 플래그십 프로그램입니다.'
  },
  '/programs/kpi-governance': {
    title: '02. 구성원–AI 통합 성과관리 & 인력 운영 자문 (3-KPI) | 랩리워크',
    description: '구성원 KPI·AI KPI·상호작용 KPI 분리 설계와 단일 부서 시범 시연을 통해 합리적 인력 운영 기준을 수립하는 자문 프로그램입니다.'
  },
  '/programs/domain-agent-d3': {
    title: '03. 도메인 AI 에이전트 워크플로우 & D3 실전 과정 | 랩리워크',
    description: '숙련자 판단 기준을 반영한 업무 에이전트 구축과 D3 데이터 기반 1-Page 의사결정 리포트를 완성하는 실전 트랙입니다.'
  },
  '/programs/ax-leadership': {
    title: '04. AX 리더십 · 조직문화 변화관리 & 직무재설계 | 랩리워크',
    description: 'AI 전환기 심리적 안전감과 Desire 프리즘 기반 잡 크래프팅, 리더 1on1 코칭 가이드를 설계하는 변화관리 솔루션입니다.'
  },
  '/blog': {
    title: 'AX 연구 · 현장 인사이트 | 랩리워크',
    description: '워크 리디자인, 인재 평가 기준, 조직문화, 잡 크래프팅에 관한 연구 칼럼과 강의·기업 워크숍 현장 기록을 한곳에 모은 랩리워크 인사이트입니다.'
  },
  '/field-notes': {
    title: 'AX 연구 · 현장 인사이트 | 랩리워크',
    description: '워크 리디자인, 인재 평가 기준, 조직문화, 잡 크래프팅에 관한 연구 칼럼과 강의·기업 워크숍 현장 기록을 한곳에 모은 랩리워크 인사이트입니다.'
  },
  '/field-notes/dongbu-women-2026-ax-training-award-review': {
    title: '서울특별시동부여성발전센터 운영평가 S등급과 함께한 1년: 랩리워크 AX 직무교육 2개 과정 회고 | 랩리워크',
    description: '2026년 서울특별시동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 최고의 강의상(우수상)을 수상했습니다. 1·2과정 총 580시간 AX 직무교육 성과와 서울시 S등급·전국 상위 10% A등급을 거둔 센터의 운영 생태계를 기록합니다.'
  },
  '/field-notes/kpc-ai-job-redesign-agent-course': {
    title: 'AI 시대의 직무재설계와 AI 에이전트 활용 과정 안내 | 랩리워크',
    description: '한국생산성본부 AI 시대의 직무재설계와 AI 에이전트 활용 과정에 랩리워크가 함께합니다. AI와 함께 일하는 방식을 재설계하는 실무형 교육입니다.'
  },
  '/field-notes/dongbu-women-ax-data-planner-course': {
    title: 'AX융합 데이터 기반 기획자 교육 현장 | 랩리워크',
    description: '2026년 서울특별시동부여성발전센터 AX융합 데이터 기반 기획자 교육 현장을 기록합니다. AI 리터러시, 파이썬 데이터 분석, 데이터 기반 기획과 취업 포트폴리오 역량을 다룹니다.'
  },
  '/blog/ai-hrd-training': {
    title: 'AI 시대의 HRD 교육, 무엇이 달라져야 할까 | 랩리워크 블로그',
    description: '생성형 AI 확산 이후 HRD 교육이 단순한 도구 교육을 넘어 업무 재설계와 조직문화 변화관리로 확장되어야 하는 이유를 정리합니다.'
  },
  '/blog/genai-organization-change-evidence-based': {
    title: '생성AI는 조직을 어떻게 바꾸는가 | 랩리워크 블로그',
    description: '2022년 이후 발표된 고인용 연구를 바탕으로 생성AI가 일하는 방식, 직무 구조, 학습 체계, 거버넌스에 미치는 영향을 정리합니다.'
  },
  '/blog/organizational-culture-change-covid-genai': {
    title: '조직문화의 변화: 코로나19와 생성AI 이후 일하는 방식 | 랩리워크 블로그',
    description: '코로나19와 생성AI가 조직문화, 원격근무, 심리적 안전감, 번아웃, AI 거버넌스에 만든 변화를 PubMed 기반 고인용 논문으로 정리합니다.'
  },
  '/blog/ai-work-redesign-after-generative-ai': {
    title: 'AI 도입은 왜 교육보다 일의 재설계가 먼저인가 | 랩리워크 블로그',
    description: '2024년 이후 OpenAlex 논문을 바탕으로 AI 도입이 HRD 교육, 직무 재설계, 심리적 안전감, 리더십, 조직 변화관리에 주는 시사점을 정리합니다.'
  },
  '/blog/generative-ai-employee-training-workflow-redesign': {
    title: '생성 AI 직원 교육 디자인 | 일하는 흐름을 바꾸는 교육 - 랩리워크 블로그',
    description: '생성 AI 직원 교육이 단순한 툴 사용법을 넘어 업무 흐름과 직무 맥락을 다시 설계해야 하는 이유를 익명 합성 사례와 최신 연구 흐름으로 정리합니다.'
  },
  '/blog/hr-mega-trend-ai-work-redesign': {
    title: 'HR 메가 트렌드 AI 시대의 워크 리디자인 | 랩리워크 블로그',
    description: 'AI 시대의 워크 리디자인이 왜 단순한 도구 도입을 넘어 일의 분해와 재결합, 데이터 축적 구조 설계로 이어져야 하는지 정리합니다.'
  },
  '/blog/atd-2026-hrd-shift-multiplier-leadership-context-over-content': {
    title: 'ATD 2026이 보여준 HRD의 전환: 정답을 주는 리더에서 질문하는 멀티플라이어로 바꾸는 AI 시대 리더십 교육 | 랩리워크 블로그',
    description: 'ATD 2026 ICE의 323개 세션 분석과 리즈 와이즈먼 기조강연, 리더십 메타분석 연구를 바탕으로 정답 지시형 관리자에서 심리적 안전감과 맥락을 설계하는 멀티플라이어로 전환하는 AI 시대 리더십 교육 체크리스트를 정리합니다.'
  },
  '/blog/value-chain-ai-workforce-classification-non-developer-ax': {
    title: 'AI 인력 부족은 개발자 부족이 아니다: 가치사슬 기반 AI 인력 분류로 다시 짜는 비개발 직군 AX 전략 | 랩리워크 블로그',
    description: 'SPRi 이슈리포트 IS-227(2026)과 실증 연구를 바탕으로, 개발자 부족 프레임의 한계를 넘어 8단계 가치사슬과 코어·응용·융합·일반활용 4유형 AI 인력 분류로 비개발 현업 AX를 설계하는 전략을 정리합니다.'
  },
  '/blog/three-kpi-ai-performance-management-contribution-paradox': {
    title: 'AI로 일을 줄인 직원이 오히려 불이익을 걱정한다면: 기여 역설과 Shadow AI를 푸는 AI 성과관리 | 랩리워크 블로그',
    description: 'AI로 업무를 줄인 직원이 역할 축소와 유지보수 부담을 우려해 Shadow AI로 숨어드는 기여 역설을 짚고, 구성원·AI·상호작용 3-KPI로 성과 귀속을 설계하는 AI 성과관리 기준을 정리합니다.'
  },
  '/blog/tacit-knowledge-codification-beyond-human-bound-ax': {
    title: '말하듯 적은 현업 업무를 재사용 워크플로우로 바꾸는 암묵지 구조화 전략 | 랩리워크 블로그',
    description: '2026 AX in Action 워크숍(손진호 알고리즘랩스 대표)과 지식 창조·HCI 연구를 바탕으로, 투입 인력에 묶인 용역형 전환의 한계를 넘어 숙련자 암묵지 구조화로 확장 가능한 AI 워크플로우를 만드는 기준을 정리합니다.'
  },
  '/blog/agentic-ai-probabilistic-meets-deterministic-enterprise-roi': {
    title: '기업의 94%가 ROI를 못 보는 진짜 이유: 에이전틱 AI를 수익으로 바꾸는 3단계 플레이북 | 랩리워크 블로그',
    description: '2026 AX in Action 워크숍(김근명 세일즈포스 아키텍트)과 인간 중심 AI 연구를 바탕으로, 확률론적 에이전틱 AI와 결정론적 핵심 시스템을 결합해 실질 ROI를 만드는 3단계 설계 원칙을 정리합니다.'
  },
  '/blog/from-individual-ai-productivity-to-firm-ax-performance': {
    title: '직원은 AI로 빨라졌는데 회사는 왜 그대로일까: 개인 생산성을 기업 성과로 잇는 기업 AX 설계 | 랩리워크 블로그',
    description: '2026 AX in Action 기조강연(강효석 서울대 교수)과 실증 연구를 바탕으로, AI 역량의 울퉁불퉁한 경계와 번아웃 역설을 넘어 개인 생산성을 조직 수익성으로 연결하는 기업 AX 설계 기준을 정리합니다.'
  },
  '/blog/conflict-intelligent-leadership-cloud-problems-ax': {
    title: '시계 문제처럼 풀려다 조직이 멈추는 이유: AI 전환기 갈등을 성과로 바꾸는 갈등지능형 리더십 | 랩리워크 블로그',
    description: '2026 동아비즈니스포럼 피터 콜먼 컬럼비아대 교수 강연과 메타분석 연구를 바탕으로, AI 전환기 반복 갈등을 단순 조율이 아닌 구조와 면역력의 관점으로 푸는 갈등지능형 리더십 전략을 정리합니다.'
  },
  '/blog/ai-hrd-beyond-answer-giving-ai-tutor-design': {
    title: '교육 만족도는 높은데 왜 실력은 안 늘까: 답을 주는 AI를 넘어 사고력을 키우는 AI HRD 설계 | 랩리워크 블로그',
    description: '2026 AX in Action 포럼 강양석 대표 발표와 교육심리 실증 연구를 바탕으로, 정답 대행이 만드는 학습 착각을 넘어 문답과 논증 중심의 사고력을 기르는 AI HRD 설계 원칙을 정리합니다.'
  },
  '/blog/ai-job-redesign-four-quadrant-error-cost-matrix': {
    title: 'AI가 사람보다 조금 못해도 써야 하는 업무와 절대 넘기면 안 되는 업무: 오류 비용으로 짜는 AI 직무재설계 | 랩리워크 블로그',
    description: '2026 동아비즈니스포럼 앤디 우 하버드대 교수 기조강연과 실증 연구를 바탕으로, 오류 비용과 데이터 유무에 따른 4분면 과업 배치 및 AI 직무재설계 기준을 정리합니다.'
  },
  '/blog/breaking-false-alignment-true-agreement-ai-culture': {
    title: '회의실에서는 모두 고개를 끄덕였는데 AI 전환이 멈추는 이유: 거짓 합의를 깨는 생산적 토론 설계 | 랩리워크 블로그',
    description: '2026 동아비즈니스포럼 줄리아 다 BCG 파트너 강연과 심리적 안전감 연구를 바탕으로, 임원진의 거짓 합의를 넘어 임원과 현장 간 변화 거리를 좁히는 AI 조직문화 5단계 합의 설계를 정리합니다.'
  },
  '/blog/scientific-experimentation-d3-data-driven-decision': {
    title: '직급 높은 사람의 직감과 AI 환각이 만날 때: 과학적 실험으로 바꾸는 데이터 기반 의사결정 | 랩리워크 블로그',
    description: '2026 동아비즈니스포럼 스테펀 톰키 하버드대 교수 강연과 실증 연구를 바탕으로, 직급자의 직감과 AI 환각에 휘둘리지 않고 반증 가능한 가설과 작은 실험으로 판단하는 데이터 기반 의사결정 원칙을 정리합니다.'
  },
  '/blog/why-smart-organizations-resist-ai-four-frictions': {
    title: '똑똑한 조직일수록 좋은 AI 기술을 거부하는 이유: 기능을 더하기 전에 4가지 마찰부터 줄여야 합니다 | 랩리워크 블로그',
    description: '2026 동아비즈니스포럼 데이비드 숀설 교수 강연과 행동과학 연구를 바탕으로, 지시와 보상만 늘리는 대신 관성·노력·감정·반발의 4가지 마찰을 낮춰 AI 변화저항을 푸는 설계 기준을 정리합니다.'
  },
  '/blog/ai-leadership-employee-trust-work-change': {
    title: 'AI 도구는 다 깔렸는데 조직이 제자리인 이유: 직원 신뢰와 업무 변화에서 갈리는 리더의 조건 | 랩리워크 블로그',
    description: '2026 동아비즈니스포럼 피터 카펠리 교수 강연 사례와 실증 연구를 바탕으로, AI 도입 이후 직원 신뢰와 업무 재설계로 성과를 만드는 AX 리더십의 조건을 정리합니다.'
  },
  '/blog/human-ai-role-boundary-four-task-classification': {
    title: '주방은 자동화했는데 왜 서빙과 최종 검수는 사람이 남았을까: 과업 4분류로 설계하는 사람과 AI의 경계 | 랩리워크 블로그',
    description: '자동화 스마트매장 현장 관찰과 메타분석 연구를 바탕으로, 기술 도입 전에 없앨 일·맡길 일·도울 일·남길 일을 나누는 과업 4분류 기준을 정리합니다.'
  },
  '/blog/ai-era-talent-evaluation-criteria': {
    title: 'AI 시대의 새로운 인재 평가 기준 | 랩리워크 블로그',
    description: '생성형 AI 시대에 기존 성과 평가가 왜 한계를 맞는지, AI 리터러시와 업무 재설계 과정을 중심으로 새로운 인재 평가 기준을 정리합니다.'
  }
};

export const FAQS = [
  {
    question: '기존 생성형 AI 툴 교육과 랩리워크의 AI Work Redesign은 무엇이 다른가요?',
    answer:
      '개인 단위의 프롬프트나 툴 기능 학습만으로는 팀의 보고 체계와 일의 흐름이 바뀌지 않습니다. 랩리워크는 DOMAIN 6단계 방법론으로 팀 업무를 과업 단위로 분해하고, 없앨 일·맡길 일·도울 일·남길 일의 과업 4분류를 통해 절감 공수와 핵심 업무 재배치 기준을 함께 설계합니다.'
  },
  {
    question: '구성원–AI 통합 성과관리(3대 KPI)는 왜 필요한가요?',
    answer:
      '구성원이 AI로 업무 시간을 줄일수록 본인의 역할이나 평가 입지가 줄어드는 ‘기여로 인한 자기 대체’ 역설이 발생하면 AI를 숨겨 쓰거나(Shadow AI) 지식 공유를 기피하게 됩니다. 구성원 KPI, AI KPI, 상호작용(DOMAIN) KPI를 분리 측정하면 AI 기여 가치를 정당하게 인정하면서 합리적인 인력 운영이 가능합니다.'
  },
  {
    question: 'DOMAIN 6단계 방법론은 어떤 순서로 진행되나요?',
    answer:
      'Discover(업무·문제 발견), Objectify(숙련자 판단 기준 객관화), Map(데이터·과업 4분류 매핑), Accountable(AI 권한과 인간 검토·예외 책임 경계 설정), Integrate(사람–AI 협업 워크플로우 통합), Navigate(효과 측정과 전사 확산 Playbook 구축)의 6단계로 진행됩니다.'
  },
  {
    question: '사내 보안 환경이나 비개발 직군에서도 도입할 수 있나요?',
    answer:
      '가능합니다. 랩리워크는 특정 외부 툴에 종속되지 않고 고객사가 보유한 사내 AI 플랫폼과 보안 기준 안에서 설계합니다. 비전공 실무자도 숙련자의 판단 기준을 구조화해 D3 의사결정 및 AI 에이전트 워크플로우를 현업에 적용할 수 있도록 지원합니다.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'atd-2026-hrd-shift-multiplier-leadership-context-over-content',
    title: 'ATD 2026이 보여준 HRD의 전환: 정답을 주는 리더에서 질문하는 멀티플라이어로 바꾸는 AI 시대 리더십 교육',
    description: 'ATD 2026 ICE의 323개 세션 분석과 리즈 와이즈먼 기조강연, 리더십 메타분석 연구를 바탕으로 정답 지시형 관리자에서 심리적 안전감과 맥락을 설계하는 멀티플라이어로 전환하는 AI 시대 리더십 교육 체크리스트를 정리합니다.',
    category: 'AI HRD',
    date: '2027-01-02',
    readTime: '6분',
    tags: ['ATD 2026', 'AI 시대 리더십', '심리적 안전감', 'AI HRD'],
    paragraphs: [
      '2026년 5월 열린 세계 최대 인재개발 컨퍼런스 ATD 2026에서 리더십 개발은 3년 연속 최다 세션 트랙을 기록했고, 그 안의 1위 키워드는 기술이 아니라 심리적 안전감과 신뢰였습니다. 기조강연에서 리즈 와이즈먼이 강조했듯, AI가 정답을 즉시 내놓는 시대일수록 리더는 직접 해결사가 아니라 날카로운 질문과 과제 설계로 팀의 지능을 키우는 멀티플라이어로 바뀌어야 합니다. 임파워링 리더십, 코칭, 겸손한 리더십 메타분석 연구들도 권한과 소유권을 팀에 돌려줄 때 학습과 성과가 함께 올라감을 뒷받침합니다.',
      '2026년 5월 미국 로스앤젤레스에서 전 세계 80개국 1만여 명의 HR·HRD 전문가가 모인 ATD 2026 현장에서는 예상 밖의 장면이 확인됐습니다. 전체 세션에서 AI가 단일 주제 1위(17.6%)를 차지할 만큼 기술 전환이 거셌지만, 14개 트랙 중 3년 연속 가장 많은 71개 세션이 몰린 분야는 리더십과 관리 개발이었습니다. 게다가 개인 리더십 역량 트랙까지 새롭게 신설됐습니다.',
      '멀티플라이어 리더십이란 AI와 정보가 넘치는 환경에서 리더가 스스로 모든 정답을 쥔 해결사가 되려 하지 않고, 명확한 문제 정의와 질문, 심리적 안전감을 통해 구성원의 사고력과 소유권을 끌어올리는 리더십 방식을 말합니다.',
      '기술의 파도 한가운데서 다시 소환된 심리적 안전감과 펜의 비유',
      '국내 연구팀이 ATD 2026의 7개 대형 트랙 323개 세션을 전수 분석한 결과는 현업 HRD 담당자에게 또렷한 신호를 줍니다. 리더십 트랙에서 가장 빈번히 다뤄진 1위 키워드는 AI 도구 활용법이 아니라 심리적 안전감과 신뢰였습니다. 학습 효과 측정과 ROI 역시 처음으로 독립 키워드 군으로 떠올랐습니다. 세계경제포럼(WEF) 2025 보고서가 2030년까지 핵심 스킬의 39%가 바뀐다고 전망하는 가운데, 구성원이 흔들림 속에서 새 방식을 실험하려면 먼저 안전하게 실패하고 질문할 기반이 필요하다는 합의가 모인 것입니다.',
      '기조강연에 나선 리즈 와이즈먼은 이 변화를 디미니셔와 멀티플라이어의 대비로 짚었습니다. 업무가 막힐 때 리더가 직접 뛰어들어 마침표를 찍어 버리는 순간, 그 과업은 더 이상 팀원의 것이 아니게 됩니다. 와이즈먼은 리더가 손에 쥔 펜을 팀원에게 돌려주어 실무자가 끝까지 주도권을 쥐게 하는 우아한 절제를 강조했습니다.',
      '지식(콘텐츠)에서 맥락(컨텍스트)으로 옮겨 가는 평가 기준',
      '이번 컨퍼런스가 남긴 또 하나의 핵심은 AI 활용의 진화 단계입니다. 처음에는 AI에게 답을 묻는 검색 단계였다면, 지금은 좋은 질문을 던지는 프롬프트 단계를 지나 일의 순서와 조건을 설계하는 프로토콜 단계로 넘어가고 있습니다.',
      '이 변화는 조직이 사람을 보는 기준을 뒤바꿉니다. 자료와 지식 같은 콘텐츠는 이제 AI가 순식간에 가져옵니다. 반면 왜 지금 이 일이 우선인지, 이해관계자가 무엇을 우려하는지, 과거 의사결정이 왜 그렇게 흘렀는지 같은 컨텍스트(맥락)는 현장의 경험으로만 쌓입니다. 즉, AI 시대의 리더와 HRD가 길러야 할 역량은 정답을 많이 아는 지식이 아니라 맥락을 읽고 AI와 팀에게 명확한 과제를 설계하는 힘입니다.',
      '권한 위임, 코칭, 겸손한 리더십의 효과를 입증한 연구',
      '학술 연구도 해결사형 통제보다 질문·위임형 리더십의 우위를 일관되게 증명합니다. 리 등(2018)의 메타분석은 구성원에게 자율성과 의미, 신뢰를 부여하는 임파워링 리더십이 심리적 임파워먼트를 높여 과업 성과와 창의성 모두를 유의미하게 끌어올린다고 밝혔습니다.',
      '존스 등(2016)의 직장 코칭 메타분석 역시 코칭 개입이 기술 습득과 직무 성과, 자기효능감 전반에 긍정적 효과를 낸다는 사실을 검증했습니다. 오웬스와 헤크먼(2016)의 연구에서도 리더가 자신의 한계를 인정하고 구성원의 강점과 기여를 드러내는 겸손한 리더십을 보일 때 팀 전체에 학습과 성장 지향 분위기가 전염되어 성과가 높아지는 것으로 나타났습니다.',
      '현장 리더십을 바꾸는 랩리워크의 점검 기준 4가지',
      '랩리워크는 이 지점을 이론 강의로만 풀지 않습니다. 오케스트라 지휘자가 단원의 바이올린을 빼앗아 직접 연주하지 않고 전체 화음의 맥락과 박자를 조율하듯, AI 시대 리더도 실무자의 결과물을 대신 고쳐 주는 대신 기준과 맥락을 설계해야 합니다. 그래서 랩리워크는 리더십 교육과 조직문화 변화관리를 설계할 때 Desire 프리즘 동기 진단과 1on1 코칭 가이드를 결합해 네 가지를 먼저 점검합니다.',
      '첫째 회의에서 리더가 결론부터 내리지 않고 팀의 판단 근거를 먼저 묻는 질문 비중이 늘고 있는가입니다. 둘째 AI 초안을 검토할 때 문구를 대신 고쳐 주지 않고 수정 기준과 맥락만 짚어 펜을 실무자에게 돌려주는가입니다. 셋째 팀원별 직무 동기와 강점을 진단해 절감된 시간을 고유 강점이 살아나는 핵심 과업으로 재배치하고 있는가입니다. 넷째 교육 만족도 설문에서 멈추지 않고 현업 1on1 실행률과 업무 흐름 변화까지 추적하고 있는가입니다. 지금 우리 회사의 리더십 교육은 정답을 잘 아는 관리자를 키우고 있습니까, 아니면 팀의 지능을 키우는 멀티플라이어를 설계하고 있습니까?',
      '자주 묻는 질문',
      'ATD 2026 트렌드를 반영할 때 팀장 AI 리더십 교육에서 가장 먼저 바꿔야 할 것은 무엇인가요?',
      '프롬프트 기능 시연 비중을 줄이고, AI가 만든 결과물을 팀원과 어떻게 검토하며 어떤 기준으로 권한과 책임을 나눌지 다루는 실전 1on1과 피드백 시뮬레이션으로 전환해야 합니다.',
      '교육 효과 측정(ROI)을 강화하려면 HRD 담당자가 당장 무엇부터 기록해야 하나요?',
      '수강 완료율과 강의 만족도 외에, 교육 전후 팀의 반복 업무 소요 시간 변화, 리더의 위임·피드백 행동 변화, 실제 현업에 적용된 업무 흐름 개선 건수 가운데 한두 가지를 사전 합의해 추적하는 것이 현실적입니다.',
      '마무리하며',
      '지능의 비용이 끝없이 낮아지는 시대일수록 조직의 격차는 기술 스펙이 아니라 리더가 여는 질문의 깊이와 신뢰의 공간에서 벌어집니다. 랩리워크는 이번 글로벌 HRD 컨퍼런스가 가리킨 사람 중심 전환을 현장의 1on1과 잡 크래프팅, 심리적 안전감 설계로 구체화해 가겠습니다. 이번 주 팀 회의에서 내가 먼저 마침표를 찍는 대신 팀원에게 펜을 넘겨줄 의사결정 한 가지는 무엇입니까?'
    ],
    takeaways: [
      'ATD 2026에서 리더십 개발은 3년 연속 최다 세션 트랙을 기록했고, 핵심 1위 키워드는 기술이 아니라 심리적 안전감과 신뢰였습니다.',
      '지식(콘텐츠)이 흔해진 AI 시대에는 정답을 제시하는 해결사가 아니라 맥락(컨텍스트)을 설계하고 팀에게 펜을 돌려주는 멀티플라이어 리더십이 요구됩니다.',
      '임파워링 리더십·코칭·겸손한 리더십 연구와 Desire 프리즘·1on1 실행 지표를 결합해야 리더십 교육이 현업 행동 변화로 이어집니다.'
    ],
    sources: [
      '서울대학교 산업인력개발학과 피플랩 · ATD 2026 ICE 디브리핑 리포트. (2026). ATD 2026 ICE 트랙·세션 분석 및 기조강연(Liz Wiseman) 리뷰.',
      'World Economic Forum. (2025). The Future of Jobs Report 2025.',
      'Lee, A., Willis, S., & Tian, A. W. (2018). Empowering leadership: A meta-analytic examination of incremental contribution, mediation, and moderation. Journal of Organizational Behavior. https://doi.org/10.1002/job.2220',
      'Jones, R. J., Woods, S. A., & Guillaume, Y. R. F. (2016). The effectiveness of workplace coaching: A meta-analysis of learning and performance outcomes from coaching. Journal of Occupational and Organizational Psychology. https://doi.org/10.1111/joop.12119',
      'Owens, B. P., & Hekman, D. R. (2016). How Does Leader Humility Influence Team Performance? Exploring the Mechanisms of Contagion and Collective Promotion Focus. Academy of Management Journal. https://doi.org/10.5465/amj.2013.0660'
    ]
  },
  {
    slug: 'value-chain-ai-workforce-classification-non-developer-ax',
    title: 'AI 인력 부족은 개발자 부족이 아니다: 가치사슬 기반 AI 인력 분류로 다시 짜는 비개발 직군 AX 전략',
    description: 'SPRi 이슈리포트 IS-227(2026)과 실증 연구를 바탕으로, 개발자 부족 프레임의 한계를 넘어 8단계 가치사슬과 코어·응용·융합·일반활용 4유형 AI 인력 분류로 비개발 현업 AX를 설계하는 전략을 정리합니다.',
    category: '워크 리디자인',
    date: '2026-12-31',
    readTime: '6분',
    tags: ['AI 인력 분류', '비개발 직군 AX', '워크 리디자인', '과업 4분류'],
    paragraphs: [
      '기업이 느끼는 AI 인력 부족은 단순히 모델 개발자가 모자라서가 아니라, 검증·운영·산업 적용·현업 활용으로 수요가 이동한 구조적 불균형에서 비롯됩니다. 소프트웨어정책연구소(SPRi) 이슈리포트 IS-227은 기존 개발자 중심 틀을 넘어 8단계 가치사슬과 코어·응용·융합·일반활용 4유형으로 AI 인력 분류를 재정립할 것을 제안합니다. 실제 AX 성과를 내려면 소수 개발자 확보에 머물지 않고 비개발 현업이 도메인 문제를 AI 과업으로 번역하는 융합·활용 역량을 함께 설계해야 합니다.',
      '2026년 3월 25일 소프트웨어정책연구소(SPRi)가 발간한 이슈리포트 IS-227은 산업 현장이 오랫동안 붙잡아 온 전제 하나를 정면으로 뒤집었습니다. 많은 기업이 AI 전환이 더딘 이유로 개발자 부족을 꼽지만, 실제로 막히는 지점은 알고리즘 개발이 아니라 검증과 운영, 도메인 적용, 비개발 현업 활용 단계의 인력 공백이라는 진단입니다.',
      '가치사슬 기반 AI 인력 분류란 AI 인력을 단일 직종이나 개발자 직무명으로 묶지 않고, 기획과 데이터 확보부터 모델 개발, 검증, 배포 운영, 산업과 조직 전환까지 8단계 가치사슬에서 수행하는 역할과 유형으로 구분하는 체계를 말합니다.',
      '개발자만 찾다 놓치는 4가지 역할과 현장 병목',
      '보고서가 짚은 현행 분류의 한계는 기업 인사 현장의 모습과 그대로 겹칩니다. 기존 국가표준직업분류나 산업 실태조사는 주로 AI 공급 기업과 개발자 직무를 중심으로 짜여 있습니다. 그러다 보니 같은 개발자나 실무자라는 이름 아래에서도 기초 모델을 다루는 역할, 검색 증강(RAG) 시스템을 엮는 역할, 안전성과 편향을 검증하는 역할, 현업 프로세스에 AI를 녹여 내는 역할의 차이가 전혀 보이지 않습니다.',
      '실제 기존 분류표와 대조해 보면 AI 거버넌스, 성능·안전성 검증, 산업별 AI 적용, 비개발 직무의 AI 활용 실무는 대부분 기존 직종에 대응하지 않는 미분류 영역으로 비어 있었습니다. 즉, 조직이 현장에 필요한 진짜 병목을 직무 이름으로는 찾아낼 수 없는 상태가 이어져 온 것입니다.',
      '코어·응용·융합·일반활용, 무엇이 다른가',
      'SPRi 보고서는 이 한계를 풀기 위해 AI 인력을 네 가지 유형으로 나눕니다. 첫째 코어 인력은 모델과 알고리즘 원천 기술을 연구하고 개발합니다. 둘째 응용 인력은 만들어진 기술을 서비스, 시스템 통합, 운영 관리(MLOps·LLMOps)로 구현해 안정적으로 돌립니다. 셋째 융합 인력은 제조·금융·의료·유통 같은 산업 도메인 지식과 AI를 결합해 현장 문제를 과업과 서비스 구조로 설계합니다. 넷째 일반활용 인력은 개발을 직접 하지 않더라도 마케팅, 인사, 재무, 공정 관리 같은 일상 업무에서 AI로 효율과 의사결정을 높입니다.',
      '미국 연방인사관리국(OPM) 역시 AI를 별도 직렬로 떼어 내지 않고 기존 직무 안에서 전체 업무 시간의 25% 이상 AI 업무를 수행하는 역할을 식별해 역량을 결합하는 방식을 택했습니다. 다시 말해 AI가 특정 부서의 특수 기술이 아니라 전 산업으로 퍼지는 범용 기술이 되면서, 승부는 소수 코어 개발자 확보에서 현업 융합·일반활용 인력의 밀도로 옮겨 갔습니다.',
      '과업 재편과 기업 성장을 입증한 경제·경영 연구',
      '국제 학술 연구도 기술 확산기에 새로운 보완 역할이 성과를 좌우한다는 점을 일관되게 보여 줍니다. 아세모글루와 레스트레포(2019)는 자동화 기술이 기존 과업을 대체하는 데 그치지 않고 인간이 맡아야 할 새로운 보완 과업을 만들어 내며, 이 새 과업을 조직에 안착시키는 역량이 노동 생산성과 성장의 핵심임을 밝혔습니다.',
      '펠튼 등(2021)의 산업·직업별 AI 노출도 연구 역시 AI 영향력이 소프트웨어 개발 직군에 국한되지 않고 기획, 분석, 관리 같은 폭넓은 비개발 지식 직무 전반으로 퍼져 있음을 실증했습니다. 바비나 등(2024)의 대규모 기업 연구에서도 AI 인적 자본에 투자한 기업은 단순 비용 절감이 아니라 제품 혁신과 매출 성장에서 뚜렷한 격차를 만들어 냈습니다.',
      '가치사슬 병목에서 출발하는 랩리워크의 업무 재설계',
      '도구보다 일의 흐름을 먼저 봅니다. 병원이 수술실 전문의만 늘리고 간호와 검진, 예약 체계를 그대로 두면 환자 대기 시간이 줄지 않듯, 기업도 코어 AI 개발자만 영입하고 현업의 기획·검증·운영 역할을 비워 두면 프로젝트는 시범 단계에서 멈춥니다.',
      '그래서 랩리워크는 고객사의 인력 전환을 설계할 때 DOMAIN 6단계와 과업 4분류(없앨 일·맡길 일·도울 일·남길 일)를 AI 인력 분류 관점과 연결해 적용합니다. 현업 부서의 업무를 과업 단위로 분해해 어떤 역할이 융합 설계를 맡고 어떤 역할이 검증과 일반활용을 맡을지 지도화합니다. 그래야 외부 채용에 의존하지 않고 사내 도메인 숙련자를 융합·활용 인력으로 키우는 현실적 경로가 열립니다. 지금 우리 회사의 AX 인력 계획은 개발자 채용 숫자에만 머물러 있습니까, 아니면 현업의 융합·검증·활용 역할까지 함께 그리고 있습니까?',
      '자주 묻는 질문',
      '중견·중소기업은 코어 AI 개발자를 뽑기 어려운데 어떻게 AX를 시작해야 하나요?',
      '모델을 직접 바닥부터 만드는 코어 개발보다 이미 검증된 AI 모델을 사내 업무 흐름에 붙이는 융합·일반활용 단계부터 시작하는 편이 현실적입니다. 도메인 맥락을 잘 아는 내부 실무자에게 문제 정의와 과업 4분류, 결과 검증 역할을 맡기면 개발자 없이도 실질 성과를 낼 수 있습니다.',
      '가치사슬 기반 AI 인력 분류를 사내 HRD 교육에 어떻게 적용할 수 있나요?',
      '전 직원을 한 반에 모아 같은 프롬프트 강의를 듣게 하는 대신, 기초 일반활용 트랙, 현업 업무를 재설계하는 융합 트랙, 검증·운영 거버넌스 트랙으로 역할을 나누어 교육 목표와 산출물을 다르게 설계해야 합니다.',
      '마무리하며',
      'AI가 범용 기술로 자리 잡은 지금, 인력 부족을 개발자 머리수로만 해석하는 조직은 정작 현장에서 필요한 전환 동력을 놓칩니다. 랩리워크는 가치사슬 전반의 역할 지도를 바탕으로 비개발 현업이 스스로 일의 흐름을 다시 짜는 실전 AX 전환을 함께 설계하겠습니다. 이번 주 인력·교육 기획 회의에서 우리 조직의 가치사슬 중 가장 비어 있는 역할 칸 하나를 짚어 보시면 어떻겠습니까?'
    ],
    takeaways: [
      '산업 현장의 AI 인력 부족은 모델 개발자 총량 부족보다 검증·운영·산업 적용·현업 활용 단계의 구조적 병목에서 비롯됩니다.',
      'SPRi 이슈리포트 IS-227은 직종 중심 분류의 한계를 넘어 8단계 가치사슬과 코어·응용·융합·일반활용 4유형으로 AI 인력 분류를 재정립할 것을 제시합니다.',
      'DOMAIN 6단계와 과업 4분류를 결합해 사내 도메인 숙련자를 융합·검증·활용 역할로 전환할 때 비개발 직군 중심의 AX 성과가 열립니다.'
    ],
    sources: [
      '지은희. (2026). AI 확산 시대에 대응한 가치사슬 기반 AI 인력 분류체계 재정립. 소프트웨어정책연구소(SPRi) 이슈리포트 IS-227.',
      'Acemoglu, D., & Restrepo, P. (2019). Automation and New Tasks: How Technology Displaces and Reinstates Labor. Journal of Economic Perspectives. https://doi.org/10.1257/jep.33.2.3',
      'Felten, E., Raj, M., & Seamans, R. (2021). Occupational, industry, and geographic exposure to artificial intelligence: A novel dataset and its potential uses. Strategic Management Journal. https://doi.org/10.1002/smj.3286',
      'Babina, T., Fedyk, A., He, A., & Hodson, J. (2024). Artificial intelligence, firm growth, and product innovation. Journal of Financial Economics. https://doi.org/10.1016/j.jfineco.2023.103745'
    ]
  },
  {
    slug: 'three-kpi-ai-performance-management-contribution-paradox',
    title: 'AI로 일을 줄인 직원이 오히려 불이익을 걱정한다면: 기여 역설과 Shadow AI를 푸는 AI 성과관리',
    description: 'AI로 업무를 줄인 직원이 역할 축소와 유지보수 부담을 우려해 Shadow AI로 숨어드는 기여 역설을 짚고, 구성원·AI·상호작용 3-KPI로 성과 귀속을 설계하는 AI 성과관리 기준을 정리합니다.',
    category: '성과·리더십',
    date: '2026-12-29',
    readTime: '6분',
    tags: ['AI 성과관리', '3-KPI', '기여 역설', 'Shadow AI'],
    paragraphs: [
      '구성원이 AI로 업무 시간을 줄일수록 본인 역할이 좁아지거나 평가에서 불이익을 우려하면, 노하우를 숨기고 개인적으로만 AI를 쓰는 Shadow AI가 퍼집니다. 사내 업무 자동화를 만든 실무자에게 고장 수정과 문의만 몰리고 공식 점수가 없으면, 가장 유능한 기여자부터 공유를 멈추게 됩니다. 구성원 KPI, AI KPI, 상호작용 KPI를 분리하는 3축 설계는 기여 역설을 풀고 합리적인 인력 운영 기준을 세우는 출발점입니다.',
      '아래 장면은 특정 한 기업의 이야기가 아니라, AI 전환을 추진하는 여러 조직을 만나며 반복해서 확인한 패턴을 재구성한 것입니다. 사내에 유료 AI 계정을 배포하고 활용 캠페인을 열었지만, 정작 현장에서는 누가 어떤 방식으로 시간을 줄였는지 보고서에 올라오지 않습니다. 실무자들은 개인적으로 만든 프롬프트와 자동화 흐름을 조용히 혼자만 쓰고 공유를 꺼립니다.',
      'AI 성과관리란 AI가 만들어 낸 직접 효율과 그 AI를 설계하고 검증하며 유지보수한 구성원의 인간 기여를 분리해 측정하고 보상하는 평가 체계를 말합니다.',
      '일을 줄여 놓았더니 내 자리가 좁아지는 기여 역설',
      '현장에서 자주 보는 장면입니다. 한 부서의 실무자가 밤늦게까지 반복 보고서 취합 과정을 정리해 AI 자동화 흐름을 만들어 냈습니다. 팀 전체의 작업 시간은 눈에 띄게 줄었지만, 곧 두 가지 갈등이 따라옵니다. 첫째는 자동화 도구가 고장 나거나 모델 버전이 바뀔 때마다 제작자 한 사람에게 수정 문의가 쏟아지는데, 정작 연말 고과에는 유지보수 공수가 한 줄도 잡히지 않는 일입니다.',
      '둘째는 더 근본적인 불안입니다. 업무 시간이 줄어든 사실이 보고되는 순간 내 역할이 축소되거나 인력 재배치 대상이 되지 않을까 하는 두려움이 생깁니다. AI로 조직 효율을 높인 기여자가 오히려 자기 입지를 좁히는 이 구조를 랩리워크는 기여 역설이라 부릅니다. 즉, 평가 기준이 예전 그대로인데 효율화만 재촉하면 구성원은 회사 모르게 AI를 쓰는 Shadow AI로 숨어들 수밖에 없습니다.',
      '기술의 한계가 아니라 성과 귀속과 평가 구조의 문제',
      '조직이 이 지점에서 흔히 하는 실수는 통제 정책이나 보안 규정만 높이는 일입니다. 사용을 막는다고 Shadow AI가 사라지지 않습니다. 반대로 단순 AI 사용 횟수만 평가에 넣으면 의미 없는 질문을 반복하는 형식적 활용만 늘어납니다.',
      '핵심은 성과를 누구에게 어떻게 귀속시킬지 기준을 나누는 데 있습니다. 기존 평가 체계는 사람이 직접 산출한 결과만 봅니다. 반면 AI가 업무 일부를 맡기 시작한 조직에서는 세 가지 층위가 동시에 작동합니다. 사람 본연의 판단 성과, AI 자동화가 낸 처리 효율, 그리고 그 AI가 현장에서 제대로 돌아가도록 업무를 분해하고 판단 기준을 입력하며 고장 없이 고도화한 인간의 기여입니다. 직급과 경력에 따라 기대 역할이 다르다는 점도 함께 보아야 신입과 숙련자 모두 납득할 공정성이 생깁니다.',
      '알고리즘 통제와 지식 은폐에 관한 연구 근거',
      '조직행동 연구도 불투명한 평가와 고용 불안이 지식 공유를 가로막는 과정을 분명히 보여 줍니다. 켈로그 등(2020)은 알고리즘과 자동화 도구가 업무 평가와 통제에 쓰일 때, 기준이 불투명하면 구성원이 순응하기보다 우회 행동과 비공식 저항으로 대응하는 패턴을 정리했습니다.',
      '코넬리 등(2019)의 지식 은폐 연구 역시 구성원이 자신의 노하우를 공유했을 때 권력 상실이나 평가 불이익을 예상하면 의도적으로 지식을 숨기는 경향이 강해진다고 밝혔습니다. 탕 등(2023)의 연구 또한 AI와 상호작용하는 업무 환경에서 구성원이 느끼는 정서적 부담과 관계 변화를 세심하게 관리하지 않으면 업무 몰입이 흔들릴 수 있음을 입증했습니다. 결국 AI 성과관리는 기술 감시 장치가 아니라 구성원이 안심하고 노하우를 꺼내 놓게 만드는 신뢰의 제도입니다.',
      '3-KPI 분리 설계로 보는 랩리워크의 해법',
      '그래서 랩리워크는 이런 조직을 만날 때마다 기존 인사 시스템을 통째로 갈아엎기 전에 3-KPI 통합 구조를 먼저 설계하자고 제안합니다. 3-KPI는 구성원 KPI, AI KPI, 상호작용 KPI를 따로 측정하는 틀입니다. 운동 경기에서 직접 골을 넣은 선수만 평가하지 않고 어시스트와 전술 설계 기록을 따로 남기듯, AI의 산출 성과와 그 AI를 설계하고 검증하며 사내에서 다른 동료가 재사용하도록 만든 구성원의 기여를 독립 항목으로 인정합니다.',
      '특히 상호작용 KPI에는 DOMAIN 6단계에 맞춰 문제 정의, 숙련자 판단 기준 객관화, 예외 검증, 유지보수와 업그레이드, 그리고 동료들의 실제 재사용 수준을 반영합니다. 이렇게 하면 개인이 숨겨 쓰던 도구를 사내 공용 자산으로 꺼내 놓을수록 공식 기여로 인정받게 되어 Shadow AI가 자연스럽게 양지로 올라옵니다. 지금 우리 회사의 AI 성과관리에는 에이전트를 만들고 고쳐 주는 사람의 노고가 공식 점수로 기록되고 있습니까?',
      '자주 묻는 질문',
      'AI 성과관리를 도입하려면 기존 ERP나 인사평가 시스템을 전부 새로 개발해야 하나요?',
      '아닙니다. 처음부터 거대한 시스템을 바꾸기보다 기존 부서별 KPI 논리 위에 AI 성과와 상호작용 기여 항목을 얹어 대표 부서 한 곳에서 먼저 시범 검증하는 편이 현실적입니다.',
      'AI 사용 횟수를 그대로 평가 지표로 쓰면 안 되는 이유는 무엇인가요?',
      '단순 접속 빈도나 호출 건수만 재면 보여 주기식 질문만 늘고 실제 업무 개선은 일어나지 않습니다. 사용 횟수보다 절감된 공수, 오류 감소, 그리고 다른 팀원이 실제로 가져다 쓴 재사용 가치를 보는 편이 정확합니다.',
      '마무리하며',
      'AI 전환이 현장에서 멈추는 가장 큰 이유는 기술 부족이 아니라 잘 만든 사람이 손해 보는 평가 구조입니다. 랩리워크는 구성원 KPI, AI KPI, 상호작용 KPI를 함께 설계해 기여 역설을 풀고 사람과 AI가 함께 성장하는 합리적 인력 운영 기준을 만들어 가겠습니다. 이번 분기 평가 논의에서 우리 조직이 가장 먼저 공식 성과로 인정해 주어야 할 숨은 AI 기여는 무엇입니까?'
    ],
    takeaways: [
      'AI로 업무 시간을 줄인 구성원이 역할 축소나 유지보수 과부하를 우려하면 Shadow AI와 지식 은폐가 확산됩니다.',
      '알고리즘 통제와 지식 은폐 연구는 평가 기준의 투명성과 심리적 안전감이 전제돼야 자발적 노하우 공유가 일어남을 보여 줍니다.',
      '구성원 KPI, AI KPI, 상호작용 KPI를 분리하는 3-KPI 설계로 제작·검증·재사용 기여를 인정해야 지속 가능한 AI 성과관리가 작동합니다.'
    ],
    sources: [
      'Kellogg, K. C., Valentine, M. A., & Christin, A. (2020). Algorithms at Work: The New Contested Terrain of Control. Academy of Management Annals. https://doi.org/10.5465/annals.2018.0174',
      'Connelly, C. E., Černe, M., Dysvik, A., & Škerlavaj, M. (2019). Understanding knowledge hiding in organizations. Journal of Organizational Behavior. https://doi.org/10.1002/job.2407',
      'Tang, P. M., Koopman, J., Mai, K. M., De Cremer, D., Zhang, J. H., Reynders, P., Ng, C. T. S., & Chen, I.-H. (2023). No person is an island: Unpacking the work and after-work consequences of interacting with artificial intelligence. Journal of Applied Psychology. https://doi.org/10.1037/apl0001103'
    ]
  },
  {
    slug: 'tacit-knowledge-codification-beyond-human-bound-ax',
    title: '말하듯 적은 현업 업무를 재사용 워크플로우로 바꾸는 암묵지 구조화 전략',
    description: '2026 AX in Action 워크숍(손진호 알고리즘랩스 대표)과 지식 창조·HCI 연구를 바탕으로, 투입 인력에 묶인 용역형 전환의 한계를 넘어 숙련자 암묵지 구조화로 확장 가능한 AI 워크플로우를 만드는 기준을 정리합니다.',
    category: '워크 리디자인',
    date: '2026-12-27',
    readTime: '6분',
    tags: ['암묵지 구조화', '도메인 모델', 'AI 에이전트', '워크 리디자인'],
    paragraphs: [
      '컨설턴트가 직접 인터뷰하고 개발자가 건별로 구현하는 방식의 AI 전환은 투입 인력 수에 묶여 전사 규모로 확장되지 않습니다. 산업 가치사슬을 움직이는 진짜 원리는 문서에 없는 숙련자의 판단 규칙이므로, AI가 역질문으로 꺼내어 정리하는 지식 구조화가 먼저입니다. 지식 창조 이론과 최근 인간-AI 협업 연구들도 현장 경험을 명시적 구조로 옮길 때 조직 전체의 모방과 확산이 가속됨을 보여 줍니다.',
      '2026년 12월 2일 AX in Action 포럼 워크숍에서 알고리즘랩스 손진호 대표는 최근 AI 전환 시장의 역설을 짚었습니다. 누구나 AI 전환 전문가를 표방하고 전방 배치 엔지니어 채용과 코딩 자동화 흐름이 급증하고 있지만, 실체를 들여다보면 발굴과 구축, 확산이 모두 사람의 수에 묶여 있는 오래된 용역 구조가 그대로 반복되고 있습니다.',
      '암묵지 구조화란 숙련자의 머릿속과 손끝에만 남아 있어 문서에 적히지 않은 현장 판단 기준, 예외 처리 조건, 우선순위 규칙을 AI와 대화하며 재사용 가능한 흐름과 데이터 형태로 꺼내어 기록하는 작업을 말합니다.',
      '인력 투입량에 묶여 멈추는 세 가지 병목',
      '손 대표는 현재 시장에서 나타나는 세 가지 한계를 선명하게 분류했습니다. 첫째 범용 모델 덕분에 누구나 플랫폼과 과제를 만든다며 진입하지만 차별화된 현장 이해가 부족합니다. 둘째 전방 배치 엔지니어라 불리는 인력을 늘려도 실제 거래 방식은 여전히 투입 공수 중심의 고급 시스템 통합 견적에서 벗어나지 못합니다.',
      '셋째 현업이 직접 도구를 짜는 바이브 코딩이 빠르게 퍼지고 있으나, 전사 보안과 규제 거버넌스, 인프라 토큰 비용, 이후 유지보수를 감당할 기술부채 한계가 고스란히 남습니다. 세 흐름의 공통점은 명확합니다. 컨설턴트가 만난 사람 수만큼만 과업이 발굴되고 개발자를 넣은 만큼만 구축되므로, 조직 규모가 커질수록 비용과 시간의 벽에 부딪힙니다.',
      '물리 모델과 사회 모델을 넘어 도메인 모델로',
      '발표가 제시한 해법은 물리 세계의 법칙을 예측하는 모델이나 인센티브와 규범을 다루는 사회 모델에 이어, 산업 가치사슬의 업무를 예측하는 도메인 월드 모델입니다. 이 세계를 실제로 굴리는 힘은 교과서적 이론이 아니라 현장에서 직접 해 보지 않으면 알 수 없는 숙련자의 판단 규칙입니다.',
      '현장에서 자주 보는 장면입니다. 어떤 업무를 어떤 도구로 바꿀지 백지 앞에서 토론하면 몇 달이 걸립니다. 반면 현업 실무자가 매일 가장 많이 수행하는 일을 말하듯 그대로 적고 AI가 빈틈을 파고드는 역질문을 던져 주면, 45분 안팎의 짧은 대화만으로도 하나의 업무 흐름 초안을 뽑아낼 수 있습니다.',
      '랩리워크 역시 글로벌 제조, 바이오, 반도체, 물류 현장의 공통 교훈을 같은 시각으로 해석합니다. 외부 전문가가 일일이 건별 맞춤 개발을 떠안기보다, 재사용할 수 있는 암묵지 구조화 체계를 조직 안에 남겨 공수 의존도를 낮추어야 진짜 전환이 확장됩니다.',
      '암묵지의 이전과 구조화를 증명한 학술 연구',
      '학술 연구도 현장 지식의 끈적함과 구조화 도구의 효과를 뒷받침합니다. 노나카(1994)는 조직 지식 창조 이론에서 개인의 암묵지가 외부화를 통해 명시적 개념과 절차로 바뀔 때 비로소 조직 전체가 공유하고 결합할 수 있는 자산이 된다고 설명했습니다.',
      '술란스키(1996)가 기업 내부의 모범 사례 이전이 왜 번번이 막히는지를 실증 분석한 연구에서도, 지식 자체가 말로 풀어내기 어려운 인과적 모호성을 띠고 있을수록 사내 확산이 극도로 더뎌지는 내부 끈적임 현상이 핵심 장벽으로 확인되었습니다. 최근 인간-컴퓨터 상호작용 분야의 김 등(2025)은 정보 그래프와 거대언어모델을 결합해 현업 담당자와 AI 전문가가 함께 적용 계획을 세울 때 의사소통 간극이 줄고 과업 정의가 정교해진다는 실험 결과를 발표했습니다.',
      '공수 견적이 아니라 재사용 자산을 남기는 랩리워크',
      '그래서 랩리워크는 전사 AI 전환을 설계할 때 DOMAIN 6단계의 앞단인 Discover와 Objectify 단계에 집중합니다. 현업 담당자가 긴 기획서를 새로 쓰는 대신 평소 반복하는 작업과 예외 판단 순간을 말하듯 기록하게 하고, 구조화된 질문표를 거쳐 판단 규칙과 데이터 흐름을 한눈에 보이는 도면으로 정리합니다.',
      '이렇게 축적된 판단 기준 결과물은 일회성 보고서로 끝나지 않고 다음 팀의 에이전트 설계와 신규 직원 교육의 출발 자산으로 다시 쓰입니다. 지금 우리 회사의 AI 전환은 외부 개발 인력의 수를 늘리는 공수 싸움에 머물러 있습니까, 아니면 숙련자의 판단 기준을 재사용 가능한 자산으로 쌓는 암묵지 구조화로 옮겨 가고 있습니까?',
      '자주 묻는 질문',
      '현업이 직접 코딩 도구로 업무를 자동화하는 시도는 하지 말아야 하나요?',
      '작은 개인 실험으로는 유익합니다. 다만 여러 팀이 함께 쓰는 업무라면 보안, 권한, 유지보수 책임과 함께 판단 규칙을 먼저 문서로 정리해 기술부채로 남지 않게 관리해야 합니다.',
      '숙련자가 자기 노하우를 꺼내 놓는 일을 번거로워하거나 꺼릴 때는 어떻게 하나요?',
      '백지 문서를 채우라고 지시하지 말고 AI가 먼저 구체적 상황을 물어보는 짧은 인터뷰 형식을 써야 합니다. 아울러 공유된 노하우가 본인 평가와 재사용 기여로 정당하게 인정받는 기준을 먼저 약속해야 합니다.',
      '마무리하며',
      '투입하는 사람의 수에 비례해 비용이 불어나는 AI 전환은 오래가지 못합니다. 랩리워크는 건별 용역이 아니라 현장의 경험을 재사용 가능한 지식으로 바꾸는 암묵지 구조화로 조직 스스로 확장하는 전환 체계를 함께 만들어 가겠습니다. 이번 주 팀 회의에서 숙련자 머릿속에만 들어 있는 핵심 판단 규칙 한 가지를 AI에게 말하듯 들려주고 질문으로 꺼내 보시면 어떻겠습니까?'
    ],
    takeaways: [
      '발굴, 구축, 확산이 투입 인력 수에 묶인 용역형 AI 전환은 거버넌스와 기술부채 벽에 막혀 확장되지 않습니다.',
      'AI가 역질문으로 현장 경험을 끌어내어 재사용 가능한 워크플로우로 옮기는 암묵지 구조화가 확장의 열쇠입니다.',
      'DOMAIN Discover와 Objectify로 쌓은 판단 기준 자산은 에이전트 개발과 조직 학습의 공통 토대가 됩니다.'
    ],
    sources: [
      'Kim, D. H., Jeong, D., Yadgarova, S., Shin, H., & Kim, J. (2025). PlanTogether: Facilitating AI Application Planning Using Information Graphs and Large Language Models. CHI Conference on Human Factors in Computing Systems. https://doi.org/10.1145/3706598.3714044',
      'Nonaka, I. (1994). A Dynamic Theory of Organizational Knowledge Creation. Organization Science. https://doi.org/10.1287/orsc.5.1.14',
      'Szulanski, G. (1996). Exploring internal stickiness: Impediments to the transfer of best practice within the firm. Strategic Management Journal. https://doi.org/10.1002/smj.4250171105'
    ]
  },
  {
    slug: 'agentic-ai-probabilistic-meets-deterministic-enterprise-roi',
    title: '기업의 94%가 ROI를 못 보는 진짜 이유: 에이전틱 AI를 수익으로 바꾸는 3단계 플레이북',
    description: '2026 AX in Action 워크숍(김근명 세일즈포스 아키텍트)과 인간 중심 AI 연구를 바탕으로, 확률론적 에이전틱 AI와 결정론적 핵심 시스템을 결합해 실질 ROI를 만드는 3단계 설계 원칙을 정리합니다.',
    category: '워크 리디자인',
    date: '2026-12-25',
    readTime: '6분',
    tags: ['에이전틱 AI', '결정론적 시스템', 'ROI', '워크 리디자인'],
    paragraphs: [
      '최신 거대언어모델을 사내에 붙여도 기업 규칙과 데이터 권한을 담은 핵심 시스템과 맞물리지 않으면 비즈니스 수익으로 이어지지 않습니다. 가능성을 제안하는 확률론적 에이전틱 AI와 허용 여부를 판정하는 결정론적 업무 시스템이 한 플랫폼에서 함께 작동해야 안전한 확장이 가능합니다. 인간 중심 AI와 설명 가능성 연구들도 높은 자동화와 명확한 인간 통제를 동시에 설계할 때 신뢰할 수 있는 성과가 만들어짐을 입증합니다.',
      '2026년 12월 2일 AX in Action 포럼 워크숍에서 세일즈포스 김근명 엔터프라이즈 아키텍트는 뼈아픈 수치 하나로 발표를 열었습니다. 글로벌 컨설팅 기관의 조사에서 기업의 94%가 아직 AI 도입으로 뚜렷한 투자 대비 수익을 거두지 못하고 있다는 현실입니다.',
      '에이전틱 AI란 단순히 질문에 문장으로 답하는 챗봇을 넘어, 정해진 목표를 수행하기 위해 사내 데이터와 업무 규칙에 접근하고 판단과 실행 단계를 스스로 연결해 나가는 자율형 인공지능 체계를 말합니다.',
      '확률론적 제안과 결정론적 판정의 결합',
      '발표에서 짚은 본질은 선명했습니다. 아무리 성능이 뛰어난 모델이라도 기업을 홀로 운영할 수는 없습니다. 언어모델은 고객에게 할인을 제안할지 말지 그럴듯한 가능성을 계산하는 확률론적 도구입니다. 반면 그 할인이 실제 회사 정책과 예산 한도 안에서 허용되는지를 엄격히 가르는 일은 데이터, 규칙, 권한, 보안을 지켜 내는 결정론적 시스템의 몫입니다.',
      '현장에서 자주 보는 실패도 이 둘을 떼어 놓은 데서 시작됩니다. 챗봇 화면만 멋지게 띄워 놓고 정작 사내 재고나 승인 규정, 고객 이력과 연결하지 않으면 직원은 답을 확인하느라 두 번 일하게 됩니다. 랩리워크가 에이전트 설계 프로젝트를 맡을 때도 어떤 최신 모델을 쓸지보다 허용 가능한 권한과 예외 처리 규칙을 어디까지 결정론적으로 못 박을지부터 먼저 살핍니다.',
      '실제 수익을 만든 3단계 실행 플레이북',
      '김 아키텍트는 자율형 에이전트의 성과를 높이는 실행 흐름을 세 단계로 정리했습니다. 첫째는 작고 명확한 현업 과업에 빠르게 집중해 검증하는 단계이고, 둘째는 검증된 구조를 인접 부서와 업무로 넓히는 단계이며, 셋째는 결과를 지속적으로 측정해 규칙과 데이터를 다듬는 운영 순환 단계입니다.',
      '포럼에서 공유된 해외 고객 사례들도 이 원칙을 뒷받침합니다. 한 금융기관은 내부 처리 흐름에 에이전트를 결합해 업무 기간을 4일 단축했고, 항공사와 스마트홈 기업은 고객 문의의 자체 해결률과 투자 대비 수익을 높이면서도 90% 안팎의 고객 만족도를 함께 지켰습니다. 한 번 구축하고 끝나는 이벤트가 아니라 측정하고 보완하는 운영 주기가 돌아갈 때 비로소 ROI가 유지됩니다.',
      '신뢰 가능한 자동화와 통제 구조를 뒷받침하는 연구',
      '학술 연구도 자율성과 통제의 동시 설계가 필수임을 강조합니다. 슈나이더만(2020)은 인간 중심 인공지능 프레임워크에서 높은 수준의 자동화가 인간의 통제력을 없애는 방향이 아니라, 오히려 높은 신뢰성과 안전성, 감사 가능성을 갖춘 인간 통제와 결합할 때 가장 큰 실용 가치를 낸다고 제시했습니다.',
      '바레도 아리에타 등(2019)의 설명 가능한 인공지능 연구 역시 모델이 내놓은 제안의 근거를 현업 담당자와 규제 환경이 이해할 수 있어야 책임 있는 도입이 가능하다고 정리했습니다. 워너와 베거(2018)가 디지털 전환을 분석한 연구에서도 일회성 기술 도입이 아니라 감지, 포착, 전환을 반복하는 조직의 동적 역량이 장기 성과를 가르는 핵심 요인으로 확인되었습니다.',
      '비즈니스 마인드셋으로 짜는 랩리워크의 에이전트 설계',
      '결국 승부는 기술 도입 속도가 아니라 고객과 사업 지표를 먼저 보는 관점에서 갈립니다. 그래서 랩리워크는 DOMAIN 6단계 중 책임 경계를 정하는 Accountable 단계와 협업 흐름을 묶는 Integrate 단계를 D3 의사결정 역량과 결합해 적용합니다.',
      '먼저 현업 실무자가 한 장의 문서로 반복 과업의 입력 데이터, 판단 규칙, 예외 중단 조건을 명문화합니다. 그 위에서만 에이전틱 AI가 실제 초안 생성과 분류, 후속 알림을 맡고 최종 승인과 예외 책임은 사람이 쥐도록 설계합니다. 지금 우리 회사가 검토 중인 에이전틱 AI 시범 과업은 멋져 보이는 화면에 머물러 있습니까, 아니면 규칙과 권한, 측정 지표가 맞물린 운영 구조 위에 올라가 있습니까?',
      '자주 묻는 질문',
      '작은 기업도 거대한 통합 플랫폼이 있어야 자율형 에이전트를 쓸 수 있나요?',
      '그렇지 않습니다. 핵심은 플랫폼의 가격이 아니라 현재 쓰는 문서와 업무 도구의 승인 규칙, 예외 기준을 명확히 적어 두고 작은 반복 과업 하나에서 시작해 측정과 개선 주기를 돌리는 일입니다.',
      '자율형 에이전트를 도입할 때 가장 먼저 경계해야 할 실수는 무엇인가요?',
      '규칙과 권한 한도를 정하지 않은 채 확률론적 모델에 최종 실행 버튼을 바로 넘기는 일입니다. 할인 승인이나 대외 발송처럼 되돌리기 어려운 동작에는 반드시 결정론적 확인 조건과 사람의 승인 절차를 걸어 두어야 합니다.',
      '마무리하며',
      '화려한 데모 화면은 회의실의 박수를 이끌지만 기업의 수익표를 바꾸지는 못합니다. 랩리워크는 확률론적 AI의 유연함과 결정론적 업무 규칙의 단단함을 결합해 현장에서 실제로 돌아가는 에이전틱 AI 전환을 함께 만들어 가겠습니다. 이번 주 팀 회의에서 에이전트에게 맡기기 전에 결정론적 규칙 한 줄로 먼저 잠가 둘 승인 조건은 무엇입니까?'
    ],
    takeaways: [
      'AI 모델 단독으로는 기업을 운영할 수 없으며, 가능성을 제안하는 확률론적 AI와 규칙·권한을 지키는 결정론적 시스템이 함께 작동해야 합니다.',
      '빠르게 집중해 검증하고 확장하며 측정·개선하는 3단계 운영 주기를 돌려야 실질적인 비즈니스 ROI가 유지됩니다.',
      'Accountable 책임 경계와 D3 기준 문서를 먼저 세워 높은 자동화와 안전한 인간 통제를 동시에 확보해야 합니다.'
    ],
    sources: [
      'Shneiderman, B. (2020). Human-Centered Artificial Intelligence: Reliable, Safe & Trustworthy. International Journal of Human-Computer Interaction. https://doi.org/10.1080/10447318.2020.1741118',
      'Barredo Arrieta, A., Díaz-Rodríguez, N., Del Ser, J., Bennetot, A., Tabik, S., Barbado, A., Garcia, S., Gil-Lopez, S., Molina, D., Benjamins, R., Chatila, R., & Herrera, F. (2019). Explainable Artificial Intelligence (XAI): Concepts, taxonomies, opportunities and challenges toward responsible AI. Information Fusion. https://doi.org/10.1016/j.inffus.2019.12.012',
      'Warner, K. S. R., & Wäger, M. (2018). Building dynamic capabilities for digital transformation: An ongoing process of strategic renewal. Long Range Planning. https://doi.org/10.1016/j.lrp.2018.12.001'
    ]
  },
  {
    slug: 'from-individual-ai-productivity-to-firm-ax-performance',
    title: '직원은 AI로 빨라졌는데 회사는 왜 그대로일까: 개인 생산성을 기업 성과로 잇는 기업 AX 설계',
    description: '2026 AX in Action 기조강연(강효석 서울대 교수)과 실증 연구를 바탕으로, AI 역량의 울퉁불퉁한 경계와 번아웃 역설을 넘어 개인 생산성을 조직 수익성으로 연결하는 기업 AX 설계 기준을 정리합니다.',
    category: '워크 리디자인',
    date: '2026-12-23',
    readTime: '6분',
    tags: ['기업 AX', '워크 리디자인', '생산성 J커브', '업무 재설계'],
    paragraphs: [
      '직원 개개인이 생성형 AI로 문서를 빠르게 작성해도 업무 연결 방식과 의사결정 구조가 그대로면 기업 전체의 수익성과 고객 가치는 개선되지 않습니다. AI 역량은 울퉁불퉁한 경계를 가지며, 경계 밖 업무에 무분별하게 쓰면 오류율이 높아지고 오히려 업무 강도와 인지적 피로를 키우는 역설이 발생합니다. 생산성 J커브와 현장 실험 연구들도 도구 자체보다 무형의 조직 재설계와 권한 배분, 역량 축적 투자가 전환의 성패를 가름함을 보여 줍니다.',
      '2026년 12월 2일 서울에서 열린 AX in Action 포럼 기조강연에서 서울대학교 경영대학 강효석 교수는 많은 경영진이 놓치고 있는 핵심 질문으로 문을 열었습니다. 직원들의 개인 생산성은 분명 높아졌는데, 왜 회사의 의사결정 속도와 수익성은 제자리걸음일까요?',
      '기업 AX란 직원에게 AI 도구를 나누어 주는 수준에 머물지 않고, 개인이 아낀 시간과 확장된 역량을 업무 흐름 재설계, 권한과 책임 재배분, 고유 데이터 결합을 통해 실제 사업 성과로 연결하는 전환 과정을 말합니다.',
      '울퉁불퉁한 경계와 더 바빠지는 조직의 역설',
      '강 교수가 소개한 현장 실험들은 AI의 능력이 균일하지 않음을 또렷하게 드러냅니다. AI가 잘 다루는 경계 안의 분석 과업에서는 평균 완수량이 12.2% 늘고 작업 속도는 25.1% 빨라졌으며, 특히 저숙련 구성원의 성적이 43% 뛰어오르며 고숙련자(+17%)보다 큰 상향 평준화 효과를 보였습니다. 반면 난이도가 비슷해 보여도 AI 경계 밖에 있는 복합 경영 판단 과업에서는 오히려 적절한 해답을 내놓을 확률이 19%포인트 떨어졌습니다.',
      '더 눈에 띄는 지점은 생산성의 이면입니다. 현장에서 자주 보는 장면입니다. AI 덕분에 초안 작성 속도가 빨라지자 조직은 절감된 시간에 핵심 기획으로 옮기는 대신 그만큼 더 많은 보고서와 요청을 얹어 놓습니다. 결국 일은 줄지 않고 업무 강도만 올라가며 구성원의 인지적 피로와 번아웃, 이직 위험이 커집니다.',
      '아울러 신입이나 주니어 구성원이 이해 과정을 건너뛴 채 AI 결과물에 의존하는 인지적 항복에 빠지면, 정작 AI 결과물을 검증하고 감독할 기초 실력 자체가 자라지 못합니다. 랩리워크가 현장을 살필 때도 개인별 툴 사용 시간보다 절감된 공수가 어디로 흘러가며 피로도와 학습 기회를 어떻게 바꾸고 있는지부터 먼저 봅니다.',
      '무형 자산과 조직 재설계가 성과를 만든다는 연구',
      '학술 연구도 개인 생산성 도약과 기업 성과 실현 사이에 긴 간극이 존재함을 일관되게 설명합니다. 델아쿠아 등(2026)의 대규모 컨설턴트 현장 실험은 기술 경계 안팎을 구분하지 않고 AI를 쓰면 똑똑한 구성원도 잘못된 판단을 그대로 받아들이는 위험에 노출된다고 밝혔습니다.',
      '브린욜프슨과 록, 사이버슨(2020)은 생산성 J커브 이론을 통해 범용 기술이 들어올 때 초기에는 오히려 측정 성과가 정체되거나 낮아질 수 있다고 분석했습니다. 기술을 뒷받침하는 업무 프로세스 혁신과 인재 재배치 같은 무형 자산 투자가 쌓여야 비로소 기업 단위의 수확이 시작되기 때문입니다. 버호프 등(2019)의 디지털 전환 종합 리뷰 역시 단순한 기술 디지털화가 아니라 조직 구조와 비즈니스 모델, 성과 지표를 함께 바꾸어야 지속 가능한 경쟁우위가 생긴다고 정리했습니다.',
      '개인의 속도를 기업의 실적으로 잇는 랩리워크의 기업 AX',
      '그래서 랩리워크는 개인 생산성 교육에 그치지 않고 DOMAIN 6단계 방법론과 3대 KPI 구조를 결합해 기업 AX를 설계합니다. DOMAIN 6단계는 업무 발견, 판단 기준 객관화, 과업 매핑, 책임 경계 설정, 협업 통합, 확산까지 이어지는 전사 전환 절차입니다.',
      '첫째 각 팀의 과업을 AI 경계 안의 위임 영역과 경계 밖의 인간 검증 영역으로 나누어 오판을 막습니다. 둘째 구성원 KPI, AI KPI, 상호작용 KPI를 분리 측정해 일을 많이 찍어 내는 양적 과부하가 아니라 의사결정 속도와 고객 가치 개선을 성과로 인정합니다. 셋째 아낀 시간을 더 많은 잡무가 아니라 숙련자 검증 역량과 신규 고객 가치 창출에 재투자하도록 경영진의 우선순위를 함께 맞춥니다. 지금 우리 회사의 기업 AX는 직원들의 처리량만 늘리고 있습니까, 아니면 의사결정과 수익성을 바꾸고 있습니까?',
      '자주 묻는 질문',
      '개인 단위 AI 활용을 막고 전사 설계가 끝날 때까지 기다려야 하나요?',
      '아닙니다. 개인 실험은 열어 두되, 오류 위험이 큰 복합 판단 영역만 명확히 선을 긋고 부서 단위의 보고 절차와 업무 연결 방식을 병행해 다듬어 가야 합니다.',
      'AI로 업무 속도가 빨라졌을 때 번아웃을 막는 가장 현실적인 방법은 무엇인가요?',
      '절감된 시간을 곧바로 추가 업무량으로 채우지 말고, 없앨 보고서와 회의를 먼저 줄인 뒤 남는 시간을 고객 분석이나 핵심 의사결정 검증 시간으로 공식 배정해야 합니다.',
      '마무리하며',
      '개인의 손끝이 빨라지는 현상은 출발점일 뿐 전환의 도착지가 아닙니다. 랩리워크는 울퉁불퉁한 AI 역량 경계를 존중하고 업무 흐름과 책임 구조, 재투자 기준을 함께 설계해 개인의 효율을 조직의 성과로 이어 가겠습니다. 이번 주 팀 회의에서 AI 도입 뒤 오히려 양만 늘어나 피로도를 키운 보고서 한 가지를 골라 걷어 내 보시면 어떻겠습니까?'
    ],
    takeaways: [
      'AI 역량은 울퉁불퉁한 경계를 가지므로 경계 안 과업은 위임하고 경계 밖 복합 판단은 사람이 검증해야 합니다.',
      '절감된 시간에 더 많은 요청을 얹으면 기업 성과는 정체되고 업무 강도와 인지적 피로, 학습 저해만 커집니다.',
      '생산성 J커브를 넘으려면 무형의 업무 재설계, 3대 KPI, 자원 재투자 기준을 갖춘 기업 AX가 필요합니다.'
    ],
    sources: [
      "Dell'Acqua, F., McFowland, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., & Rajendran, S. (2026). Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality. Organization Science. https://doi.org/10.1287/orsc.2025.21838",
      'Brynjolfsson, E., Rock, D., & Syverson, C. (2020). The Productivity J-Curve: How Intangibles Complement General Purpose Technologies. American Economic Journal: Macroeconomics. https://doi.org/10.1257/mac.20180386',
      'Verhoef, P. C., Broekhuizen, T., Bart, Y., Bhattacharya, A., Dong, J. Q., Fabian, N., & Haenlein, M. (2019). Digital transformation: A multidisciplinary reflection and research agenda. Journal of Business Research. https://doi.org/10.1016/j.jbusres.2019.09.022'
    ]
  },
  {
    slug: 'conflict-intelligent-leadership-cloud-problems-ax',
    title: '시계 문제처럼 풀려다 조직이 멈추는 이유: AI 전환기 갈등을 성과로 바꾸는 갈등지능형 리더십',
    description: '2026 동아비즈니스포럼 피터 콜먼 컬럼비아대 교수 강연과 메타분석 연구를 바탕으로, AI 전환기 반복 갈등을 단순 조율이 아닌 구조와 면역력의 관점으로 푸는 갈등지능형 리더십 전략을 정리합니다.',
    category: '성과·리더십',
    date: '2026-12-20',
    readTime: '6분',
    tags: ['갈등지능형 리더십', '성과·리더십', 'AX 리더십', '변화관리'],
    paragraphs: [
      'AI 전환기에 조직 내부의 마찰과 불신이 커지는 이유는 갈등 자체보다 리더가 복합 위기를 단순한 부품 수리처럼 다루기 때문입니다. 갈등을 없애려 억누르거나 피하기보다 안정성, 개방성, 대응 폭을 갖춘 갈등지능형 리더십으로 전환의 에너지로 바꾸어야 합니다. 메타분석과 역설 경영 연구들도 과업 갈등을 건강한 학습으로 돌리고 긴장을 동시에 다루는 조직이 더 높은 혁신 성과를 냄을 입증합니다.',
      '2026년 12월 2일 동아비즈니스포럼에서 컬럼비아대학교 피터 콜먼 교수는 직장인의 20%만 일에 깊이 몰입하고 나머지 80%는 지쳐 있거나 이탈 감정을 느낀다는 조사를 전했습니다. 급변하는 AI 환경과 복합 위기 속에서 리더들이 겪는 가장 큰 난관은 기술이 아니라 끝없이 되풀이되는 조직 내 갈등입니다.',
      '갈등지능형 리더십이란 마찰을 없애야 할 적이나 고장 난 부품으로 보지 않고, 그 안에 담긴 정보와 변화 에너지를 읽어 조직의 적응과 혁신으로 연결하는 역량을 말합니다.',
      '시계 문제와 구름 문제를 구분하지 못한 조직의 함정',
      '콜먼 교수는 과학철학자 칼 포퍼의 비유를 빌려 조직의 갈등을 시계와 구름 두 유형으로 나누었습니다. 자동차나 시계처럼 부서진 부품 하나만 갈아 끼우면 고쳐지는 단순 갈등이 시계 문제입니다. 반면 기술 전환과 세대 충돌, 이해관계가 뒤얽혀 계속 모양이 바뀌는 복합 갈등은 구름 문제에 가깝습니다.',
      '현장에서 자주 보는 함정은 구름 문제를 자꾸 시계 문제처럼 다룬다는 점입니다. 임원은 지시로 빨리 고쳐 치우거나 반대로 불편해서 회피하는 고치기 아니면 도망치기 함정에 빠집니다. 보잉의 켈리 오트버그 최고경영자가 취임 직후 투자자 설명회 대신 시애틀 공장으로 내려가 현장 직원의 불만부터 들은 장면은, 엉킨 품질과 신뢰를 하루아침의 규정 수정으로 풀 수 없음을 직시한 선택입니다.',
      '임상의와 공중보건 의사의 시선으로 배우는 세 가지 역량',
      '콜먼 교수는 눈앞의 충돌을 조율하는 응급실 임상의의 역할에서 시작해 세 가지 핵심 역량을 제시했습니다. 800명의 구성원과 약 1,700명의 리더를 연구한 결과 공통으로 작동한 힘은 안정성, 개방성, 대응 폭 세 가지였습니다. 안정성은 리더가 위기 앞에서 감정을 터뜨리지 않고 중심을 잡는 태도입니다. 포드 시절 앨런 멀랠리가 임원들이 서로를 공격하며 오류를 숨기던 문화를 깨고 불량과 위기를 테이블 위에 올리게 만든 힘은 지적 겸손에 기반한 개방성이었습니다.',
      '대응 폭은 상황에 따라 강하게 밀고 나가거나 물러나고 협력하는 전략을 유연하게 고르는 눈치와 감각을 뜻합니다. 하지만 같은 갈등이 세 번 이상 재발하거나 조직 전체로 번진다면 이제는 개인 면담을 멈춰야 합니다. 콜먼 교수가 든 존 스노의 런던 콜레라 지도처럼, 사람 한 명을 탓하지 않고 패턴과 구조를 찾아내는 공중보건 관점으로 옮겨 갈 때 비로소 갈등지능형 리더십이 완성됩니다. 랩리워크가 전환기 조직을 진단할 때도 잦은 갈등이 개인 다툼인지 구조 신호인지 피벗 테스트부터 먼저 확인합니다.',
      '갈등과 긴장의 생산성을 증명한 연구들',
      '조직심리와 경영학 메타분석도 마찰의 종류와 관리 방식에 따라 성과가 완전히 갈림을 보여 줍니다. 드 드뢰와 와인가르트(2003)의 메타분석은 인격적 감정 싸움인 관계 갈등뿐 아니라 과업 갈등도 방치하면 팀 성과와 만족도를 깎을 수 있음을 경고했습니다. 이어 드 위트와 그리어, 젠(2012)이 116편의 실증 연구를 통합 분석한 결과에서는, 관계 갈등과 분리되고 신뢰가 뒷받침된 팀에서 과업 갈등은 오히려 의사결정 품질과 혁신을 끌어올리는 긍정적 자원이 되었습니다.',
      '샤드 등(2016)의 역설 경영 연구 리뷰 역시 효율성과 안전, 단기 성과와 장기 전환처럼 모순되어 보이는 요구를 하나만 택하지 않고 동시에 품고 조정하는 리더가 지속 가능한 성과를 만든다고 정리했습니다. 즉 갈등의 제거가 아니라 갈등지능형 리더십에 기반한 구조 설계가 성패를 가릅니다.',
      '현장의 긍정적 일탈을 제도로 옮기는 랩리워크의 설계',
      '콜먼 교수는 자신이 몸담았던 대학 캠퍼스의 큰 위기 속에서 외부 자문사에만 의존하지 않고 내부 구성원에게 이미 작동하고 있는 작은 해법을 물었습니다. 그 결과 한눈에 보이지 않던 338개의 긍정적 일탈 사례를 찾아내어 제도화했습니다. 랩리워크는 이 원리를 AI 전환 현장에 적용해 DOMAIN 6단계 중 업무와 고충을 함께 꺼내는 Discover 단계와 기준을 명문화하는 Objectify 단계를 묶어 운영합니다.',
      '부서마다 숨어 있던 작은 AI 활용 해법과 마찰 지점을 전사 지도 위에 함께 올려놓고, 반복되는 병목을 사람 탓이 아닌 역할 구조 개선으로 풀어냅니다. 지금 우리 조직이 겪고 있는 AI 도입 마찰은 세 번 넘게 반복되며 퍼지고 있는 구름 신호입니까, 아니면 단발성 오해입니까?',
      '자주 묻는 질문',
      '갈등이 커질수록 결정 속도가 떨어지는데 리더가 단호히 정리하는 편이 낫지 않나요?',
      '부품 하나만 바꾸면 끝나는 시계 상황에서는 빠른 결정이 유효합니다. 그러나 신뢰와 역할이 얽힌 복합 사안에서 의견만 눌러 닫으면 숨은 저항과 태업이 자라 오히려 전체 속도가 느려집니다.',
      '우리 조직의 반복 갈등이 구조 차원의 신호인지 어떻게 구분하나요?',
      '콜먼 교수의 피벗 테스트를 대입해 보시면 됩니다. 같은 마찰이 한 팀을 넘어 다른 부서로 번지고 있거나, 회의를 거쳐 해결했다고 믿은 사안이 세 번 이상 재발한다면 개인 설득이 아니라 역할과 평가 기준을 고쳐야 합니다.',
      '마무리하며',
      'AI 전환기의 불협화음은 조직이 무너지는 소리가 아니라 일하는 방식이 바뀌며 생기는 자연스러운 마찰음입니다. 랩리워크는 충돌을 덮고 지나가는 대신 안정성과 개방성, 구조적 대안을 세우는 갈등지능형 리더십으로 현장의 에너지를 성과로 연결해 가겠습니다. 이번 주 임원 회의에서 사람 이름 대신 자꾸 되풀이되는 현장 병목의 패턴 한 가지를 지도처럼 함께 그려 보시면 어떻겠습니까?'
    ],
    takeaways: [
      'AI 전환기 조직 마찰을 단순 부품 수리처럼 다루면 반복 재발하며, 확산성과 반복 횟수를 따져 구조 접근으로 전환해야 합니다.',
      '안정성, 개방성, 대응 폭을 갖춘 갈등지능 역량과 관계·과업 갈등의 분리가 팀 혁신 성과를 높입니다.',
      '현장 구성원이 이미 만들어 낸 긍정적 일탈 사례를 모아 DOMAIN 구조로 제도화하면 조직 면역력이 자랍니다.'
    ],
    sources: [
      'De Dreu, C. K. W., & Weingart, L. R. (2003). Task versus relationship conflict, team performance, and team member satisfaction: A meta-analysis. Journal of Applied Psychology. https://doi.org/10.1037/0021-9010.88.4.741',
      'de Wit, F., Greer, L. L., & Jehn, K. A. (2012). The paradox of intragroup conflict: A meta-analysis. Journal of Applied Psychology. https://doi.org/10.1037/a0024844',
      'Schad, J., Lewis, M. W., Raisch, S., & Smith, W. K. (2016). Paradox Research in Management Science: Looking Back to Move Forward. Academy of Management Annals. https://doi.org/10.5465/19416520.2016.1162422'
    ]
  },
  {
    slug: 'ai-hrd-beyond-answer-giving-ai-tutor-design',
    title: '교육 만족도는 높은데 왜 실력은 안 늘까: 답을 주는 AI를 넘어 사고력을 키우는 AI HRD 설계',
    description: '2026 AX in Action 포럼 강양석 대표 발표와 교육심리 실증 연구를 바탕으로, 정답 대행이 만드는 학습 착각을 넘어 문답과 논증 중심의 사고력을 기르는 AI HRD 설계 원칙을 정리합니다.',
    category: 'AI HRD',
    date: '2026-12-18',
    readTime: '6분',
    tags: ['AI HRD', 'AI 튜터', '메타인지', '기업교육'],
    paragraphs: [
      '생성형 AI가 즉각 매끈한 답을 대신 써 주면서 구성원은 많이 배웠다고 느끼지만 정작 스스로 판단하는 기초 근력은 약해지는 역설이 커집니다. 직무 교육과 평가의 만족도 설문을 넘어 학습자가 숨은 전제를 짚고 논리를 증명하게 만드는 교육 체계 전환이 필요합니다. 대규모 현장 실험과 지능형 튜터 메타분석 연구들도 정답을 대신 내주는 방식보다 힌트와 문답으로 사고를 자극할 때 진짜 실력이 남음을 입증합니다.',
      '2026년 12월 2일 동아비즈니스리뷰 AX in Action 포럼에서 딥스킬 강양석 대표는 AI 시대에 인간의 생각 능력이 오히려 퇴화할 위험을 경고했습니다. 옥스퍼드가 2024년 올해의 단어로 꼽은 브레인 롯 현상처럼, AI에 기대어 매끈한 결과물을 얻는 횟수가 늘수록 구성원이 스스로 기억하고 추론하는 노력은 급격히 줄어듭니다.',
      'AI HRD란 단순히 사내에 프롬프트 작성법이나 툴 사용법을 전파하는 교육이 아니라, 구성원이 인공지능을 사고의 대리인이 아닌 질문 파트너로 삼아 문제 정의와 비판적 검증 역량을 기르도록 학습과 평가 체계를 다시 짜는 인재 개발 접근을 말합니다.',
      '잘 배웠다는 느낌과 실제 실력이 반대로 움직이는 장면',
      '포럼에서 제시된 교육 현장 실험들은 기업 HR 담당자들이 흔히 믿는 전제를 정면으로 뒤집습니다. 하버드대학교 물리학 입문 수업에서 같은 교재로 강의식 수업과 능동 학습을 번갈아 적용한 결과, 학생들은 편안하게 설명을 들은 강의식 수업에서 더 많이 배웠다고 느꼈지만 정작 실제 시험 점수는 능동 학습 쪽이 훨씬 높았습니다. 인지적 노력이 드는 과정을 덜 배웠다는 신호로 착각하기 때문입니다.',
      '직접 답을 주는 생성형 AI가 들어오면 이 착각은 더 커집니다. 현장에서 자주 보는 장면입니다. 직원들에게 챗봇 기반 학습 도구를 열어 주면 교육 만족도는 치솟지만, 실제 업무 회의에서 AI 없이 판단 근거를 물으면 자기 논리조차 설명하지 못합니다. 랩리워크 역시 기업 교육 현장을 살필 때 만족도 점수보다 학습자가 자기 생각의 허점을 얼마나 직접 수정해 보았는지부터 봅니다.',
      '답을 가리는 튜터와 논증 구조로 바꾼 실증 사례들',
      '강 대표는 범용 LLM이 학습자를 돕는 과정에서 부딪히는 세 가지 한계도 짚었습니다. 첫째 대화가 길어질수록 앞선 오해를 붙든 채 논리 흐름을 놓치고, 둘째 학습자가 틀린 주장을 확신해도 비위를 맞추며 동의해 버리는 아첨 현상이 나타나며, 셋째 정작 따져야 할 핵심 급소 질문을 피합니다.',
      '반대로 해법은 답을 감추고 숨은 전제를 묻는 문답 설계에 있었습니다. 호주 UNSW 시드니 경영대학원 경영전략 수업에서는 교수의 지식을 개념 그래프로 구조화한 뒤, AI가 답을 알려주는 대신 먼저 질문하고 학생이 논리를 전개하게 하여 중간·기말 평가에 반영했습니다. 한국연구재단 전국 데이터 경진대회 예선에서도 정답 여부만 가르는 대신 참가자마다 가설과 근거를 세우는 사고 과정을 대화로 측정했고, 2026년 7월 열린 AI 대화형 비즈니스 논술대회 본선에서도 참가자 113명이 튜터와 8천여 건의 대화를 주고받으며 자기 주장의 허점을 찾아 쟁점을 고쳐 나갔습니다. 이러한 문답형 전환이야말로 현업에 바로 쓰이는 AI HRD의 모습입니다.',
      '정답 대행의 위험과 튜터링 효과를 입증한 연구',
      '학술 연구도 같은 방향을 가리킵니다. 바스타니 등(2025)이 미국립과학원회보에 발표한 고등학생 약 1,000명 대상 무작위 통제 실험에 따르면, 정답을 바로 제공하는 범용 LLM으로 연습한 집단은 연습 당시 점수가 48% 올랐으나 도구가 치워진 본시험에서는 통제군보다 성적이 17% 떨어졌습니다. 반면 답을 주지 않고 단계별 힌트만 제공한 튜터 집단은 시험 점수 하락 없이 학습 효과를 지켰습니다.',
      '판 등(2024)의 실험 연구 역시 생성형 AI에 의존한 학습자들이 스스로 계획을 세우고 점검하는 메타인지 노력을 덜 기울이는 메타인지적 게으름 현상을 확인했습니다. 반대로 쿨릭과 플레처(2016)가 50편의 평가를 통합한 메타분석에서는 단순 정보 전달이 아니라 학습자 수준에 맞춰 단계적 피드백과 질문을 던지는 지능형 튜터링 시스템이 뚜렷한 학습 성과 향상을 이끌어 냈습니다.',
      '만족도 설문을 넘어 실력을 남기는 랩리워크의 교육 설계',
      '그래서 랩리워크는 기업 교육 프로젝트를 맡을 때 툴 기능 시연 중심의 강의식 커리큘럼을 먼저 덜어 냅니다. DOMAIN 6단계 방법론의 Discover와 Objectify 단계를 교육 과정에 결합해, 실무자가 자기 부서의 실제 업무 사례를 들고 와 AI에게 답을 구하는 대신 AI의 반론을 뚫고 판단 근거를 한 장의 논증 문서로 방어해 보게 합니다.',
      '교육이 끝난 뒤에도 얼마나 즐거웠는가를 묻는 만족도 조사 대신, AI 산출물 속 숨은 전제와 오류를 실무자가 몇 개나 짚어 내고 수정했는지 변화 지표로 삼습니다. 지금 우리 회사 AI HRD 프로그램은 직원에게 매끈한 정답 생성 요령을 가르치고 있습니까, 아니면 AI가 만든 초안의 빈틈을 잡아내는 질문 근육을 키우고 있습니까?',
      '자주 묻는 질문',
      '임직원들이 불편해하는 문답식 능동 학습을 사내 교육에 어떻게 안착시킬 수 있나요?',
      '처음부터 낯선 이론 시험을 치르게 하지 말고, 실무자가 당장 다음 주 보고해야 할 자기 팀의 실제 안건을 소재로 삼아야 합니다. 내 업무의 약점을 안전하게 미리 점검받는다는 효능감을 주면 거부감이 줄어듭니다.',
      '사내 AI 교육 효과를 측정할 때 만족도 점수 외에 무엇을 지표로 삼아야 하나요?',
      '교육 전후로 실무자가 AI 응답에서 잘못된 전제나 환각을 걸러낸 비율, 그리고 동료와 리뷰 시 자기 판단의 근거를 논리적으로 설명한 변화 기록을 비교해 보시면 실질적인 역량 변화를 확인할 수 있습니다.',
      '마무리하며',
      'AI가 답을 0.1초 만에 내어 주는 시대일수록 기업의 진짜 경쟁력은 답을 얻는 속도가 아니라 답이 맞는지 묻고 검증하는 구성원의 생각 근력에 있습니다. 랩리워크는 배운 느낌에 머무르지 않고 현업의 의사결정 수준을 높이는 실행 중심 AI HRD 파트너로 함께하겠습니다. 다음 분기 사내 교육 계획서에서 일방적 강의 시간을 줄이고 구성원이 직접 반론에 답해 보는 문답 시간으로 바꿀 한 과목은 무엇입니까?'
    ],
    takeaways: [
      '정답을 바로 주는 AI는 배웠다는 느낌과 연습 점수를 높이지만 도구가 사라지면 실제 실력을 떨어뜨립니다.',
      '교육 만족도 설문 대신 학습자가 숨은 전제를 짚고 논거를 방어하는 능동적 문답 설계가 AI HRD의 핵심입니다.',
      '사내 실무 안건과 DOMAIN 논증 구조를 결합해 AI 환각을 가려내는 질문 근육을 키워야 성과가 남습니다.'
    ],
    sources: [
      'Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. Proceedings of the National Academy of Sciences. https://doi.org/10.1073/pnas.2422633122',
      'Fan, Y., Tang, L., Le, H., Shen, K., Tan, S., Zhao, Y., Shen, Y., Li, X., & Gašević, D. (2024). Beware of metacognitive laziness: Effects of generative artificial intelligence on learning motivation, processes, and performance. British Journal of Educational Technology. https://doi.org/10.1111/bjet.13544',
      'Kulik, J. A., & Fletcher, J. D. (2016). Effectiveness of Intelligent Tutoring Systems: A Meta-Analytic Review. Review of Educational Research. https://doi.org/10.3102/0034654315581420'
    ]
  },
  {
    slug: 'ai-job-redesign-four-quadrant-error-cost-matrix',
    title: 'AI가 사람보다 조금 못해도 써야 하는 업무와 절대 넘기면 안 되는 업무: 오류 비용으로 짜는 AI 직무재설계',
    description: '2026 동아비즈니스포럼 앤디 우 하버드대 교수 기조강연과 실증 연구를 바탕으로, 오류 비용과 데이터 유무에 따른 4분면 과업 배치 및 AI 직무재설계 기준을 정리합니다.',
    category: '워크 리디자인',
    date: '2026-12-16',
    readTime: '6분',
    tags: ['AI 직무재설계', '워크 리디자인', '과업 4분류', '데이터 중앙화'],
    paragraphs: [
      '생성형 AI를 도입하고도 이익이 늘지 않는 조직은 도구 성능이 아니라 누가 어떤 과업을 맡을지 기준이 빠져 있기 때문입니다. 산출물 품질이 사람보다 다소 낮아지더라도 비용과 시간을 크게 아낄 수 있는 업무와, 오류 비용이 커서 사람이 반드시 지켜야 할 업무를 가르는 과업 단위 재설계가 필요합니다. 실증 연구들도 직무 전체가 아니라 과업 단위 분해와 환각 위험 통제, 데이터 축적 구조를 함께 설계할 때 비로소 생산성이 개선됨을 보여 줍니다.',
      '2026년 12월 2일 동아비즈니스포럼 기조강연에서 하버드경영대학원 앤디 우 교수는 생성형 AI의 본질을 출력 품질이 아니라 소프트웨어 입력 방식의 변화로 짚었습니다. 이제 어도비 포토샵이나 미국 의료기관의 복잡한 전자의무기록 시스템인 에픽시스템즈처럼 전문가 20만 명이 전담하던 도구도 말과 채팅으로 바로 다룰 수 있는 자연어 인터페이스 시대가 열렸습니다.',
      'AI 직무재설계란 직원 한 사람의 직함을 뭉뚱그려 보지 않고 업무를 개별 과업으로 쪼갠 뒤, 데이터 보유 여부와 오류 비용을 기준으로 AI와 사람의 역할 경계를 다시 짜는 과정을 말합니다.',
      '품질이 조금 낮아져도 AI가 가치를 만드는 조건',
      '우 교수는 많은 임원이 AI 보고서를 받아 들고 사람보다 품질이 떨어진다며 도입을 미루는 장면을 지적했습니다. 하지만 전략에서 가치 창출이란 품질과 비용 사이의 격차를 넓히는 일입니다. 라이언에어는 기내식도 탑승교도 없애 서비스 품질이 브리티시에어웨이즈보다 낮았지만, 비용 구조를 훨씬 크게 낮춘 덕분에 20년 넘게 높은 수익성을 지켰습니다.',
      '마찬가지로 AI가 만든 초안의 품질이 사람보다 조금 못하더라도 시간과 비용을 대폭 줄여 준다면 조직 전체의 가치는 커집니다. 반대로 법률 서면에 가짜 판례를 적거나 치명적 계약 실수를 내는 것처럼 비용 절감보다 품질 훼손이 훨씬 큰 영역도 분명히 존재합니다. 이 기준을 일률적으로 밀어붙이면 현장에서 사고가 터집니다.',
      '오류 비용과 데이터로 나누는 4분면 과업 배치',
      '우 교수는 조직의 지식 노동을 명시적 데이터 유무와 오류 비용의 높낮이로 네 칸에 나누어 배치하라고 제안했습니다. 첫째 사내 규정이나 공개 데이터가 풍부하고 오류 비용이 낮은 일은 AI 에이전트가 전담하는 후회 없는 영역입니다. 둘째 데이터는 쌓여 있지만 오류가 치명적인 고액 계약 검토 같은 일은 AI가 초안을 쓰고 전문 스페셜리스트가 품질을 검증하는 영역입니다.',
      '셋째 명시적 데이터보다 맥락 판단이 필요한 창의 업무이지만 오류 비용이 낮은 영역은 AI가 여러 선택지를 만들고 폭넓은 시야를 가진 제너럴리스트가 최종 안을 고르는 영역입니다. 우 교수는 오스카 작품상을 시나리오 작가가 아니라 작품을 고르는 프로듀서가 받는 사례를 들며 선택하는 역량의 가치를 짚었습니다. 넷째 암묵적 판단이 필수이고 오류 비용이 막대한 영역은 사람이 끝까지 지키는 사람 우선 영역입니다.',
      '현장에서 자주 보는 함정도 있습니다. 미국 설문에서 응답자의 70%는 AI가 남의 일을 대체할 것이라 내다보면서도, 80%는 자기 일자리는 남을 것이라 답했습니다. 사람은 누구나 남의 일은 단순해 보이고 내 일만 특별해 보이는 편향을 가집니다. 그래서 상하가 서로의 업무를 객관적으로 검증하는 책임의 고리를 만들고 AI 직무재설계에 착수해야 합니다. 랩리워크가 현장을 진단할 때도 툴 활용법보다 이 4분면 과업 분해표부터 먼저 그립니다.',
      '연구가 입증한 과업 분해와 검증의 조건',
      '학술 연구도 직무 단위가 아니라 과업 단위 분해와 오류 통제의 필요성을 일관되게 보여 줍니다. 엘룬두 등(2024)이 미국 노동시장의 직무 과업을 분석한 결과, LLM은 전체 직업의 대다수에 부분적으로 영향을 주며 특히 문서 작성과 반복 정보 처리 과업에서 노출도가 집중되었습니다.',
      '한편 달 등(2024)이 주요 거대언어모델의 법률 추론 오류를 검증한 연구에서는 모델들이 높은 빈도로 존재하지 않는 판례나 잘못된 법리 인용을 생성하는 환각 현상이 확인되어, 오류 비용이 큰 영역에서는 전문가의 검증 절차가 필수임을 드러냈습니다. 브린욜프슨과 리, 레이먼드(2025)가 5천여 명의 고객 상담 실무 데이터를 분석한 현장 연구 역시 AI 도입이 평균 생산성을 끌어올렸지만 그 효과는 사내 숙련자 데이터를 어떻게 축적하고 공유했는지에 따라 크게 갈렸습니다.',
      '가장 느린 두 가지를 먼저 여는 랩리워크의 설계',
      '우 교수는 기술 도입보다 오래 걸리는 두 가지 느린 일, 곧 흩어진 사내 데이터 중앙화와 AI 직무재설계부터 오늘 바로 시작하라고 당부했습니다. 블록버스터가 인터넷 비디오 대여 모델을 일찍 알고도 기존 매장 수익을 지키려다 무너졌듯, 기존 방식을 붙든 채 보안만을 이유로 사용을 막으면 혁신의 기회도 함께 잃습니다.',
      '그래서 랩리워크는 이런 조직을 만날 때 DOMAIN 6단계 방법론에 과업 4분류 기준을 얹어 사람과 AI의 경계를 설계합니다. DOMAIN 6단계는 업무 발견부터 기준 객관화, 과업 매핑, 책임 경계 설정, 협업 통합, 성과 확산까지 이어지는 구조적 전환 절차입니다. 절감된 공수가 단순히 유휴 인력으로 남아 사내 불안을 키우지 않도록 핵심 고객 업무나 신규 가치 창출 과업으로 연결하는 AI 직무재설계 로드맵까지 함께 짭니다. 지금 우리 팀에서 오류 비용이 낮은 반복 과업과 사람이 끝까지 책임져야 할 고위험 과업은 한 표 위에 나뉘어 있습니까?',
      '자주 묻는 질문',
      '품질이 조금 낮아져도 AI를 쓰면 고객 불만이 커지지 않나요?',
      '모든 고객 접점에 쓰라는 뜻이 아닙니다. 내부 초안 정리나 1차 분류처럼 오류가 발생해도 조직이 감당할 수 있는 영역에서 먼저 비용과 시간을 줄여 핵심 서비스 품질에 다시 투입하는 배치가 핵심입니다.',
      '직원들이 자기 업무를 자동화 대상으로 내놓으려 하지 않을 때는 어떻게 하나요?',
      '개인의 판단 편향 탓만 해서는 안 됩니다. 랩리워크가 강조하듯 위아래가 함께 과업을 나누는 객관적 기준을 세우고, 아낀 시간을 어떤 더 가치 있는 역할로 옮길지 먼저 약속해야 현장이 협조합니다.',
      '마무리하며',
      '경쟁사가 모두 같은 AI 도구를 쓰는 시대에 남는 승부처는 도구 구독 목록이 아니라 사내 데이터 연결과 과업 재배치입니다. 랩리워크는 오류 비용과 데이터 성숙도에 맞춘 현실적인 AI 직무재설계로 조직의 실행 속도를 높여 가겠습니다. 이번 주 팀 회의에서 오류 비용이 낮아 당장 AI에 넘겨 볼 과업 한 가지와 사람이 끝까지 지킬 핵심 과업 한 가지를 함께 적어 보시면 어떻겠습니까?'
    ],
    takeaways: [
      '자연어 인터페이스 시대의 AI 전략은 품질 극대화만이 아니라 오류 비용을 따져 비용과 시간 격차를 키우는 과업 배치입니다.',
      '명시적 데이터 유무와 오류 비용을 기준으로 4분면 과업을 나누고, 상호 책임의 고리로 직무 편향을 걷어 내야 합니다.',
      '사내 데이터 중앙화와 DOMAIN 기반 업무 재설계처럼 시간 걸리는 구조 작업부터 지금 시작해야 지속적인 수익이 남습니다.'
    ],
    sources: [
      'Eloundou, T., Manning, S., Mishkin, P., & Rock, D. (2024). GPTs are GPTs: Labor market impact potential of LLMs. Science. https://doi.org/10.1126/science.adj0998',
      'Dahl, M., Magesh, V., Süzgün, M., & Ho, D. E. (2024). Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models. The Journal of Legal Analysis. https://doi.org/10.1093/jla/laae003',
      'Brynjolfsson, E., Li, D., & Raymond, L. (2025). Generative AI at Work. The Quarterly Journal of Economics. https://doi.org/10.1093/qje/qjae044'
    ]
  },
  {
    slug: 'breaking-false-alignment-true-agreement-ai-culture',
    title: '회의실에서는 모두 고개를 끄덕였는데 AI 전환이 멈추는 이유: 거짓 합의를 깨는 생산적 토론 설계',
    description: '2026 동아비즈니스포럼 줄리아 다 BCG 파트너 강연과 심리적 안전감 연구를 바탕으로, 임원진의 거짓 합의를 넘어 임원과 현장 간 변화 거리를 좁히는 AI 조직문화 5단계 합의 설계를 정리합니다.',
    category: '조직문화',
    date: '2026-12-14',
    readTime: '6분',
    tags: ['AI 조직문화', '심리적 안전감', '변화관리', '조직문화'],
    paragraphs: [
      'AI 전환 회의에서 모두가 고개를 끄덕이고 나와도 실제 현장이 멈춘다면 진정한 합의가 아니라 거짓 정렬 상태일 가능성이 높습니다. 경영진과 직원 사이의 변화 거리를 인정하고 이견을 초기에 문서로 꺼내 다루어야 마비와 과잉활동, 터널시야를 막을 수 있습니다. 심리적 안전감 메타분석과 사회심리학 연구들도 건강한 이견 표출이 실행력과 변화 성과를 높인다는 점을 입증합니다.',
      '2026년 12월 2일 동아비즈니스포럼에서 보스턴컨설팅그룹 줄리아 다 파트너는 임원진의 만장일치가 오히려 변화를 망치는 역설을 짚었습니다. 흔히 직원들이 변화를 싫어한다고 여기지만, 진짜 원인은 합의 없는 속도전이 만든 AI 조직문화의 균열입니다.',
      'AI 조직문화란 구성원과 리더가 전환의 이유와 목표, 역할 경계에 대해 서로 다른 생각을 숨기지 않고 맞춰 가며 실험을 이어 가는 협업 규범을 말합니다.',
      '만장일치 뒤에 숨은 세 갈래 해석',
      '줄리아 다 파트너가 전한 한 기업의 실험 장면은 충격적입니다. 대규모 자산 매각을 앞둔 경영진에게 전략에 합의했는지 묻자 약 3분의 2가 그렇다고 답했습니다. 하지만 각자 회사 전략을 두 문장으로 적어 내게 하자 결과는 세 갈래로 찢어졌습니다.',
      '3분의 1은 크게 달라질 게 없다고 썼고, 다른 3분의 1은 완전히 새 회사가 된다고 썼으며, 나머지는 구조만 바뀐 같은 사업이라고 적었습니다. 경영진조차 왜, 무엇을, 어떻게 바꿀지 합의하지 못한 채 각자 팀에 다른 지시를 내린 것입니다. 이 거짓 정렬은 조직에 세 가지 병증을 남깁니다. 상충된 목표 탓에 아무것도 못 하는 마비, 방향 없이 보고서만 찍어 내는 과잉활동, 자기 부서가 손쉬운 지표만 파고드는 터널시야입니다.',
      '변화 거리를 벌리는 세 가지 심리 함정',
      '현장에서 자주 보는 장면입니다. 임원 1,000명과 직원 5,000명을 비교한 조사에서도 흥미로운 격차가 나타났습니다. 직원 중 40%는 변화에 긍정적이었고 변화를 덮어놓고 싫어하는 사람은 소수였지만, 임원의 낙관에 비해 현장의 기대감은 훨씬 낮았습니다. 이 간극이 바로 변화 거리입니다.',
      '리더들이 거짓 합의에 빠지는 이유는 세 가지 심리 편향 때문입니다. 남들도 나와 같을 거라 믿는 허위 합의 효과, 의견 충돌의 고통을 실제보다 크게 지레 겁먹는 정서 예측 오류, 아무도 원치 않는 결정을 다들 원한다고 착각해 밀어붙이는 아빌린 역설입니다. 랩리워크가 전환기의 조직을 진단할 때 가장 먼저 보는 것도 회의실의 침묵과 이 변화 거리입니다.',
      '심리적 안전감과 허위 합의를 다룬 연구',
      '행동과학과 조직심리 연구는 이 거짓 합의를 깨는 열쇠가 심리적 안전감에 있음을 보여 줍니다. 프레이저 등(2016)이 136개 표본과 2만 2천여 명의 데이터를 통합한 메타분석에 따르면, 구성원이 불이익 걱정 없이 반대 의견을 말할 수 있는 심리적 안전감은 정보 공유와 학습 행동, 직무 성과를 유의하게 끌어올렸습니다.',
      '에드먼드슨과 레이(2014) 역시 심리적 안전감이 높은 팀일수록 오류와 이견을 숨기지 않고 조기에 교정해 변화 적응력이 높다고 정리했습니다. 로스 등(1977)의 고전 실험은 사람들이 자신의 선택을 다수의 생각으로 과대 추정하는 허위 합의 효과를 입증하며, 명시적 확인 절차가 빠진 회의가 왜 착각을 낳는지 설명합니다.',
      '거짓 합의를 깨는 랩리워크의 5단계 합의 설계',
      '그래서 랩리워크는 AI 조직문화 전환 프로젝트에서 DOMAIN 6단계의 Accountable 단계를 밟기 전, 다 파트너가 제시한 진정한 합의 5단계에 맞춰 회의 구조를 다시 짭니다. Accountable은 AI의 권한과 사람의 검토·예외 책임을 분명히 나누는 단계입니다.',
      '첫째 질문의 범위와 결정권자, 판단 기준을 먼저 못 박습니다. 둘째 말 잘하는 사람이 독점하지 않도록 회의 전에 제안 이유와 반대 근거를 짧은 문서로 먼저 교환합니다. 셋째 공개 토론이나 1대1 대화를 통해 무엇에 동의하고 무엇이 엇갈리는지 투명하게 다툽니다. 넷째 공식 결정 뒤에도 미해결 쟁점을 기록으로 남깁니다. 다섯째 누가 들어도 같은 뜻으로 들리는 하나의 메시지로 현장에 전파합니다. 우리 회사 임원 회의가 끝난 뒤 각자 두 문장으로 AI 전환 목표를 적는다면 과연 같은 답이 나오겠습니까?',
      '자주 묻는 질문',
      '토론을 길게 하면 의사결정 속도가 너무 느려지지 않나요?',
      '초기 합의 없는 빠른 출발이 뒤에서 마비와 재작업으로 더 큰 지연을 만듭니다. 기준 설정과 사전 문서 교환만 정착시켜도 회의 시간은 오히려 짧아지고 실행 속도가 빨라집니다.',
      '반대 의견을 내면 비협조적이라는 눈치를 받는 조직에서는 어떻게 시작하나요?',
      '리더가 먼저 확실히 모르는 지점과 반대 데이터를 요청해야 합니다. 아울러 Desire 프리즘 같은 구조화된 진단 도구로 구성원의 진짜 우려를 안전하게 꺼내는 절차가 도움이 됩니다.',
      '마무리하며',
      '튼튼한 AI 조직문화는 회의실의 조용한 고개 끄덕임이 아니라 서로 다른 해석을 안전하게 맞춰 가는 합의에서 자랍니다. 랩리워크는 거짓 정렬을 걷어 내고 현장이 납득하는 변화의 언어를 함께 만들어 가겠습니다. 다음 주 팀 회의에서는 결론을 서두르기 전에 모두가 동의한 것과 아직 엇갈리는 것 두 가지를 종이에 나란히 적어 보시면 어떻겠습니까?'
    ],
    takeaways: [
      '회의실의 겉보기 합의 뒤에 왜·무엇을·어떻게의 해석이 갈리면 마비, 과잉활동, 터널시야가 발생합니다.',
      '허위 합의 효과와 정서 예측 오류, 임원과 직원의 변화 거리를 넘으려면 문서 기반 사전 의견 교환과 건강한 토론이 필수입니다.',
      '심리적 안전감을 바탕으로 한 5단계 합의와 Accountable 경계 설정이 지속 가능한 AI 조직문화를 만듭니다.'
    ],
    sources: [
      'Frazier, M. L., Fainshmidt, S., Klinger, R. L., Pezeshkan, A., & Vracheva, V. (2016). Psychological Safety: A Meta-Analytic Review and Extension. Personnel Psychology. https://doi.org/10.1111/peps.12183',
      'Edmondson, A. C., & Lei, Z. (2014). Psychological Safety: The History, Renaissance, and Future of an Interpersonal Construct. Annual Review of Organizational Psychology and Organizational Behavior. https://doi.org/10.1146/annurev-orgpsych-031413-091305',
      'Ross, L., Greene, D., & House, P. (1977). The "false consensus effect": An egocentric bias in social perception and attribution processes. Journal of Experimental Social Psychology. https://doi.org/10.1016/0022-1031(77)90049-x'
    ]
  },
  {
    slug: 'scientific-experimentation-d3-data-driven-decision',
    title: '직급 높은 사람의 직감과 AI 환각이 만날 때: 과학적 실험으로 바꾸는 데이터 기반 의사결정',
    description: '2026 동아비즈니스포럼 스테펀 톰키 하버드대 교수 강연과 실증 연구를 바탕으로, 직급자의 직감과 AI 환각에 휘둘리지 않고 반증 가능한 가설과 작은 실험으로 판단하는 데이터 기반 의사결정 원칙을 정리합니다.',
    category: '성과·리더십',
    date: '2026-12-10',
    readTime: '6분',
    tags: ['데이터 기반 의사결정', 'D3', '실험문화', '성과·리더십'],
    paragraphs: [
      '불확실성이 큰 AI 시대에 과거의 성공 경험이나 그럴듯한 생성 결과만 믿고 큰 결정을 내리면 치명적 오판으로 이어집니다. 성과를 내는 조직은 직감이나 직급 대신 반증 가능한 가설을 세우고 작은 실험으로 현실을 먼저 마주합니다. 무작위 통제 실험과 대규모 기업 연구들도 과학적 의사결정 방식이 성과와 생존율을 높인다는 점을 입증합니다.',
      '2026년 12월 2일 동아비즈니스포럼에서 하버드경영대학원 스테펀 톰키 교수는 AI 시대일수록 직감을 믿지 말고 검증해야 한다고 강조했습니다. AI가 그럴듯한 근거를 순식간에 만들어 주는 지금, 리더의 확신과 맞물린 데이터 기반 의사결정의 공백은 훨씬 비싼 대가를 부릅니다.',
      '데이터 기반 의사결정이란 경험적 직감이나 막연한 추정에 기대지 않고 반증 가능한 가설과 작은 현장 실험으로 인과관계를 검증해 판단하는 방식을 말합니다.',
      '성공한 리더가 상황적 오만에 빠지는 순간',
      '톰키 교수가 첫머리에 꺼낸 사례는 미국 유통업계의 스타 경영자 론 존슨입니다. 그는 타깃과 애플스토어를 잇달아 성공시킨 뒤 JC페니 최고경영자로 옮겨 전 매장을 빠르게 개편했지만 17개월 만에 해임됐습니다. 론 존슨은 당시의 실패를 이전 성공 방정식이 다른 맥락에서도 통할 거라 믿은 상황적 오만이라고 돌아봤습니다.',
      '반면 레고를 파산 직전에서 구한 외르겐 비그 크누스토르프는 2004년 취임 직후 기존 가정을 전부 의심했습니다. 회사의 본질이 블록 결합력에 있음을 짚어 외주화했던 사출 공정을 다시 내재화하고, 부품이 많을수록 성장한다는 믿음을 데이터로 깨뜨려 복잡도를 절반으로 줄였습니다. 미국 유통사 콜스 역시 전 매장을 1시간 늦게 열자는 비용 절감안을 바로 밀어붙이지 않고 100개 매장에서 먼저 실험해 매출 타격이 미미함을 확인한 뒤 적용했습니다.',
      '가장 높은 연봉자의 의견과 AI 환각의 위험한 결합',
      '현장에서 자주 보는 장면입니다. 회의실의 모든 자료가 대안 A를 가리키는데 가장 직급이 높은 사람이 대안 B를 고집하면 결국 B로 결정되는 이른바 최고 연봉자 의견 효과, 즉 히포(HiPPO) 현상이 나타납니다.',
      '여기에 AI까지 더해지면 위험이 커집니다. 톰키 교수가 전한 바에 따르면 아마존은 6억 개가 넘는 상품 페이지 개선에 AI를 투입하고 있지만, 환각을 거르고 실제 매출 효과를 검증하는 체계를 통과해 살아남는 AI 산출물은 약 8%에 불과합니다. AI 스스로도 자신은 확신에 찬 어조로 말하도록 훈련됐을 뿐 현실에서 검증하고 책임지지는 못하므로 겸손은 인간의 몫이라고 답했다고 합니다.',
      '랩리워크는 이 지점을 단순한 툴 교육으로만 풀지 않습니다. 비싸고 되돌리기 어려운 결정을 내리기 전에 작은 실험으로 가정을 먼저 깨는 질문 구조부터 봅니다.',
      '실험하는 조직이 더 높은 성과를 낸다는 연구 근거',
      '학술 연구도 직감 대신 가설과 실험을 밟는 조직이 더 나은 결과를 낸다는 점을 일관되게 보여 줍니다. 카무포 등(2019)이 스타트업 창업자를 대상으로 무작위 통제 실험을 진행한 결과, 과학자처럼 가설을 세우고 반증 테스트를 거친 집단이 직관에 기댄 집단보다 수익을 더 많이 내고 가망 없는 아이디어를 빠르게 접었습니다.',
      '코하비 등(2013)의 대규모 온라인 통제 실험 연구 역시 마이크로소프트와 아마존 같은 선도 기업들이 매년 수만 건의 실험을 돌리며 직관적 추측의 오류를 걸러낸다는 점을 정리했습니다. 브린욜프슨과 히트, 김(2011)이 미국 기업 179곳을 분석한 연구에서도 데이터 기반 의사결정을 채택한 기업은 동일 산업 내 경쟁사보다 생산성과 수익성 지표가 유의하게 높게 나타났습니다.',
      '가설을 테스트로 바꾸는 랩리워크의 D3 설계',
      '그래서 랩리워크는 이런 조직을 만날 때 DOMAIN 6단계 중 판단 기준을 명문화하는 Objectify 단계와 함께 D3 역량을 결합해 적용합니다. D3란 문제를 쪼개고 데이터를 다뤄 한 장의 문서로 의사결정 근거를 세우는 실전 방법입니다.',
      '먼저 회의에서 나온 주장을 물리학자 파울리의 기준처럼 틀렸음을 증명할 수 있는 가설 문장으로 바꿉니다. 부킹닷컴이 연간 수만 건의 실험을 돌리며 10개 중 9개가 실패해도 남은 10%로 성장하듯, 작은 실패에서 정보의 놀라움을 건져 올리는 연습이 과학적 판단의 핵심입니다. 지금 우리 팀 의사결정 회의에서는 가장 직급이 높은 사람의 감과 현장의 작은 실험 데이터 중 어느 쪽이 마지막 결론을 내리고 있습니까?',
      '자주 묻는 질문',
      '데이터가 부족한 신사업이나 AI 도입 과제에서도 실험이 가능한가요?',
      '가능합니다. 거대한 빅데이터가 없으면 오히려 작은 시범 구역을 정해 직접 데이터를 만들어야 합니다. 전사 적용 전에 부서 하나나 고객 소수 집단에서 2주만 돌려 봐도 치명적 가정을 걸러낼 수 있습니다.',
      'AI가 만들어 준 분석 보고서를 실무에서 어떻게 검증해야 하나요?',
      '그럴듯한 요약 문장만 읽지 말고, 이 가정이 틀렸다는 것을 입증하려면 어떤 숫자를 확인해야 하는지 반증 조건 한 줄부터 먼저 적고 원천 수치와 대조해야 합니다.',
      '마무리하며',
      'AI는 우리의 지적인 겸손까지 대신해 주지 않으며 오히려 우리가 가진 확신과 편향을 더 크게 증폭합니다. 랩리워크는 직급의 목소리나 화려한 보고서 문장이 아니라 현실의 작은 실험으로 판단을 검증하는 데이터 기반 의사결정 문화를 함께 세워 가겠습니다. 오늘 우리 팀이 당연하다고 믿고 있는 사업 가정 가운데 이번 주 안에 틀릴 수 있는지 시험해 볼 한 가지는 무엇입니까?'
    ],
    takeaways: [
      '과거 성공에 기댄 상황적 오만과 최고 직급자의 직감은 AI의 그럴듯한 환각과 만날 때 가장 위험해집니다.',
      '아마존 사례처럼 AI 산출물도 엄격한 효과 검증을 거쳐야 하며, 테스트는 늘리고 가정은 줄여야 합니다.',
      'D3와 Objectify 기준으로 반증 가능한 가설을 세우고 작게 실험하는 것이 데이터 기반 의사결정의 출발점입니다.'
    ],
    sources: [
      'Camuffo, A., Cordova, A., Gambardella, A., & Spina, C. (2019). A Scientific Approach to Entrepreneurial Decision Making: Evidence from a Randomized Control Trial. Management Science. https://doi.org/10.1287/mnsc.2018.3249',
      'Kohavi, R., Deng, A., Frasca, B., Walker, T., & Xu, Y. (2013). Online controlled experiments at large scale. ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD). https://doi.org/10.1145/2487575.2488217',
      'Brynjolfsson, E., Hitt, L. M., & Kim, H. H. (2011). Strength in Numbers: How Does Data-Driven Decisionmaking Affect Firm Performance? SSRN Electronic Journal. https://doi.org/10.2139/ssrn.1819486'
    ]
  },
  {
    slug: 'why-smart-organizations-resist-ai-four-frictions',
    title: '똑똑한 조직일수록 좋은 AI 기술을 거부하는 이유: 기능을 더하기 전에 4가지 마찰부터 줄여야 합니다',
    description: '2026 동아비즈니스포럼 데이비드 숀설 교수 강연과 행동과학 연구를 바탕으로, 지시와 보상만 늘리는 대신 관성·노력·감정·반발의 4가지 마찰을 낮춰 AI 변화저항을 푸는 설계 기준을 정리합니다.',
    category: '조직문화',
    date: '2026-12-08',
    readTime: '6분',
    tags: ['AI 변화저항', '조직문화', '변화관리', '잡 크래프팅'],
    paragraphs: [
      '조직이 새로운 AI 기술을 거부하는 이유는 기술 성능이 부족해서가 아니라 보이지 않는 네 가지 심리적 마찰 때문입니다. 기능과 보상을 더 얹으려 할수록 오히려 거부감이 커지며, 익숙한 시작점과 작은 실험 공간을 열어 주어야 현장이 움직입니다. 심리학 연구들도 낯선 변화에 대한 관성과 자율성 침해 반발을 줄이지 않으면 어떤 좋은 도구도 정착하지 못함을 보여 줍니다.',
      '2026년 12월 2일 동아비즈니스포럼에서 켈로그경영대학원 데이비드 숀설 교수는 회의실에서는 다들 고개를 끄덕이지만 실행 앞에서 멈추는 AI 변화저항의 정체를 짚었습니다. 많은 기업이 장점을 더 설득하는 연료만 늘리다 정작 실행을 가로막는 마찰을 놓칩니다.',
      'AI 변화저항이란 구성원이 새 기술의 가치를 머리로는 인정하면서도 익숙한 습관, 번거로움, 불안감, 강요에 대한 반발 때문에 실제 업무 적용을 미루거나 거부하는 현상을 말합니다.',
      '좋은 기술인데도 현장이 움직이지 않은 장면들',
      '숀설 교수는 인간의 변화를 연료와 마찰의 힘겨루기로 설명했습니다. 연료를 아무리 부어도 관성, 노력, 감정, 반발이라는 네 가지 마찰이 크면 조직은 움직이지 않습니다. 첫째 관성을 넘은 사례가 챗지피티입니다. 출시 당시 완전히 낯선 기술이었지만 검색창과 닮은 단순한 화면을 택해 두 달 만에 1억 명을 모았습니다.',
      '반면 첫 화면에 무엇이든 물어보라는 빈 입력창만 띄운 점은 오히려 무엇을 써야 할지 막막하게 만드는 인지적 노력 마찰을 낳았습니다. 둘째 노력 마찰을 해결한 사례로는 오하이오주립대 광장의 잔디밭 지름길인 욕망의 길과 국내 토스가 꼽혔습니다. 토스는 과거 11단계를 거치던 송금을 법적·보안 검증 부담을 회사가 대신 흡수해 30초 흐름으로 줄였습니다.',
      '셋째 감정 마찰 사례도 선명합니다. 과거 미국의 간편 케이크 믹스는 물만 부으면 되게 만들었더니 정성이 빠졌다는 죄책감 때문에 외면받다가, 달걀 두 알을 직접 깨 넣게 바꾸고 나서야 팔렸습니다. 한국의 즉석밥 햇반 역시 바쁜 주부의 미안함을 덜어 주는 친숙한 배우 메신저를 앞세워 시장에 안착했습니다.',
      '연료를 얹을수록 마찰이 커지는 조직의 패턴',
      '현장에서 자주 보는 장면입니다. 임원이 AI 사용을 독려할수록 직원은 이 도구가 내 일자리를 줄이거나 무능을 드러내지 않을까 걱정합니다. 하지만 회의에서는 겉으로 비용이나 오류 핑계를 대며 속내를 감춥니다.',
      '넷째 마찰인 반발은 변화 자체가 아니라 남이 나를 억지로 바꾸려 할 때 터집니다. 팬데믹 이후 미국 기업들이 사무실 복귀를 밀어붙이면서 무료 점심과 아이스크림 기계까지 놓았지만 자율성을 빼앗긴다고 느낀 직원들의 반발은 가라앉지 않았습니다. 대신 출근할 사흘을 직원이 직접 고르게 하자 저항이 줄었습니다.',
      'AI 도입에서도 재피어 최고경영자는 일주일간 일상 업무를 멈추고 전 직원이 자유롭게 AI 도구를 써 보며 일하는 방식을 새로 짜게 했습니다. 지시 대신 스스로 설득할 여백을 주자 일주일 만에 80%가 도구를 받아들였습니다. 랩리워크는 이 지점을 단순한 툴 강의로만 풀지 않습니다. 구성원의 저항이 어디서 생기는지 마찰 지도부터 먼저 봅니다.',
      '심리학과 행동과학이 밝힌 저항의 메커니즘',
      '학술 연구도 숀설 교수가 짚은 네 가지 마찰을 뒷받침합니다. 오렉(2003)이 변화저항 척도를 개발하며 밝힌 바에 따르면, 개인이 변화를 거부하는 핵심 동인은 일상 루틴 유지 욕구, 강요된 변화에 대한 정서적 반응, 인지적 경직성, 단기 불편 회피 네 축으로 나뉩니다.',
      '슈타인들 등(2015)은 심리적 반발 이론에 대한 종합 고찰에서, 선택의 자유가 위협받는다고 느끼는 순간 사람은 합리적 이득과 무관하게 자유를 되찾으려는 반대 행동을 선택한다고 설명했습니다. 론고니 등(2019)의 연구 역시 AI의 객관적 성능이 우수해도 인간 고유의 맥락을 무시할 것이라는 정서적 우려 때문에 사용자가 AI 도입을 꺼린다는 점을 확인했습니다.',
      'AI 변화저항을 낮추는 랩리워크의 설계',
      '그래서 랩리워크는 이런 조직을 만날 때 교육 강도를 높이기 전에 두 가지 도구로 마찰부터 낮춥니다. 먼저 자체 동기 진단 도구인 Desire 프리즘으로 구성원이 일에서 어떤 가치를 지키고 싶어 하는지 감정적 장애물을 살핍니다. Desire 프리즘은 일에서 얻고자 하는 여섯 가지 핵심 욕구로 구성원의 동기 요인을 진단하는 도구입니다.',
      '다음으로 잡 크래프팅 워크숍을 통해 실무자가 자기 업무 중 AI로 줄이고 싶은 한 가지를 직접 고르게 합니다. 잡 크래프팅은 구성원이 자신의 과업과 관계, 인식을 주도적으로 재설계하는 과정입니다. 지금 우리 회사가 직원의 AI 변화저항을 풀겠다며 내놓은 대책은 마찰을 빼는 쪽입니까, 아니면 지시와 보상이라는 연료만 더 붓는 쪽입니까?',
      '자주 묻는 질문',
      '임원이 강하게 밀어붙여야 AI 도입 속도가 빨라지지 않나요?',
      '초기 관심은 끌 수 있지만 반발 마찰을 키웁니다. 지시 사항으로 내리기보다 직원이 직접 실험할 작은 시간과 선택권을 열어 주어야 자발적 활용이 자랍니다.',
      '빈 프롬프트 창 앞에서 막막해하는 실무자는 어떻게 도와야 하나요?',
      '무엇이든 물어보라고 두지 말고 우리 팀 업무에 맞춘 첫 질문 예시와 사내 맥락 서식을 미리 채워 두어 첫 시도의 노력 마찰을 줄여 주어야 합니다.',
      '마무리하며',
      '조직의 변화를 가로막는 벽은 직원의 게으름이 아니라 낯선 변화 앞에서 작동하는 인간의 자연스러운 마찰입니다. 랩리워크는 강요가 아니라 익숙한 시작점과 자율적 실험으로 구성원이 변화를 선택하는 구조를 함께 설계해 가겠습니다. 이번 주 우리 팀에서 새로운 도구를 권하기 전에 가장 먼저 걷어 내 줄 번거로운 단계 한 가지는 무엇입니까?'
    ],
    takeaways: [
      'AI 도입 실패는 기술 성능 부족이 아니라 관성, 노력, 감정, 반발이라는 네 가지 마찰에서 비롯됩니다.',
      '보상이나 지시를 늘리는 접근은 오히려 반발을 키우며, 익숙한 화면과 작은 실험 자율성이 AI 변화저항을 낮춥니다.',
      'Desire 프리즘과 잡 크래프팅으로 감정의 벽을 풀고 실무자가 직접 변화 과업을 고르게 해야 정착됩니다.'
    ],
    sources: [
      'Oreg, S. (2003). Resistance to change: Developing an individual differences measure. Journal of Applied Psychology. https://doi.org/10.1037/0021-9010.88.4.680',
      'Steindl, C., Jonas, E., Sittenthaler, S., Traut-Mattausch, E., & Greenberg, J. (2015). Understanding Psychological Reactance: New Developments and Findings. Zeitschrift für Psychologie. https://doi.org/10.1027/2151-2604/a000222',
      'Longoni, C., Bonezzi, A., & Morewedge, C. K. (2019). Resistance to Medical Artificial Intelligence. Journal of Consumer Research. https://doi.org/10.1093/jcr/ucz013'
    ]
  },
  {
    slug: 'ai-leadership-employee-trust-work-change',
    title: 'AI 도구는 다 깔렸는데 조직이 제자리인 이유: 직원 신뢰와 업무 변화에서 갈리는 리더의 조건',
    description: '2026 동아비즈니스포럼 피터 카펠리 교수 강연 사례와 실증 연구를 바탕으로, AI 도입 이후 직원 신뢰와 업무 재설계로 성과를 만드는 AX 리더십의 조건을 정리합니다.',
    category: '성과·리더십',
    date: '2026-12-06',
    readTime: '6분',
    tags: ['AX 리더십', '성과관리', '리더십', '변화관리'],
    paragraphs: [
      '사내에 AI 도구를 도입해도 조직 성과가 멈추는 진짜 원인은 기술 부족이 아니라 직원의 신뢰와 업무 변화관리 부재입니다. 성공한 기업들은 인력 감축 대신 남는 시간을 고부가가치 업무로 재배치하고 실무자가 직접 도구를 검증하게 만들었습니다. 검증된 연구 역시 기술 스펙보다 구성원의 신뢰 형성과 조직의 사전 준비도가 AI 전환 성패를 가른다고 보여 줍니다.',
      '2026년 12월 2일 서울에서 열린 동아비즈니스포럼에서 와튼스쿨 피터 카펠리 교수는 청중 설문으로 강연을 열었습니다. 현장의 실무진과 경영진이 꼽은 AI 도입 정체의 핵심은 기술이 아니라 변화 과정을 지원하는 AX 리더십의 부재였습니다.',
      'AX 리더십이란 구성원의 신뢰와 심리적 안전감을 지키면서 일의 흐름과 역할을 다시 설계해 AI 전환을 실제 성과로 연결하는 리더의 실행 역량을 말합니다.',
      '현장 사례가 드러낸 도입 정체의 진짜 원인',
      '카펠리 교수가 공유한 사례들은 도구 도입만으로 병목이 풀리지 않는 이유를 또렷하게 보여 줍니다. 미국 샌안토니오의 한 의료기관은 콜센터에 챗봇을 들이기 전, 지점마다 달랐던 예약 규칙을 52쪽 규정집으로 먼저 표준화했습니다.',
      '더 눈여겨볼 대목은 직원을 대하는 태도였습니다. 최고경영자가 감원은 없다고 먼저 약속한 뒤, 콜센터 직원들에게 환자처럼 챗봇의 오류를 직접 찾아내 달라고 요청했습니다. 직원의 협조로 다듬어진 챗봇은 지점 간 빈 일정을 연결했고 매출이 25% 이상 늘었습니다.',
      '캐나다 왕립은행의 사례도 같은 방향을 가리킵니다. 사내 대형언어모델을 적용해 상담 시간을 약 15% 줄였지만, 은행은 인원을 줄이는 대신 남는 시간에 고객 맞춤 상품 상담을 붙여 더 큰 가치를 만들었습니다. 액센츄어 마케팅 부서 역시 감원이 아니라 속도 향상을 목표로 선언하고 실무자가 과업별 에이전트를 점검하게 해 제작 기간을 약 40% 단축했습니다.',
      '직원이 돕지 않으면 멈추는 구조와 AX 리더십의 역할',
      '현장에서 자주 보는 장면입니다. 위에서 좋은 AI 도구를 사 주면 직원이 알아서 쓸 것이라 기대하지만, 구성원 입장에서는 내 일자리가 줄거나 어설픈 실수로 체면을 구길까 봐 도구를 멀리하게 됩니다.',
      '카펠리 교수가 든 앰비언트 스크라이브 사례가 대표적입니다. 의사의 진료 기록을 자동 요약해 주는 편리한 도구였지만, 의사들은 사용법을 익히다 실수할까 두려워 강의를 거부했습니다. 결국 동료 의사의 추천과 진료실 옆 1대1 동행 코칭을 거치고 나서야 현장에 안착했습니다.',
      '반대로 직원이 신뢰하지 않는 도구는 아무리 정교해도 쓰이지 않습니다. 카펠리 교수가 강연장에서 HR 승진 예측 알고리즘 점수가 높은 타 부서 후보와 점수가 낮은 내부 후보 중 누구를 뽑겠냐고 물었을 때, 청중 대다수가 알고리즘 대신 익숙한 내부 후보를 골랐습니다. 자동차 내비게이션이 막히는 지름길을 안내해도 운전자가 원리를 못 믿으면 결국 알던 길로 핸들을 꺾는 것과 같습니다.',
      '랩리워크는 이 지점을 교육만으로 풀지 않습니다. 도구보다 일의 흐름과 사람의 신뢰를 먼저 봅니다.',
      '신뢰와 조직 준비도를 입증한 학술 연구',
      '학술 연구에서도 기술 성능보다 신뢰와 조직 준비도가 앞선다는 점이 반복 확인됩니다. 글릭슨과 울리(2020)가 지난 20년간의 실증 연구를 종합한 리뷰에 따르면, 조직 내 AI 도입 성공은 구성원이 기술을 신뢰하는가에 크게 좌우되며, 인지적 신뢰는 도구의 투명성과 예측 가능한 작동에서 자랍니다.',
      '탐베와 카펠리, 야쿠보비치(2019) 역시 인적자원 분야의 AI 도입 난관을 분석하며 알고리즘 결정에 대한 직원의 반발을 핵심 장벽으로 꼽았습니다. 이 연구는 데이터를 맹신하기보다 인과 추론과 작은 실험, 그리고 직원의 직접 참여를 결합해야 성과가 난다고 제안합니다.',
      '요흔크 등(2020)이 AI 전문가 25명을 심층 인터뷰한 연구도 같은 맥락입니다. 기술 자체보다 전략 정렬과 문화, 지식, 데이터 등 조직의 준비 수준이 갖춰졌을 때 비로소 비즈니스 가치가 실현된다고 분석했습니다.',
      '직원 신뢰와 업무 재설계를 잇는 랩리워크의 관점',
      '그래서 랩리워크는 이런 조직을 만날 때 툴 활용 교육 이전에 두 가지 실행 조건부터 봅니다. 첫째는 3-KPI 기반의 성과 귀속 설계입니다. 3-KPI란 구성원 KPI, AI KPI, 상호작용 KPI를 분리해 AI를 고치고 돕는 직원의 기여가 불이익이 아닌 성과로 인정되게 만드는 통합 평가 틀을 말합니다.',
      '둘째는 잡 크래프팅 관점의 업무 재배치입니다. 잡 크래프팅은 구성원이 자신의 과업과 관계, 일의 의미를 주도적으로 다시 설계하는 과정입니다. 판도라 주얼리가 주당 약 12시간씩 채용에 묶여 있던 점장의 서류 선별만 자동화하고 최종 면접 권한은 남겨 매장 이직 문제를 푼 것처럼, 절감된 시간을 고객과 동료가 체감하는 핵심 역할로 옮겨 주어야 저항이 사라집니다.',
      '지금 우리 조직 리더들이 AI 도구를 배부하면서 가장 먼저 약속하고 보호해야 할 구성원의 역할은 무엇입니까?',
      '자주 묻는 질문',
      'AI를 도입할 때 직원 저항을 줄이는 가장 빠른 첫걸음은 무엇인가요?',
      '감원 불안부터 없애고 현업 실무자가 AI 도구의 오류를 검증하고 개선하는 주체로 참여하게 만드는 것입니다. 툴 강의보다 실제 업무 옆에서 1대1로 첫 시도를 돕는 동행 지원이 훨씬 빠르게 저항을 낮춥니다.',
      '단순 반복 업무를 자동화하면 곧바로 비용이 줄어들지 않나요?',
      '반드시 그렇지는 않습니다. 리코의 보험 청구 자동화 사례처럼 고성능 모델 운영비와 예외 처리 인력이 남으면 기대한 수익률에 못 미칠 수 있습니다. 남는 시간을 고부가가치 상담이나 새 문제 해결에 배치해야 실질 성과가 커집니다.',
      '마무리하며',
      'AI 도구를 깔아 놓는 일은 구매로 끝나지만, 조직의 일하는 방식을 바꾸는 일은 리더가 직원의 신뢰를 얻고 역할을 다시 열어 줄 때 비로소 시작됩니다. 랩리워크는 도구의 기능 설명을 넘어 구성원이 안심하고 변화를 실험할 수 있는 AX 리더십 구조를 함께 만들어 가겠습니다. 다음 주 팀 회의에서는 어떤 도구를 더 살지 대신, 직원이 가장 먼저 내려놓고 싶은 반복 업무 한 가지를 물어보시면 어떻겠습니까?'
    ],
    takeaways: [
      'AI 도입이 멈추는 주된 이유는 기술 한계가 아니라 변화 과정을 감당할 지원과 신뢰의 부족입니다.',
      '성공 조직은 감원 대신 남는 시간을 핵심 업무로 옮기고 실무자가 직접 도구를 검증하게 만들었습니다.',
      '투명한 성과 기준과 참여형 업무 재설계를 결합한 AX 리더십이 조직 전환의 열쇠입니다.'
    ],
    sources: [
      'Glikson E, Woolley AW. Human Trust in Artificial Intelligence: Review of Empirical Research. Academy of Management Annals. 2020. doi:10.5465/annals.2018.0057.',
      'Tambe P, Cappelli P, Yakubovich V. Artificial Intelligence in Human Resources Management: Challenges and a Path Forward. California Management Review. 2019. doi:10.1177/0008125619867910.',
      'Jöhnk J, Weißert M, Wyrtki K. Ready or Not, AI Comes—An Interview Study of Organizational AI Readiness Factors. Business & Information Systems Engineering. 2020. doi:10.1007/s12599-020-00676-7.'
    ]
  },
  {
    slug: 'human-ai-role-boundary-four-task-classification',
    title: '주방은 자동화했는데 왜 서빙과 최종 검수는 사람이 남았을까: 과업 4분류로 설계하는 사람과 AI의 경계',
    description: '자동화 스마트매장 현장 관찰과 메타분석 연구를 바탕으로, 기술 도입 전에 없앨 일·맡길 일·도울 일·남길 일을 나누는 과업 4분류 기준을 정리합니다.',
    category: '워크 리디자인',
    date: '2026-12-03',
    readTime: '6분',
    tags: ['과업 4분류', '워크 리디자인', '업무 재설계', '역할재정의'],
    paragraphs: [
      '자동화를 먼저 구축한 현장일수록 모든 일을 기계에 넘기지 않고 사람의 끝단 역할을 분명히 남깁니다. 기술 도입의 성패는 도구 성능보다 없앨 일, 맡길 일, 도울 일, 남길 일을 나누는 기준에 달려 있습니다. 연구 메타분석도 사람과 AI의 일률적 결합이 아니라 과업 특성에 맞춘 역할 배치가 성과를 만든다고 확인합니다.',
      '랩리워크 김기현 파트너가 최근 찾은 베이징의 한 자동화 스마트매장에서는 로봇팔과 컨베이어 벨트가 주방을 채우고 있었습니다. 주문이 들어오면 자동 출고기가 식재료를 내보내지만, 음식이 손님에게 가기 직전 배식구에서는 여전히 직원이 접시를 손보고 최종 검수를 마칩니다.',
      '과업 4분류란 조직의 업무를 없앨 일, 맡길 일, 도울 일, 남길 일 네 가지로 나누어 사람과 AI의 역할을 다시 배치하는 기준을 말합니다.',
      '자동화 최전선에서도 사람이 지킨 두 자리',
      '이 스마트매장이 같은 규모의 기존 매장보다 인력을 약 20~23.5% 줄이면서도 높은 서비스 품질을 유지한 비결은 화려한 로봇 자체가 아니었습니다. 매장 뒤편에서 생산량과 재고, 유통기한, 설비 상태를 실시간으로 통제하는 지능형 주방 관리 시스템이 중심을 잡고 있었기 때문입니다.',
      '눈여겨볼 대목은 사람과 기계의 경계입니다. 처음에는 서빙 로봇을 10대까지 배치했다가 동선 병목과 충돌이 반복되자 6~7대로 줄이고 직원 2명이 고객 응대를 맡는 구조로 바꿨습니다. 반복적이고 표준화가 가능한 식재료 출고와 이송은 시스템과 로봇에 맡겼지만, 고객과 눈을 맞추는 응대와 플레이팅 최종 검수는 사람이 끝까지 책임지는 자리로 남겨 두었습니다.',
      '기술이 빠진 자리가 아니라 구조가 바뀐 자리',
      '현장에서 많은 조직이 빠지는 함정은 한꺼번에 모든 업무를 자동화로 밀어 넣으려는 조급함입니다. 도구만 들이고 뒷단의 업무 흐름과 책임 경계를 정하지 않으면, 오작동이나 예외 상황이 생겼을 때 결국 사람이 두 번 일하게 됩니다. 식재료 관리가 엉켜 있는데 서빙 기계만 늘리면 잘못 나온 접시를 직원이 다시 치워야 하는 것과 같습니다.',
      '랩리워크는 이 지점을 교육이나 기기 도입만으로 풀지 않습니다. 도구보다 일의 흐름을 먼저 봅니다. 조직이 AI나 자동화를 들일 때 가장 먼저 해야 할 일은 기술 목록을 고르는 것이 아니라, 현재 구성원이 손으로 하는 과업을 네 칸으로 나누는 작업입니다.',
      '연구가 확인한 사람과 AI 결합의 조건',
      '실제 학술 연구도 과업 구분 없는 자동화나 어설픈 결합이 오히려 성과를 떨어뜨린다고 지적합니다. 말론과 바카로 연구진(2024)이 106편의 실험 연구와 370개 효과크기를 통합한 메타분석에 따르면, 사람과 AI가 결합했을 때 평균 성과는 사람 단독이나 AI 단독의 최고치보다 낮게 나타났습니다.',
      '특히 의사결정 과업에서는 결합 손실이 발생한 반면 콘텐츠 생성 과업에서는 이득이 컸으며, 사람이 AI보다 원래 잘하던 영역에서 결합 효과가 뚜렷했습니다. 라이슈와 크라코프스키(2020) 역시 자동화와 증강을 양자택일로 떼어 놓지 않고 함께 설계해야 상호 보완성이 생긴다고 분석했습니다. 파커와 그로테(2020)도 직무 설계를 기술 도입 단계부터 함께 다뤄야 구성원의 자율성과 성과가 동시에 살아난다고 밝혔습니다.',
      '과업 4분류로 먼저 그려 보는 역할 경계',
      '그래서 랩리워크는 이런 조직을 만날 때 DOMAIN 6단계 방법론 가운데 Map 단계, 즉 데이터와 과업을 과업 4분류 기준으로 나누는 작업부터 함께 봅니다. DOMAIN 6단계는 업무 발견부터 기준 객관화, 과업 매핑, 책임 경계 설정, 협업 통합, 성과 확산까지 이어지는 업무 재설계 절차입니다.',
      '먼저 가치가 사라진 보고와 중복 확인을 없앨 일로 걷어내고, 규칙이 명확한 정리와 이송은 AI에 맡길 일로 넘깁니다. 판단의 초안이 필요한 일은 도울 일로 묶어 AI가 보조하게 하고, 최종 품질 검수와 고객 관계, 예외 책임은 사람이 남길 일로 못 박습니다. 우리 팀이 지금 AI에 넘기려는 일 가운데 마지막 검수와 책임까지 사람 손을 떼도 괜찮은 일은 과연 몇 가지나 될까요?',
      '자주 묻는 질문',
      '이 기준은 IT 개발 부서나 제조 현장에만 적용할 수 있나요?',
      '아닙니다. 사무직 기획, 영업, HR, 고객 응대처럼 반복과 판단이 섞여 있는 모든 팀 업무에 바로 적용할 수 있습니다. 오히려 문서 작성과 취합이 많은 사무 조직일수록 맡길 일과 남길 일을 구분하는 효과가 빠르게 나타납니다.',
      '자동화할 업무를 정할 때 가장 먼저 경계해야 할 실수는 무엇인가요?',
      '현재 비효율적인 업무를 그대로 AI에 옮기는 일입니다. 없앨 일을 먼저 지우지 않으면 불필요한 보고서와 회의 자료만 더 빠르게 늘어납니다.',
      '마무리하며',
      '자동화의 끝에서 경쟁력을 가르는 힘은 기계의 개수가 아니라 사람이 맡을 끝단을 얼마나 선명하게 남기느냐에 있습니다. 랩리워크는 도구의 속도보다 조직이 납득할 수 있는 역할의 경계를 함께 설계해 가겠습니다. 오늘 우리 팀 회의에서 가장 먼저 남길 일로 지켜야 할 한 가지는 무엇입니까?'
    ],
    takeaways: [
      '자동화 현장에서도 품질을 지키는 힘은 겉으로 보이는 기계가 아니라 뒷단 관리 시스템과 사람의 최종 검수입니다.',
      'AI 도입 전에 과업 4분류로 없앨 일, 맡길 일, 도울 일, 남길 일을 나누어야 중복 작업과 병목을 막을 수 있습니다.',
      '메타분석 연구도 과업 특성을 가리지 않은 결합은 오히려 성과를 깎을 수 있음을 보여 줍니다.'
    ],
    sources: [
      'Malone TW, Vaccaro MA, Campero A, Song J, Wen H, Almaatouq A. When combinations of humans and AI are useful: A systematic review and meta-analysis. Nature Human Behaviour. 2024. doi:10.1038/s41562-024-02024-1.',
      'Raisch S, Krakowski S. Artificial Intelligence and Management: The Automation-Augmentation Paradox. Academy of Management Review. 2020. doi:10.5465/amr.2018.0072.',
      'Parker SK, Grote G. Automation, Algorithms, and Beyond: Why Work Design Matters More Than Ever in a Digital World. Applied Psychology. 2020. doi:10.1111/apps.12241.'
    ]
  },
  {
    slug: 'ai-era-talent-evaluation-criteria',
    title: 'AI 시대의 새로운 인재 평가 기준을 어떻게 설계할까?',
    description: '생성형 AI의 보편화로 기존의 텍스트나 코드 양 중심의 성과 평가는 더 이상 작동하지 않습니다. 미래형 고성과자를 판별하고 업무 재설계 과정을 반영하는 다면적 인재 평가 프레임워크를 정리합니다.',
    category: 'AI HRD',
    date: '2026-07-01',
    readTime: '7분',
    tags: ['AI 시대 인재평가', '성과관리', 'AI 리터러시', '인사평가', '업무재설계', 'HRD', '생성형 AI', '리더십'],
    paragraphs: [
      '생성형 AI의 보편화로 기존의 텍스트나 코드 양 중심의 성과 평가는 더 이상 작동하지 않습니다. 미래형 고성과자는 AI를 도구로 다루는 능력과 결과물을 비판적으로 검증하는 AI 리터러시를 갖춘 사람입니다. 결과 중심에서 업무 재설계 과정 중심의 다면적 인재 평가 프레임워크로의 전환이 필요합니다.',
      '한 고객사에서 이런 장면을 본 적이 있습니다. 인공지능 도구가 전사적으로 도입되자마자 주니어 직원들이 작성하는 기획서의 양이 세 배 넘게 늘어났습니다. 하지만 리더들은 정작 누구를 고성과자로 평가해야 할지 깊은 혼란에 빠졌습니다.',
      'AI 시대의 새로운 인재 평가 기준이란 단순히 완성된 결과물의 물리적 부피를 측정하는 전통적 방식을 넘어, 구성원이 인공지능과 협업하며 문제를 정의하고 도출된 결과물을 비판적으로 조율해 나가는 과정 전반을 다면적으로 평가하는 체계를 말합니다.',
      'AI가 만든 결과물의 홍수 속에서 길을 잃은 리더들',
      '정확한 회사명과 세부 조건은 밝힐 수 없지만, 최근 여러 프로젝트에서 반복해서 본 장면은 분명합니다. 과거에는 기획안 서두의 시장 분석을 정교하게 채우거나 기초적인 분석 리포트를 남들보다 빠르게 만드는 직원이 유능하다는 평가를 받았습니다. 그러나 생성형 AI가 단 몇 초 만에 그럴듯한 초안을 뽑아내면서 상황이 완전히 바뀌었습니다. 모든 직원의 서류가 상향 평준화된 것처럼 보이기 시작한 것입니다.',
      '리더들은 겉보기에 완벽한 보고서들 사이에서 진짜 문제를 해결한 인재가 누구인지 구별해 내지 못해 랩리워크에 컨설팅을 요청해 오셨습니다. 한 유통 서비스 중견기업의 인사 담당자는 기존 평가 지표로는 생성형 AI를 몰래 써서 양만 채운 결과물과 진지하게 고민해 만든 결과물을 도저히 걸러낼 수 없다고 고백하기도 했습니다.',
      '양적 산출물에서 질문과 검증의 프로세스로 일의 흐름 재설계하기',
      '제가 이 문제를 볼 때 중요하게 보는 건 도구의 사용법이 아니라 일하는 방식과 평가 기준의 싱크로율입니다. 생성형 AI가 업무에 깊숙이 들어온 조직일수록, 평가는 결과 중심에서 과정 중심으로 이동해야 합니다. 랩리워크는 현장에서 이 지점을 단순한 인사 제도 개편으로만 풀지 않고 업무 재설계라는 렌즈로 접근합니다.',
      'AI 시대의 고성과자는 단순히 기술을 잘 다루는 사람이 아닙니다. 해결해야 할 비즈니스 문제를 정확하게 쪼개어 AI에게 명확하게 질문하는 프롬프팅 역량, 그리고 AI가 내놓은 그럴듯한 환각 현상을 필터링하는 비판적 검증 능력을 동시에 가진 사람입니다. 이 두 가지 역량이 결합된 상태를 우리는 AI 리터러시라고 부르며, 이것이야말로 앞으로 조직이 주목해야 할 새로운 핵심 역량 지표가 됩니다.',
      '평가 행동이 바뀌려면 리더가 주니어의 최종 보고서만 볼 것이 아니라, 그 보고서를 도출하기 위해 어떤 가설을 세웠고 AI와 어떤 피드백 루프를 돌렸는지 중간 과정을 관찰할 수 있도록 업무의 흐름을 다시 짜야 합니다.',
      '데이터와 글로벌 연구가 증명하는 고성과자의 재정의',
      '실제 글로벌 인사 데이터와 학술 연구에서도 이러한 변화의 필요성이 뚜렷하게 관찰됩니다. 글로벌 인사 성과 플랫폼 기업 Betterworks가 발표한 2026년 성과 역량 보고서에 따르면, 조사에 참여한 인사 조직 리더의 90%가 인공지능이 이미 고성과자의 기준을 완전히 재정의했다고 응답했습니다. 그러나 정작 AI 시대의 새로운 인재 평가 기준을 조직의 공식적인 평가 제도로 업데이트했다고 답한 기업은 42%에 불과해 극심한 격차를 보여줍니다.',
      '또한 Human Resource Management에 게재된 Pan, Froese, Xue의 연구는 조직 내부에서 AI와 인간의 협업 관계를 명확히 정립하고 평가의 다면적 신뢰성을 확보할 때 구성원의 인사 평가 만족도와 조직 몰입도를 높이는 실무적 단서를 제공합니다. 도구의 도입 속도를 인간의 평가 제도가 따라가지 못할 때 조직 내부의 불신과 저항이 생긴다는 실증적 근거입니다.',
      '그래서 저는 이런 고객사를 만날 때마다 도구 사용법을 가르치는 일회성 강의 대신, 리더와 구성원이 함께 모여 평가 지표를 합의하는 워크숍을 제안합니다. 랩리워크는 이 지점을 교육으로만 풀지 않습니다. 실제로 제조, 서비스, IT 등 다양한 업종을 합성한 컨설팅 현장에서 확인한 핵심은 작은 실험으로 평가 방식을 바꿔야 정착된다는 사실입니다.',
      '예를 들어, 한 분기 동안 주 단위 싱크업 미팅에서 결과물이 아니라 이번 주에 AI와 검증한 가설의 목록을 공유하게 만드는 구조적 실험을 진행했습니다. 이를 통해 리더는 직원이 문제를 정의하는 깊이를 관찰할 수 있게 되었고, 자연스럽게 AI 시대의 새로운 인재 평가 기준을 수립할 수 있었습니다. 시스템을 대대적으로 바꾸기 전에 일상적인 피드백 방식부터 재설계하는 관점의 전환이 필요합니다.',
      '새로운 평가 기준을 도입할 때 주니어 직원들의 변화 저항을 어떻게 관리해야 하나요?',
      'AI 시대의 평가 기준 변경을 상시적인 감시나 감찰로 받아들이지 않도록 심리적 안전감을 주는 것이 우선입니다. 랩리워크는 프로세스 평가의 목적이 통제가 아니라 성장을 돕는 상시 코칭에 있음을 리더의 언어로 명확히 전달하도록 가이드합니다. 결과물의 실패를 자책하기보다 AI와의 협업 과정에서 무엇을 배웠는지 공유하는 문화를 먼저 정착시키는 것이 저항을 줄이는 지름길입니다.',
      '전통적인 정량적 성과 지표와 AI 리터러시 평가 지표의 가장 결정적인 차이는 무엇인가요?',
      '가장 큰 차이는 평가 대상이 산출물의 결과인가 아니면 문제를 해결해 나가는 판단력과 맥락 이해도인가에 있습니다. 기존 지표가 정해진 시간 동안 몇 개의 문서를 썼는지에 집착했다면, 새로운 지표는 AI가 제안한 대안 중 우리 비즈니스 상황에 맞는 최적의 안을 골라낸 이유와 비판적 검증의 흔적을 평가합니다. 즉, 단순 노동의 양이 아니라 인간 고유의 의사결정 강도를 측정하는 데 본질적인 차이가 있습니다.',
      '랩리워크는 새로운 파도가 지형을 바꾸는 지금, 우리의 평가 기준이 여전히 과거의 문법에 고여 있지 않은지 끊임없이 질문을 던지며 일하는 방식의 진짜 변화를 만들어 가겠습니다.'
    ],
    takeaways: [
      '생성형 AI 시대에는 텍스트나 코드의 양만으로 성과를 평가하기 어렵다.',
      '미래형 고성과자는 AI를 활용하는 능력과 결과물을 비판적으로 검증하는 AI 리터러시를 함께 갖춘 사람이다.',
      '평가는 결과 중심에서 업무 재설계 과정과 피드백 루프를 관찰하는 다면적 프레임워크로 전환되어야 한다.'
    ],
    sources: [
      'Betterworks. State of Performance Enablement 2026 Report. Betterworks Insights. 2026.',
      'Pan Y, Froese FJ, Xue S. The Role of AI in Performance Appraisal: A Mixed-Method Study of Employee Experience Through a Relational Lens. Human Resource Management. 2025. doi:10.1002/hrm.70049.'
    ]
  },
  {
    slug: 'hr-mega-trend-ai-work-redesign',
    title: 'HR 메가 트렌드 AI 시대의 워크 리디자인, 도구 도입을 넘어 일의 본질을 바꾸는 법',
    description: '생성형 AI의 진정한 가치는 단순한 기능 습득이 아니라 업무 프로세스를 해체하고 다시 조립하는 설계 능력에 있습니다. 낭비를 비우고 데이터가 쌓이는 일의 구조를 설계하는 방법을 정리합니다.',
    category: 'AI HRD',
    date: '2026-06-25',
    readTime: '8분',
    tags: ['HR 메가 트렌드', '워크 리디자인', '생성형 AI', '직무재설계', 'AI HRD', '디지털 전환', '업무자동화', '조직전략'],
    paragraphs: [
      '생성형 AI의 진정한 가치는 단순한 기능 습득이 아니라 업무 프로세스를 완전히 해체하고 다시 조립하는 설계 능력에 있습니다. 실무자의 하루를 돈과 시간이라는 자원 관점에서 분해해야 비로소 효율적인 기술이 들어갈 빈틈과 사람이 집중해야 할 고부가가치 영역이 선명해집니다. 결국 성공적인 디지털 전환은 무분별한 툴 도입을 지양하고 협업 과정에서 가치 있는 데이터가 자연스럽게 쌓이는 구조를 만드는 데 달려 있습니다.',
      '최근 한 유통 기업 미팅룸에서 리더분들과 마주 앉았을 때의 일입니다. 사내에 여러 생성형 AI 계정을 지급했지만 실무진의 활용률은 제자리걸음이었고, 정작 중요한 핵심 업무에는 여전히 시간이 부족하다는 불만이 터져 나오고 있었습니다. 이는 요즘 많은 조직이 마주한 HR 메가 트렌드 AI 시대의 워크 리디자인에 대한 핵심적인 고민입니다.',
      '그렇다면 우리가 당면한 HR 메가 트렌드 AI 시대의 워크 리디자인이란 무엇일까요? 이것은 단순히 새로운 소프트웨어를 설치하는 기술적 도입을 뜻하지 않으며, 조직 구성원이 매일 수행하는 직무의 세부 과업을 완벽하게 분해하고 재결합하여 기술과 인간이 가장 이상적인 시너지를 내도록 일의 생태계를 다시 설계하는 일련의 조직 전략을 말합니다.',
      '기술은 넘쳐나는데 왜 정작 중요한 일에 쓸 시간은 부족할까',
      '수많은 기업들이 인공지능 도구들을 앞다투어 현장에 도입합니다. 대부분의 조직이 걷고 있는 디지털 여정의 첫걸음은 이처럼 단순한 도구 도입 단계에 머물러 있습니다. 이 단계에서는 어떤 성과를 만드는 방식을 택해야 할지, 어디서부터 어떻게 뜯어고쳐야 할지 막연한 질문들만 겉돌게 됩니다.',
      '비즈니스 환경에서 가장 중요하고 유한한 자원은 결국 돈과 시간입니다. 우리가 조직의 혁신을 위해 가장 먼저 들여다보아야 할 핵심은 바로 돈과 시간을 쓰는 실제 사람들의 하루입니다. 아무리 뛰어난 기술 인프라를 갖추고 있더라도, 현장의 실무자들이 일과 시간의 대부분을 단순 반복 업무에 빼앗기고 있다면 그 기술은 무용지물이 될 수밖에 없습니다.',
      '진짜 중요한 고객을 위해 더 깊이 고민하고 가치 있는 질문을 던질 여유가 주어지지 않기 때문입니다. 많은 조직이 바로 이 지점에서 한계에 부딪혀 랩리워크를 찾게 됩니다.',
      '업무를 완벽하게 해체하고 다시 조립하는 분해와 재결합의 원칙',
      '이러한 문제를 해결하기 위해 랩리워크가 컨설팅 현장에서 중요하게 여기는 접근법은 기술 교육 이전에 일의 맥락과 흐름을 먼저 정교하게 분석하는 것입니다. 워크 리디자인 방법론의 핵심은 일의 분해와 일의 재결합이라는 구체적인 혁신 원칙에 있습니다.',
      '비즈니스 부서와 인사 부서가 긴밀하게 협업하여 실제 실무자들이 수행하는 모든 과업을 아주 미세한 단계까지 완벽하게 해체하는 작업이 선행되어야 합니다. 현장에서 실제로 무슨 일이 어떤 순서로 일어나고 있는지 확인할 때, 비로소 자원이 새어나가는 낭비의 구조가 드러나고 기술이 들어갈 최적의 영역을 식별할 수 있습니다.',
      '일의 해체가 끝난 후에 비로소 진정한 일의 재결합 단계로 나아갈 수 있습니다. 재결합의 대원칙은 고부가가치 업무 중심으로 역할을 전면 재편하고, 단순 반복 처리 업무는 기술을 통해 최대한 자동화하며, 고도의 복잡한 판단이나 관계 조율 및 협업은 사람이 담당하도록 역할을 다시 정의하는 것입니다.',
      '이를 통해 핵심 인재들이 공급사나 고객과의 고부가가치 협상에 그들의 소중한 돈과 시간을 온전히 집중할 수 있도록 업무의 판을 새로 짜는 것이 워크 리디자인의 궁극적인 지향점입니다.',
      '생성형 기술이 지닌 과학적 근거',
      '이처럼 과업 단위로 직무를 재구성하는 접근 방식은 계량화된 연구와 과학적 데이터로도 증명되고 있습니다. 에릭 브린욜프슨 교수가 이끈 연구진의 연구 결과에 따르면, 생성형 기술 기반의 보조 도구를 실제 업무 환경에 도입했을 때 직원의 시간당 과업 해결률로 측정된 생산성이 평균 14%에서 15%가량 향상되었습니다.',
      '생산성 향상의 혜택이 주니어 실무자들에게 더 압도적으로 집중되었다는 사실은 기술 시스템이 조직 내부의 노하우를 빠르게 확산시키는 촉매제 역할을 수행함을 보여줍니다. 단순히 도구의 사용법만 나열하는 교육으로는 이와 같은 구조적 성과를 기대하기 어렵습니다.',
      '글로벌 HR 리서치 기관들의 최신 동향 보고서 역시 기술 도입이 성공적인 비즈니스 전환으로 이어지기 위해서는 직무를 구성하는 하위 과업들을 철저하게 대조하고 인력 운영의 아키텍처를 새롭게 조립하는 거시적 관점의 직무 재설계 프로세스가 반드시 동반되어야 한다고 제안하고 있습니다.',
      '그래서 저는 조직을 만날 때마다, 눈앞의 도구 자체에 매몰되기보다 일하는 과정에서 확보되는 데이터에 먼저 집중하시라고 조언해 드립니다. 결국 일터에서의 핵심 싸움은 데이터가 올바르게 쌓이고 있느냐에 달려 있습니다. 수많은 서비스형 소프트웨어 도구들이 무분별하게 범람하는 상황 속에서, 우리는 무엇을 과감하게 버리고 무엇을 핵심 자산으로 남길 것인지 냉정하게 결정해야 합니다.',
      '랩리워크는 프롬프트 명령어 몇 줄을 단순히 암기시키는 강의를 지향하지 않습니다. 기술과 데이터가 유기적으로 연동되는 연결 및 통합 단계를 점검하고, 업무 방식 자체가 인공지능과 인간의 협업 중심으로 완벽히 재편되는 전환 단계를 함께 만들어 가고자 합니다. 일하는 구조 자체를 디자인할 때 조직의 지속 가능한 성장이 가능해집니다.',
      'HR 메가 트렌드 AI 시대의 워크 리디자인 프로젝트는 조직에 언제 가장 필요한가요?',
      '사내에 다양한 솔루션과 인공지능 인프라를 도입했음에도 불구하고 직원들의 업무 과부하가 해소되지 않거나 생산성 향상이 체감되지 않을 때 요구됩니다. 특히 핵심 직무의 담당자들이 본연의 가치 있는 업무보다 단순 반복적인 메일 확인, 행정 입력, 데이터 정리 등 서류 작업에 과도한 에너지를 빼앗기고 있다면 즉시 과업 분해와 재설계 작업을 시작해야 합니다.',
      '일반적인 IT 중심의 자동화 구축과 HR 중심의 워크 리디자인의 차이는 무엇인가요?',
      '정보기술 부서가 주도하는 기술 중심 자동화는 주로 시스템의 데이터 처리 속도를 높이거나 비용을 효율화하는 등 기계적인 최적화에 초점을 맞춥니다. 반면 인적자원 관리 관점의 워크 리디자인은 사람의 경험과 역할, 그리고 조직학습의 유기적인 역동에서 출발합니다. 기술의 도움으로 확보한 여유 자원을 고부가가치 과업에 전략적으로 재배치할 것인지 설계하고, 구성원들이 기술을 도구 삼아 더 주도적으로 전문성을 발휘할 수 있도록 일의 생태계를 구축한다는 점에서 차이가 있습니다.',
      '우리가 속한 조직의 일터 생태계는 지금 어떤 단계를 지나고 있습니까. 랩리워크는 현장의 수많은 리더, 그리고 실무자분들과 함께 끊임없이 이 질문을 던지며 내일의 일하는 방식을 바꾸는 작고 실천적인 실험들을 이어 나가고 있습니다. 여러분의 소중한 인재들이 오늘 하루 가장 가치 있는 질문을 던지고 위대한 고민에 그들의 지혜를 온전히 쏟아부을 수 있도록, 이제 화려한 기술의 장막 뒤에 숨겨진 진짜 일의 맥락을 마주해 보시기를 바랍니다.'
    ],
    images: [
      {
        afterParagraph: 2,
        src: '/blog/hr-mega-trend-work-redesign-01.jpg',
        alt: 'HR MEGA TREND 세미나 강연장 전경',
        caption: '2026년 상반기 HR MEGA TREND 세미나, AI 시대의 워크 리디자인 현장'
      },
      {
        afterParagraph: 12,
        src: '/blog/hr-mega-trend-work-redesign-03.jpg',
        alt: 'AI 시대의 워크 리디자인 세미나 프로그램 안내판',
        caption: '워크 리디자인은 인재전략, 성과관리, 인력운영, HR의 재발견까지 연결되는 조직 설계의 문제다.',
        fit: 'contain'
      },
      {
        afterParagraph: 18,
        src: '/blog/hr-mega-trend-work-redesign-02.jpg',
        alt: 'AI 시대의 워크 리디자인 세미나 입구 배너',
        caption: 'AI 시대의 워크 리디자인은 도구 도입을 넘어 일의 본질을 다시 묻는 과정이다.',
        fit: 'contain'
      }
    ],
    takeaways: [
      '생성형 AI의 가치는 기능 습득보다 업무 프로세스를 해체하고 다시 조립하는 설계 능력에서 나온다.',
      '실무자의 하루를 돈과 시간의 관점에서 분해해야 기술이 들어갈 영역과 사람이 집중할 영역이 선명해진다.',
      '성공적인 디지털 전환은 무분별한 툴 도입보다 가치 있는 데이터가 자연스럽게 쌓이는 업무 구조를 만드는 데 달려 있다.'
    ],
    sources: [
      'Brynjolfsson E, Li D, Raymond LR. Generative AI at Work. NBER Working Paper No. 31161. 2023. doi:10.3386/w31161.',
      'Draup for Talent. Work Redesign Framework. Draup Insights. 2026.'
    ]
  },
  {
    slug: 'generative-ai-employee-training-workflow-redesign',
    title: '단순한 툴 사용법을 넘어 일하는 흐름을 바꾸는 생성 AI 직원 교육 디자인',
    description: '생성 AI 직원 교육의 핵심은 기능 학습이 아니라 흩어진 업무 단계를 유기적으로 연결하는 전체 워크플로우의 재설계에 있습니다.',
    category: 'AI HRD',
    date: '2026-06-18',
    readTime: '7분',
    tags: ['생성 AI 직원 교육', 'AI HRD', '업무 재설계', '워크플로우', '직무재설계', 'AX 전환', '조직학습', '랩리워크'],
    paragraphs: [
      '생성 AI 직원 교육의 핵심은 기능 학습이 아니라 흩어진 업무 단계를 유기적으로 연결하는 전체 워크플로우의 재설계에 있습니다. 개별 작업의 완벽함보다 전체 업무 흐름의 단절과 조율 비용을 줄이는 시스템적 관점이 실질적인 조직의 생산성을 결정합니다. 랩리워크는 단순한 프롬프트 실습을 넘어 현업의 맥락을 분석하고 작은 실험을 통해 조직 내에 실행 문화를 정착시킵니다.',
      '한 고객사에서 이런 장면을 봤습니다. 전국의 매장 운영을 총괄하는 현장 리더들이 모인 자리였습니다. 회사에서 유료 생성형 AI 계정을 배포했지만 실무자들은 이메일 초안 작성에만 도구를 쓰고 있었습니다. 매일 쏟아지는 수백 건의 고객 불만 분석과 매뉴얼 정비라는 진짜 핵심 업무에는 활용하지 못하고 있었지요.',
      '조직에서 말하는 진정한 생성 AI 직원 교육이란 무엇일까요? 이것은 단순히 명령어 조작법을 익히는 도구 학습을 뜻하지 않습니다. 생성 AI 직원 교육은 구성원이 자신의 직무 맥락을 깊이 이해하고 인공지능과 협업하여 기존의 일하는 방식과 업무 흐름을 근본적으로 다시 구조화하는 직무 재설계 과정을 말합니다.',
      '도구는 쥐어졌지만 갈 길을 잃은 업무 현장의 목소리',
      '이 사례는 특정 기업 한 곳의 이야기가 아니라 저희가 여러 프로젝트에서 반복해서 마주치는 익명 합성 사례입니다. 많은 경영진이 최신 기술만 도입하면 조직이 저절로 혁신될 것이라 기대합니다. 하지만 교육장에서 만난 실무자들의 고민은 완전히 달랐습니다. AI가 좋다는 것은 알겠는데 내 업무 중 정확히 어느 단계에 툴을 끼워 넣어야 할지 모르겠다는 호소였습니다.',
      '실제로 유통 서비스업 현장에서는 매일 다양한 형태의 정성 데이터가 발생합니다. 매장 방문 고객의 불만이나 현장 매니저들의 피드백 등이 결합된 복잡한 맥락의 업무입니다. 직원들은 AI에게 단발성으로 질문을 던졌다가 원론적인 답변이 돌아오면 이내 실망하고 익숙한 수작업 방식으로 돌아가곤 했습니다. 도구의 문제가 아니라 AI를 다루는 일의 구조가 잡히지 않았기 때문입니다.',
      '기능의 반복이 만드는 함정과 단절된 워크플로우의 한계',
      '제가 이 문제를 볼 때 중요하게 보는 건 개별 과업의 생산성 함정입니다. 조직 안에서 일어나는 업무는 결코 단절된 하나의 점으로 존재하지 않습니다. 질문을 던지고 답변을 얻고 이를 검증하여 다음 단계 보고서에 반영하는 연속적인 사슬 구조를 이룹니다. 이러한 교육이 실패하는 가장 큰 이유는 바로 이 사슬을 고려하지 않고 프롬프트 작성법 같은 파편화된 기술만 가르치기 때문입니다.',
      '직원들이 현장에서 겪는 진짜 보틀넥은 조율 비용에 있습니다. AI가 초안을 잡아주더라도 이를 인간이 다시 검토하고 양식을 바꾸고 다른 부서에 전달하는 과정에서 수많은 단절이 일어납니다. 시스템적 관점이 부족한 상태에서의 도구 도입은 오히려 직원들에게 AI 산출물을 검증하고 수정해야 하는 새로운 형태의 관리 노동을 부과하여 업무 피로도를 높이는 부작용을 낳기도 합니다.',
      '과업의 단편화에서 시스템적 사슬 구조로의 전환을 증명하는 연구',
      '이러한 현장 패턴은 최근 경영학 및 기술 채택 분야의 연구 흐름과도 맞닿아 있습니다. MIT 슬론 경영대학원 연구진이 발표한 2026년 연구는 생성형 AI의 가치가 단일 과업의 효율성뿐 아니라 전체 워크플로우를 어떻게 시퀀싱하고 연결하는가에 달려 있음을 설명합니다. 이 연구는 과업 사슬화라는 개념을 제시하며 인접한 과업들을 AI 친화적인 클러스터로 묶어 연속적으로 처리할 때 조율 비용이 최소화된다고 봅니다. 인간과 기계 사이의 불필요한 인수인계 검문소를 줄이는 것이 시스템 전체의 효율성을 높인다는 뜻입니다.',
      '글로벌 컨설팅 기업 맥킨지의 2025년 변화관리 보고서에서도 비슷한 흐름이 관찰됩니다. 보고서에 따르면 생성형 AI 도입 후 성과를 내는 고성과 기업들은 단순한 도구 사용법 교육에 그치지 않고 직무 프로세스 자체를 재구성하는 정형화된 교육을 제공했습니다. 특히 실무자들이 업무 흐름 내에 AI를 직접 통합시키는 훈련을 받았을 때 활용 빈도와 고부가가치 업무 집중도가 비약적으로 상승했습니다.',
      '랩리워크가 제안하는 직무 맥락 기반의 학습과 작은 실험',
      '그래서 저는 이런 고객사를 만날 때마다 도구 자체를 강조하지 않습니다. 랩리워크가 현장에서 중요하게 보는 지점은 구성원들이 매일 처리하는 일의 흐름입니다. 랩리워크는 이 지점을 단순한 일회성 강의로만 풀지 않습니다. 우리는 현장 리더들과 함께 그들의 업무 과정을 펼쳐놓고 AI가 연속해서 처리할 수 있는 사슬 구간을 발굴하는 일종의 업무 재설계 워크숍을 결합합니다.',
      '예를 들어 앞서 언급한 합성 사례의 경우 고객 피드백 데이터가 수집되면 AI가 자동으로 감정을 분류하고 연이어 카테고리별 요약을 수행하며 동시에 매장 운영 매뉴얼 매칭까지 완료하도록 흐름을 재설계했습니다. 인간은 마지막 단계에서 맥락적 판단과 최종 의사결정만 내리도록 역할을 재정의하는 것입니다. 도구보다 일의 흐름을 먼저 보고 이를 작은 실험으로 바꾸어 현업에 적용해야 비로소 변화가 정착됩니다. 랩리워크는 이처럼 기술 도입의 정체기를 겪는 조직들과 함께, 도구가 아닌 일하는 방식의 사슬을 어떻게 다시 연결할 것인가라는 근본적인 질문을 던지며 변화의 여정을 시작합니다.',
      '생성 AI 직원 교육은 언제 도입하는 것이 가장 효과적인가요?',
      '전사적으로 AI 도구 라이선스를 배포했으나 실제 업무 활용률이 정체되어 있을 때, 혹은 디지털 전환을 추진 중이지만 실무진의 변화 저항과 막연한 불안감이 높을 때 가장 필요합니다. 특히 부서별 업무 프로세스가 고착화되어 단순한 소프트웨어 도입만으로는 생산성 개선이 어려울 때 워크플로우 재설계와 결합된 교육이 강력한 돌파구가 됩니다.',
      '일반적인 프롬프트 활용 강의와 랩리워크의 교육 방식은 어떤 차이가 있나요?',
      '일반적인 강의가 범용적인 명령어 패턴이나 기능적인 사용법을 일방향으로 전달한다면 랩리워크의 교육은 고객사의 실제 현업 데이터와 도메인 맥락을 기반으로 진행됩니다. 툴의 기능을 외우는 것이 아니라 참가자들이 직접 자신의 업무 사슬을 쪼개고 AI 협업 구조로 재조립하는 실습 중심의 컨설팅형 과정을 지향합니다.'
    ],
    takeaways: [
      '생성 AI 직원 교육은 프롬프트 기능 학습보다 업무 흐름 재설계를 먼저 다뤄야 한다.',
      'AI 도입의 병목은 개별 산출물보다 검토, 전달, 조율이 끊기는 지점에서 생긴다.',
      '랩리워크는 고객사의 실제 직무 맥락을 바탕으로 AI가 이어서 처리할 수 있는 업무 사슬을 찾고 작은 실험으로 정착시킨다.'
    ],
    sources: [
      'Mayer H, Yee L, Chui M, Roberts R. Reconfiguring work: Change management in the age of gen AI. McKinsey & Company. 2025.',
      'Demirer M, Horton JJ, Immorlica N, Lucier B, Shahidi P. Chaining Tasks, Redefining Work: A Theory of AI Automation. arXiv. 2026. arXiv:2606.15960.'
    ]
  },
  {
    slug: 'ai-work-redesign-after-generative-ai',
    title: 'AI 도입은 왜 교육보다 ‘일의 재설계’가 먼저인가: 2024년 이후 논문들이 말하는 조직 변화의 조건',
    description: '2024년 이후 OpenAlex에서 확인한 AI·HRD·조직학습 관련 논문들은 공통적으로 말한다. AI 도입의 핵심은 도구 사용법 교육이 아니라, 업무 맥락과 역할, 심리적 안전감, 리더십, 거버넌스를 함께 재설계하는 일이다.',
    category: 'AI HRD',
    date: '2026-06-05',
    readTime: '8분',
    tags: ['AI HRD', '생성형 AI', '직무재설계', '조직학습', '심리적 안전감', 'AI 리터러시', '리더십', '변화관리'],
    paragraphs: [
      '생성형 AI 교육을 요청하는 조직에서 가장 자주 나오는 질문은 “우리 직원들이 어떤 도구를 배워야 할까요?”이다. 하지만 2024년 이후 발표된 AI·HRD·조직학습 연구들을 보면, 더 중요한 질문은 따로 있다. “우리 조직은 AI가 들어온 뒤 일을 어떻게 다시 설계할 것인가?”라는 질문이다.',
      'OpenAlex API로 2024년 이후 발표된 AI와 HRD, 조직학습, 직무 변화 관련 논문을 살펴보면 흐름은 꽤 선명하다. AI는 단순히 업무 속도를 높이는 도구가 아니다. 채용, 성과관리, 코칭, 리더십, 학습, 심리적 안전감, 조직 정의감까지 건드리는 변화 요인이다. 그래서 AI 도입을 교육 프로그램 하나로 처리하면 현장에서는 금방 한계가 드러난다. 사람들은 사용법은 배우지만, 언제 써야 하는지, 어떤 결과를 믿어야 하는지, 내 역할이 어떻게 달라지는지는 여전히 모른다.',
      'Frontiers in Psychology에 발표된 2024년 스코핑 리뷰는 AI가 HR 활동에 미치는 영향을 다섯 가지로 정리한다. 업무 자동화, HR 데이터 활용 최적화, 인간 역량의 증강, 업무 맥락의 재설계, 그리고 일의 사회적·관계적 측면의 변화다. 여기서 중요한 표현은 “업무 맥락의 재설계”다. AI가 들어오면 HR은 단순히 기존 업무를 빠르게 처리하는 것이 아니라, 누가 판단하고, 누가 검토하며, 어떤 기준으로 공정성을 확인할지 다시 정해야 한다.',
      '이 관점에서 AI HRD 교육은 프롬프트 작성법만 가르치는 방식으로는 부족하다. 구성원은 AI에게 지시하는 법뿐 아니라, AI가 만든 결과를 검토하는 법, 자신의 직무에서 자동화 가능한 일과 사람이 책임져야 할 일을 구분하는 법, 그리고 AI 활용 과정에서 발생하는 편향과 오류를 조직적으로 다루는 법을 배워야 한다.',
      '제조·린 조직을 대상으로 한 2024년 연구도 비슷한 시사점을 준다. 연구는 AI가 직원 몰입에 어떤 영향을 미치는지 살펴보며, AI 도입이 현장의 참여와 태도에 직접 영향을 줄 수 있음을 보여준다. 린 조직에서 성과는 프로세스만으로 나오지 않는다. 구성원이 개선 활동에 참여하고, 자신의 일이 더 나아지고 있다고 느낄 때 성과가 난다. AI도 마찬가지다. 구성원이 AI를 “내 일을 감시하거나 대체하는 시스템”으로 느끼면 몰입은 떨어지고, “내 판단과 개선 활동을 돕는 도구”로 경험하면 AI는 참여를 높이는 촉매가 될 수 있다.',
      'AI 코칭 관련 연구들은 HRD에 더 직접적인 질문을 던진다. 2024년 Human Resource Development International에 실린 연구는 전 세계 비즈니스 코치 436명을 대상으로 AI 코칭에 대한 태도와 위협 인식을 분석했다. AI는 시간과 비용 측면에서 새로운 가능성을 열지만, 동시에 전문직 종사자에게 위협감과 방어적 반응을 불러올 수 있다. 또 다른 2024년 논문은 디지털·AI 코칭의 윤리 이슈를 다루며, 코치 훈련과 슈퍼비전, 윤리 역량, 인간 코치와 AI의 통합적 접근 필요성을 강조한다.',
      '이 연구들이 말하는 바는 분명하다. AI는 사람의 전문성을 단순 대체하는 방식으로 들어오면 저항을 만든다. 그러나 전문가의 판단과 관계 형성을 보완하는 방식으로 설계되면 새로운 역할을 만든다. HRD가 해야 할 일은 “AI 코치가 사람 코치를 대체할까?”를 묻는 것이 아니라, “AI가 들어온 코칭 환경에서 인간 코치는 어떤 고유한 가치를 더 선명하게 가져가야 하는가?”를 묻는 것이다.',
      '2025년 한국 직장인을 대상으로 한 AI 도입과 심리적 안전감 연구는 더 날카로운 경고를 준다. 연구는 조직의 AI 도입이 심리적 안전감에 부정적 영향을 줄 수 있고, 이것이 직원 우울 수준과 연결될 수 있음을 분석했다. 동시에 윤리적 리더십이 이 관계를 조절하는 요인으로 제시된다. 즉 AI 도입은 기술 프로젝트가 아니라 리더십 프로젝트다. 구성원이 “실수해도 말할 수 있다”, “AI 결과에 의문을 제기해도 된다”, “내 역할 변화에 대해 이야기할 수 있다”고 느끼지 못하면 AI 도입은 생산성보다 불안을 먼저 키울 수 있다.',
      '그래서 AI 시대의 리더십은 도구를 많이 쓰라고 독려하는 리더십이 아니다. 학습 지향적 리더십에 가까워져야 한다. 2024년 Human Resource Development Review의 통합 리뷰는 조직 내 학습을 촉진하는 리더십을 직접 행동과 간접 행동으로 나눈다. 직접 행동은 지원, 교육, 요구, 역할 모델링이다. 간접 행동은 학습 분위기 조성, 업무 조직 설계, 학습 자원 확보, 지식 공유 촉진이다. AI 도입에도 이 구조가 그대로 적용된다. 리더는 AI 사용을 지시하는 사람이 아니라, AI와 함께 배우는 환경을 설계하는 사람이어야 한다.',
      '결국 2024년 이후 논문들이 함께 가리키는 결론은 하나다. AI 도입의 성공은 모델 성능보다 조직의 재설계 역량에 달려 있다. 어떤 일을 자동화할지, 어떤 판단은 사람이 맡을지, 어떤 결과는 검토해야 할지, 어떤 불안을 공개적으로 다룰지, 어떤 리더십 행동이 학습을 촉진할지를 함께 정해야 한다.',
      '랩리워크 관점에서 AI HRD 교육은 세 단계로 설계될 필요가 있다. 첫째, AI 리터러시다. 구성원이 생성형 AI의 가능성과 한계를 이해하고, 결과물을 비판적으로 검토할 수 있어야 한다. 둘째, 직무 재설계다. 각자의 업무를 과업, 관계, 판단의 단위로 나누고 AI와 사람이 함께 일할 흐름을 다시 그려야 한다. 셋째, 조직 변화관리다. 심리적 안전감, 윤리 기준, 리더의 역할 모델링, 데이터 거버넌스를 함께 설계해야 한다.',
      'AI를 잘 쓰는 조직은 도구를 많이 쓰는 조직이 아니다. AI가 들어온 뒤에도 구성원이 더 잘 배우고, 더 명확하게 판단하고, 더 안전하게 질문할 수 있는 조직이다. 기술은 일을 바꾸지만, 그 변화가 성과가 되게 만드는 것은 결국 조직의 학습 능력이다.'
    ],
    images: [
      {
        afterParagraph: 2,
        src: 'https://images.pexels.com/photos/34774358/pexels-photo-34774358.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '노트북을 보며 함께 일하는 팀',
        caption: 'AI 도입은 개인의 도구 활용보다 팀의 협업 방식 변화와 더 깊게 연결된다. 이미지: Pexels / Matheus Bertelli'
      },
      {
        afterParagraph: 7,
        src: 'https://images.pexels.com/photos/17737193/pexels-photo-17737193.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: '사무실에서 노트북을 보며 논의하는 동료',
        caption: 'AI가 들어온 업무 환경에서는 검토, 판단, 역할 분담을 함께 설계해야 한다. 이미지: Pexels / Walls.io'
      }
    ],
    takeaways: [
      '2024년 이후 연구들은 AI 도입을 업무 자동화보다 업무 맥락 재설계의 문제로 본다.',
      'AI HRD 교육은 프롬프트 교육을 넘어 검토, 판단, 윤리, 역할 재정의를 포함해야 한다.',
      'AI 도입은 심리적 안전감과 리더십의 영향을 크게 받는다.',
      'HRD의 역할은 AI 사용법 전달자가 아니라, AI와 함께 일하는 방식을 설계하는 변화관리자다.'
    ],
    sources: [
      'OpenAlex API. Search query: generative AI organizational learning workplace HRD. Filter: from_publication_date:2024-01-01. Retrieved 2026-06-05.',
      'Budhwar P, Chowdhury S, Wood G, Aguinis H, Bamber GJ, Beltran JR, et al. The effects of artificial intelligence on human resource activities and the roles of the human resource triad: opportunities and challenges. Frontiers in Psychology. 2024. doi:10.3389/fpsyg.2024.1360401. OpenAlex cited by 54.',
      'Tortorella GL, Powell D, Hines P, Vergara A, Tlapa D, Vassolo RS. How does artificial intelligence impact employees’ engagement in lean organisations? International Journal of Production Research. 2024. doi:10.1080/00207543.2024.2368698. OpenAlex cited by 58.',
      'Transformative AI in human resource management: enhancing workforce planning with topic modeling. Cogent Business & Management. 2024. doi:10.1080/23311975.2024.2432550. OpenAlex cited by 53.',
      'The coach bots are coming: exploring global coaches’ attitudes and responses to the threat of AI coaching. Human Resource Development International. 2024. doi:10.1080/13678868.2024.2375934. OpenAlex cited by 30.',
      'Ethics in digital and AI coaching. Human Resource Development International. 2024. doi:10.1080/13678868.2024.2315928. OpenAlex cited by 22.',
      'Learning-Oriented Leadership in Organizations: An Integrative Review of Qualitative Studies. Human Resource Development Review. 2024. doi:10.1177/15344843241239723. OpenAlex cited by 24.',
      'The dark side of artificial intelligence adoption: linking artificial intelligence adoption to employee depression via psychological safety and ethical leadership. Humanities and Social Sciences Communications. 2025. doi:10.1057/s41599-025-05040-2. OpenAlex cited by 13.'
    ]
  },
  {
    slug: 'organizational-culture-change-covid-genai',
    title: '조직문화의 변화: 코로나19와 생성AI 이후, 일하는 방식은 어떻게 다시 설계되는가',
    description: '코로나19는 조직문화의 중심을 출근과 통제에서 회복탄력성, 심리적 안전감, 원격협업으로 옮겼고, 생성AI는 다시 판단, 학습, 거버넌스의 문화를 요구하고 있습니다. PubMed 등재 논문과 Europe PMC 인용수 데이터를 바탕으로 조직문화 변화의 다음 과제를 정리합니다.',
    category: '조직문화',
    date: '2026-05-28',
    readTime: '8분',
    tags: ['조직문화', '조직변화', '코로나19', '생성AI', '원격근무', '심리적 안전감', '번아웃', 'AI 거버넌스', 'HRD', '변화관리'],
    paragraphs: [
      '조직문화는 어느 날 갑자기 바뀌지 않는다. 보통은 위기가 먼저 오고, 일하는 방식이 흔들리고, 그 뒤에 사람들이 “우리 조직은 무엇을 정상으로 볼 것인가”를 다시 묻기 시작한다. 코로나19는 그 질문을 전 세계 조직에 동시에 던졌다. 출근, 대면회의, 상사의 관찰, 같은 공간에 있다는 감각이 조직문화의 기본값이었지만 팬데믹은 이 기본값을 깨뜨렸다. 원격근무와 감염관리, 위기 커뮤니케이션, 구성원 소진 관리가 조직문화의 핵심 의제로 올라왔다.',
      '이번 글은 2012년 이후 PubMed에 등재된 논문 중 Europe PMC 기준 인용수 50회 이상인 연구를 중심으로 작성했다. 단순히 인용수가 높은 오래된 논문만 따르지 않기 위해 최근 논문에 가중치를 두었다. 그래서 코로나19 이후의 조직 회복탄력성, 원격근무, 번아웃, 그리고 2023년 이후 생성AI 도입과 거버넌스 연구를 함께 보았다. 결론은 분명하다. 조직문화의 변화는 “복지 제도 하나를 추가하는 일”도, “AI 도구 하나를 배포하는 일”도 아니다. 조직이 불확실성을 다루는 방식을 다시 설계하는 일이다.',
      '팬데믹 초기의 핵심은 순응과 실행이었다. Houghton 외(2020)의 Cochrane 리뷰는 호흡기 감염병 상황에서 의료진이 감염예방지침을 따르는 데 영향을 주는 요인을 정리했다. 지침의 명확성, 교육, 물리적 자원, 리더십, 팀 내 의사소통이 모두 중요했다. 이 연구가 조직문화에 주는 메시지는 간단하다. 위기 상황에서 문화는 슬로건이 아니라 실행 조건으로 드러난다. 구성원이 “해야 한다”는 말을 듣는 것만으로는 움직이지 않는다. 일할 수 있는 자원, 명확한 기준, 서로 확인하는 팀 루틴이 있어야 한다.',
      '동시에 조직문화는 구성원의 정서적 안전망을 요구받기 시작했다. Wu 외(2020)는 팬데믹 상황에서 동료지원(peer support)과 위기 커뮤니케이션이 기관의 회복탄력성을 높이는 핵심 전략이라고 보았다. 이는 조직문화가 더 이상 성과 압박만으로 유지될 수 없다는 뜻이다. 위기 속에서 사람들은 정보보다 먼저 신뢰를 찾고, 지침보다 먼저 “이 조직이 나를 보호하려 하는가”를 확인한다. 리더의 메시지, 동료 간 지원, 빠른 피드백 구조가 문화의 실체가 된다.',
      '원격근무는 코로나19가 만든 임시방편처럼 보였지만, 사실 더 오래된 연구 축적 위에 있었다. Allen 외(2015)는 telecommuting 연구를 종합하며 원격근무가 성과와 직무만족에 긍정적일 수 있지만, 고립감과 경계관리 문제를 함께 만든다고 정리했다. 팬데믹 이후 조직문화의 질문은 “원격근무를 허용할 것인가”에서 “어떤 일을 언제 함께 해야 하는가”로 바뀌었다. 좋은 문화는 사무실 복귀율이 아니라 협업의 리듬을 설계한다. 집중이 필요한 일, 동시성이 필요한 일, 관계 회복이 필요한 일을 구분해야 한다.',
      '이 변화는 번아웃과 유지(retention)의 문제로 이어졌다. Cohen 외(2023)는 간호사, 의사, 보건전문직의 웰빙과 번아웃을 낮추는 직장 개입을 검토했고, de Vries 외(2023)는 병원에서 인력 유지에 영향을 주는 요인을 체계적으로 정리했다. 두 연구가 만나는 지점은 명확하다. 조직문화는 “좋은 분위기”가 아니라 사람이 계속 일할 수 있게 만드는 시스템이다. 업무량, 리더십, 인정, 성장 기회, 심리적 안전감이 연결될 때 구성원은 남는다.',
      '그리고 생성AI가 등장했다. 팬데믹이 일하는 장소와 관계의 문화를 흔들었다면, 생성AI는 판단과 학습의 문화를 흔든다. Thirunavukarasu 외(2023)는 대규모언어모델이 의료 지식, 문서화, 교육, 의사결정 보조에 미치는 가능성과 위험을 폭넓게 정리했다. Sallam(2023)의 체계적 리뷰 역시 ChatGPT가 교육, 연구, 실무에 기회를 주지만 정확성, 편향, 윤리, 책임성 문제가 동시에 따라온다고 보았다. 이제 조직문화의 핵심 질문은 “AI를 쓰게 할 것인가”가 아니라 “어떤 판단은 사람이 책임지고, 어떤 작업은 AI와 함께 할 것인가”가 된다.',
      'AI 도입은 기술보다 구현의 문제다. Petersson 외(2022)는 스웨덴 의료 리더 인터뷰를 통해 AI 구현의 장벽을 분석했다. 데이터 품질, 역량 부족, 책임 소재, 조직 내 신뢰, 기존 업무흐름과의 충돌이 반복적으로 등장했다. Reddy(2024)는 생성AI 도입에도 구현과학 기반의 단계적 도입, 거버넌스, 지속가능한 확산 경로가 필요하다고 주장했다. 즉, AI가 조직문화에 들어오는 순간 HRD와 OD의 역할은 더 커진다. 교육은 사용법 안내가 아니라 검증, 책임, 협업 규칙을 만드는 과정이 된다.',
      '앞으로의 조직문화는 세 가지 능력으로 평가될 것이다. 첫째, 위기 속에서도 구성원이 신뢰할 수 있는 커뮤니케이션과 지원 체계를 갖추는 능력. 둘째, 원격·하이브리드 환경에서 일의 리듬과 관계의 리듬을 분리해 설계하는 능력. 셋째, 생성AI를 무조건 금지하거나 무조건 장려하지 않고, 비판적으로 활용하며 책임 있게 정착시키는 능력이다.',
      '조직문화의 변화는 결국 “함께 일하는 방식의 재계약”이다. 코로나19는 우리가 같은 공간에 있지 않아도 조직이 유지될 수 있음을 보여주었다. 생성AI는 같은 방식으로 일하지 않아도 성과를 만들 수 있음을 보여주고 있다. 남은 과제는 기술이 아니라 문화다. 구성원이 불확실한 도구와 변화 속에서도 신뢰하고, 배우고, 판단하고, 책임질 수 있는 환경을 만드는 것. 그것이 코로나19와 생성AI 이후 조직문화의 핵심 과제다.'
    ],
    takeaways: [
      '코로나19 이후 조직문화는 출근 중심의 통제 문화에서 회복탄력성, 신뢰, 심리적 안전감, 원격협업 설계로 이동했다.',
      '생성AI는 조직문화의 초점을 도구 사용에서 판단, 책임, 검증, 거버넌스, 지속학습 문화로 확장시킨다.',
      '앞으로의 HRD와 OD는 교육 프로그램이 아니라 “함께 일하는 방식의 재계약”을 설계해야 한다.'
    ],
    sources: [
      'Thirunavukarasu AJ, et al. Large language models in medicine. Nature Medicine. 2023;29:1930-1940. doi:10.1038/s41591-023-02448-8. PMID: 37460753. Europe PMC cited by 1473.',
      'Sallam M. ChatGPT Utility in Healthcare Education, Research, and Practice: Systematic Review on the Promising Perspectives and Valid Concerns. Healthcare (Basel). 2023;11(6):887. doi:10.3390/healthcare11060887. PMID: 36981544. Europe PMC cited by 1173.',
      'Houghton C, et al. Barriers and facilitators to healthcare workers adherence with infection prevention and control guidelines for respiratory infectious diseases: a rapid qualitative evidence synthesis. Cochrane Database Syst Rev. 2020;4:CD013582. doi:10.1002/14651858.CD013582. PMID: 32315451. Europe PMC cited by 443.',
      'Allen TD, Golden TD, Shockley KM. How Effective Is Telecommuting? Assessing the Status of Our Scientific Findings. Psychol Sci Public Interest. 2015;16(2):40-68. doi:10.1177/1529100615593273. PMID: 26403188. Europe PMC cited by 256.',
      'Cohen C, et al. Workplace interventions to improve well-being and reduce burnout for nurses, physicians and allied healthcare professionals: a systematic review. BMJ Open. 2023;13:e071203. doi:10.1136/bmjopen-2022-071203. PMID: 37385740. Europe PMC cited by 197.',
      'Petersson L, et al. Challenges to implementing artificial intelligence in healthcare: a qualitative interview study with healthcare leaders in Sweden. BMC Health Serv Res. 2022;22:850. doi:10.1186/s12913-022-08215-8. PMID: 35778736. Europe PMC cited by 179.',
      'Reddy S. Generative AI in healthcare: an implementation science informed translational path on application, integration and governance. Implementation Science. 2024;19:27. doi:10.1186/s13012-024-01357-9. PMID: 38491544. Europe PMC cited by 147.',
      'de Vries N, et al. The Race to Retain Healthcare Workers: A Systematic Review on Factors that Impact Retention of Nurses and Physicians in Hospitals. Inquiry. 2023;60:469580231159318. doi:10.1177/00469580231159318. PMID: 36912131. Europe PMC cited by 142.',
      'Wu AW, Connors C, Everly GS Jr. COVID-19: Peer Support and Crisis Communication Strategies to Promote Institutional Resilience. Ann Intern Med. 2020;172(12):822-823. doi:10.7326/M20-1236. PMID: 32251512. Europe PMC cited by 122.',
      'Gómez-Salgado J, et al. Work engagement and psychological distress of health professionals during the COVID-19 pandemic. J Nurs Manag. 2021;29(5):1016-1025. PMID: 33400325. Europe PMC cited by 55.'
    ]
  },
  {
    slug: 'genai-organization-change-evidence-based',
    title: '생성AI는 조직을 어떻게 바꾸는가: 논문이 말하는 도입 이후의 변화 설계',
    description: 'ChatGPT 이후, 조직은 AI를 도입할 것인가가 아니라 어떻게 정착시킬 것인가를 고민하는 단계로 넘어왔습니다. 최신 연구들은 생성AI의 성과가 모델 성능보다 조직의 변화관리 역량에서 결정된다고 말합니다.',
    category: 'AI HRD',
    date: '2026-05-27',
    readTime: '7분',
    tags: ['생성AI', 'ChatGPT', '조직변화', '변화관리', 'AI HRD', '직무재설계', '구현과학', '조직개발', '디지털전환', 'AI리터러시'],
    paragraphs: [
      '한 의료기관의 사례에서 출발해보자. ChatGPT-4에 의사-환자 대화 녹취를 입력해 SOAP 형식의 진료기록을 자동 생성한 연구(Kernberg et al., 2024)는 평균 23.6건의 오류를 보고했다. 그중 86%가 누락(omission)이었다. 흥미로운 점은 결론이다. 연구진은 AI 도입이 문서 작성 부담을 줄일 가능성은 분명하지만, 기존 워크플로에 매끄럽게 통합되어야 하며 임상가의 검토 단계가 반드시 설계되어야 한다고 밝혔다. 즉, 기술 자체의 정확도보다 조직이 어떻게 검증과 교정 절차를 끼워 넣느냐가 성과를 가른다는 것이다. 이는 생성AI 시대 조직변화의 첫 번째 원칙을 드러낸다. 도구는 워크플로 안에 끼워질 때 비로소 가치를 만든다.',
      '조직 단위에서의 변화는 더 구조적이다. Reddy(2024)는 Implementation Science에 발표한 논문에서 생성AI를 의료조직에 도입하려면 기술수용모델(TAM)과 NASSS(Non-Adoption, Abandonment, Scale-up, Spread and Sustainability) 같은 구현과학(implementation science) 프레임이 필수라고 주장했다. 핵심 메시지는 분명하다. 기술적 역량만으로 복잡한 조직 생태계를 하루아침에 바꿀 수 없으며, 구현과학에 기반한 구조화된 도입 프로그램이 반드시 필요하다는 것이다. 다시 말해, 파일럿-확산-지속의 단계적 변화관리, 이해관계자 참여 설계, 책임 거버넌스가 없이는 도입은 실패하거나 표류한다. 이는 한국 HRD가 지금까지 AI 리터러시 교육 한 줄로 처리해온 영역을 훨씬 넘는 과제다.',
      '조직 내 직무 구조도 재편된다. Bhuyan 외(2025)는 생성AI가 임상 영역뿐 아니라 비임상 행정, 즉 의료문서, 청구·수가관리, 홍보, 교육의 효율을 동시에 끌어올린다고 보고했다. 핵심 결과는 두 가지다. 첫째, 행정 업무 자동화가 임상가 번아웃을 줄여 직접 환자 케어 시간을 확보한다. 둘째, 학습·연구·운영이 지속학습형(continuous learning) 구조로 전환된다. 이 변화는 HR 관점에서 단순한 생산성 향상이 아니라 직무 재설계(job redesign)의 신호다. 반복 행정업무가 줄어든 자리에는 검토·판단·소통 역량을 요구하는 직무가 들어선다. 인사부서는 KSA(지식·기술·태도) 정의를 다시 써야 한다.',
      '조직 통합 관점에서 가장 자주 인용되는 로드맵은 Yu 외(2023)의 연구다. 저자들은 생성AI 도입이 IT 부서만의 과제가 아님을 강조하며, 이해관계자가 함께 설계하는 공동 디자인(co-design) 프로세스를 핵심 원칙으로 제시한다. 임상가, 사용자, 정책담당자, 데이터 거버넌스 담당자가 같은 테이블에 앉지 않으면 RLHF·프롬프트 전략·평가체계 같은 기술 의사결정이 현장과 어긋난다는 것이다. HRD 언어로 옮기면 이렇다. AI는 OD(조직개발) 과제이지, IT 과제가 아니다.',
      '거시적 흐름은 Wang 외(2023)가 Nature에 발표한 리뷰가 가장 명확하게 짚었다. 인용수 500회를 넘긴 이 논문은 자기지도학습과 기하학적 딥러닝, 생성모델이 가설 생성-실험 설계-데이터 해석의 전 과정에 침투하고 있음을 보여주며, AI 도구의 개발자와 사용자 모두 언제 그 접근이 개선되어야 하는지 이해할 역량이 필요하다고 강조했다. 이는 조직 구성원이 AI를 맹신하지도, 회피하지도 않게 만드는 비판적 활용 역량(critical AI competency)의 중요성을 의미한다. 이 역량이 빠진 조직에서는 AI 도입이 곧 의사결정 품질 저하로 직결된다.',
      '마지막으로 Liu 외(2023)가 JAMA에 보고한 임상 활용 연구는 ChatGPT가 의사결정 보조 역할은 잘 수행하지만, 단독 판단자로는 신뢰할 수 없다는 점을 명확히 했다. 이 결론은 모든 산업에 그대로 적용된다. 생성AI는 대체(replacement)가 아니라 증강(augmentation) 도구다. HRD의 메시지도 여기서 출발해야 한다. 두려움이 아닌 협업, 자동화가 아닌 증강, 도입이 아닌 정착.',
      '조직은 이미 변화의 중심에 있다. 질문은 더 이상 AI를 쓸 것인가가 아니다. 우리 조직은 AI를 정착시킬 변화 역량을 갖추고 있는가이다.'
    ],
    takeaways: [
      'AI 도입 성과는 모델 성능이 아니라 조직의 변화관리·구현과학 역량이 결정한다.',
      '생성AI는 임상·행정 워크플로를 동시에 재편하며, 직무 재설계와 KSA 재정의를 요구한다.',
      '도입은 IT 과제가 아니라 OD(조직개발) 과제다. 공동 디자인과 비판적 활용 역량 없이는 정착하지 않는다.'
    ],
    sources: [
      'Wang H, et al. Scientific discovery in the age of artificial intelligence. Nature. 2023;620(7972):47-60. doi:10.1038/s41586-023-06221-2. PMID: 37532811.',
      'Reddy S. Generative AI in healthcare: an implementation science informed translational path on application, integration and governance. Implementation Science. 2024;19(1):27. doi:10.1186/s13012-024-01357-9. PMID: 38491544.',
      'Yu P, Xu H, Hu X, Deng C. Leveraging Generative AI and Large Language Models: A Comprehensive Roadmap for Healthcare Integration. Healthcare (Basel). 2023;11(20):2776. doi:10.3390/healthcare11202776. PMID: 37893850.',
      'Liu J, et al. Utility of ChatGPT in Clinical Practice. J Med Internet Res. 2023;25:e48568. PMID: 37379067.',
      'Kernberg A, Gold JA, Mohan V. Using ChatGPT-4 to Create Structured Medical Notes From Audio Recordings of Physician-Patient Encounters: Comparative Study. J Med Internet Res. 2024;26:e54419. doi:10.2196/54419. PMID: 38648636.',
      'Bhuyan SS, et al. Generative Artificial Intelligence Use in Healthcare: Opportunities for Clinical Excellence and Administrative Efficiency. J Med Syst. 2025;49(1):10. doi:10.1007/s10916-024-02136-1. PMID: 39820845.'
    ]
  },
  {
    slug: 'ai-hrd-training',
    title: 'AI 시대의 HRD 교육, 무엇이 달라져야 할까',
    description: '생성형 AI 확산 이후 HRD 교육은 도구 사용법을 알려주는 단기 교육을 넘어, 구성원이 실제 업무 방식을 재설계하도록 돕는 변화관리 프로그램이 되어야 합니다.',
    category: 'AI HRD',
    date: '2026-05-27',
    readTime: '4분',
    tags: ['AI HRD 교육', '생성형 AI 교육', 'AX 전환', '조직문화'],
    paragraphs: [
      '많은 조직이 생성형 AI 교육을 시작했지만, 교육 이후 업무 방식이 실제로 바뀌지 않는 경우가 많습니다. 이유는 간단합니다. AI 도구 사용법만 익히는 교육은 구성원의 일하는 방식, 의사결정 방식, 협업 문화를 바꾸기 어렵기 때문입니다.',
      'AI 시대의 HRD 교육은 프롬프트 작성법에서 끝나면 안 됩니다. 구성원이 자신의 업무를 다시 정의하고, 반복 업무와 고부가가치 업무를 구분하며, AI를 동료처럼 활용하는 실험을 할 수 있어야 합니다. 이 과정에서 필요한 것은 기술 설명보다 업무 맥락에 맞춘 설계입니다.',
      '랩리워크는 AI 활용 교육을 조직문화와 직무 재설계 관점에서 다룹니다. 구성원의 불안과 저항을 낮추고, 작은 성공 경험을 만들며, 실제 업무 산출물로 이어지는 프로그램을 설계합니다. AI를 배우는 것이 아니라 AI와 함께 일하는 방식을 익히게 하는 것이 핵심입니다.',
      '결국 좋은 AI HRD 교육은 구성원이 “무엇을 자동화할까”보다 “나는 어떤 일에 더 집중해야 할까”를 묻게 만듭니다. 이 질문이 생길 때 AI 교육은 단순한 스킬 교육을 넘어 조직의 성과와 몰입을 높이는 변화의 출발점이 됩니다.'
    ],
    takeaways: [
      'AI 교육은 도구 사용법보다 업무 재설계와 연결되어야 합니다.',
      '구성원의 심리적 불안과 저항을 다루는 변화관리 설계가 필요합니다.',
      '실제 업무 산출물과 작은 성공 경험이 AI 활용 확산의 핵심입니다.'
    ]
  }
];

export const FIELD_NOTE_CATEGORIES = [
  {
    name: '강의 현장',
    description: '생성형 AI, 조직문화, 리더십, 잡 크래프팅 교육이 실제 현장에서 어떻게 진행되는지 기록합니다.'
  },
  {
    name: '학회·논문 발표',
    description: '학술대회 발표, 논문 발표, 연구 기반 인사이트 공유 활동을 정리합니다.'
  },
  {
    name: '기업 워크숍',
    description: '기업과 기관의 문제를 다룬 워크숍, 퍼실리테이션, 변화관리 세션의 현장 기록입니다.'
  },
  {
    name: '교육 운영 사례',
    description: '교육 과정 설계, 운영 방식, 참여자 반응, 후속 적용 과정을 사례 중심으로 남깁니다.'
  }
];

export const FIELD_NOTE_POSTS: FieldNotePost[] = [
  {
    slug: 'dongbu-women-2026-ax-training-award-review',
    title: '서울특별시동부여성발전센터 운영평가 S등급과 함께한 1년: 랩리워크 AX 직무교육 2개 과정 회고',
    description: '2026년 서울특별시동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 최고의 강의상(우수상)을 수상했습니다. 1·2과정 총 580시간 AX 직무교육 성과와 서울시 S등급·전국 상위 10% A등급을 거둔 센터의 운영 생태계를 기록합니다.',
    category: '교육 운영 사례',
    date: '2026-12-23',
    location: '서울특별시동부여성발전센터',
    tags: ['AX 직무교육', '서울특별시동부여성발전센터', 'AI 데이터 기반 서비스 기획자', '교육 운영 사례'],
    applicationGuide: '서울특별시동부여성발전센터(동부여성경력온센터)의 2026년 기관 성과 공지와 향후 AX·데이터·취업 교육과정 모집 안내는 공식 홈페이지에서 확인하실 수 있습니다.',
    link: {
      label: '서울특별시동부여성발전센터 공식 홈페이지 보기',
      href: 'https://dongbu.seoulcareerup.or.kr/'
    },
    sections: [
      {
        heading: '최고의 강의상 수상과 현장형 AX 직무교육의 출발점',
        paragraphs: [
          '2026년 12월 23일 서울특별시동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 올해 두 개 장기 AX 과정을 대표해 최고의 강의상(우수상)을 수상했습니다. 총 580시간으로 운영한 1·2과정은 2과정 전원 100% 수료와 서울시 빅데이터 활용 경진대회 창업부문 대상 등 현장 결과로 이어졌습니다. 서울시 운영평가 S등급, 전국 경력온센터 상위 10% A등급, 코칭문화 확산 우수기관상을 거둔 동부여성발전센터의 성과와 AX 직무교육 설계 원리를 정리합니다.',
          '2026년 12월 23일 오전, 서울특별시동부여성발전센터 2층 대강당에서 열린 성과보고 및 송년행사 동부와 함께하는 여정, 모두가 빛나는 순간 자리에서 반가운 소식이 전해졌습니다. 올해 두 개의 장기 AI·데이터 교육과정을 이끈 랩리워크 윤지연 파트너가 대표로 최고의 강의상, 상장명 우수상(제2026-015호)을 받았습니다. 상장에는 직업교육훈련과정 활성화와 교육생 만족도 향상에 기여한 공로가 담겼습니다.',
          '현장형 AX 직무교육이란 생성형 AI 도구 기능을 단편적으로 익히는 데 그치지 않고, 학습자의 기존 직무 경험과 데이터 분석, 문제 정의, 포트폴리오 산출까지 한 흐름으로 잇는 전환 교육을 말합니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-02-stage-screen.webp',
          alt: '2026년 서울특별시동부여성발전센터 성과보고회에서 최고의 강의상 시상 무대에 오른 랩리워크 윤지연 파트너 모습',
          caption: '2026년 12월 23일 동부여성발전센터 성과보고 및 송년행사 최고의 강의상 시상 현장',
          fit: 'contain'
        }
      },
      {
        heading: '총 580시간의 두 과정, 현장에서 확인한 결과',
        paragraphs: [
          '2026년 랩리워크는 서울특별시동부여성발전센터에서 성평등가족부와 서울시가 지원한 두 개의 장기 국비 과정을 연속 운영했습니다. 3월 27일부터 7월 16일까지 열린 1과정 AX융합 데이터 기반 기획자는 총 300시간 규모로, 전체의 약 33%를 산업 데이터 활용 프로젝트 기반 학습으로 편성했습니다. 5월 29일부터 9월 8일까지 진행된 2과정 AI 데이터 기반 서비스 기획자는 비전공과 경력 전환 학습자에 맞춘 280시간 실무 과정이었습니다.',
          '두 과정은 AI 리터러시와 업무자동화 실습에서 출발해 공공·오픈 API 데이터 수집, 전처리, 파워 BI 시각화, 파이썬 정형·비정형 분석, AI 예측, 데이터 드리븐 디자인씽킹, 기획서와 발표, 취업 모의면접까지 하나로 이어졌습니다. 랩리워크 윤지연 파트너와 김기현 파트너, 데이터 예측 모듈을 맡은 이창현 박사, 분야별 실무 강사진이 전 과정을 함께 설계했습니다.',
          '결과는 대외 무대와 수료식에서 확인됐습니다. 1과정 교육생들은 2026 서울시 빅데이터 활용 경진대회 창업부문 대상과 2026 청년 블루푸드테크 아이템 경진대회 최우수상을 받았습니다. 2과정은 15주 280시간의 빡빡한 일정에도 교육생 전원 100% 수료로 마무리됐습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-03-award-moment.webp',
          alt: '2026년 동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 우수상 상장과 꽃다발을 전달받는 모습',
          caption: '1·2과정 총 580시간 운영 강사진을 대표해 우수상 상장과 꽃다발을 수상하는 랩리워크 윤지연 파트너',
          fit: 'contain'
        }
      },
      {
        heading: '서울시 S등급과 전국 상위 10% A등급, 센터의 운영 생태계',
        paragraphs: [
          '이번 수상은 강사진만의 노력으로 얻은 결과가 아닙니다. 교육기관이 탄탄한 운영 생태계를 갖췄을 때 장기 과정의 성과도 살아납니다. 서울특별시동부여성발전센터는 2026년 서울시 여성인력개발기관 운영평가 최고 등급인 S등급(최우수기관)을 달성했습니다. 또한 2026년 12월 1일 새 이름으로 출범한 동부여성경력온센터(구 동부새일센터)는 2026년(2025년 실적) 전국 경력온센터 사업평가에서 일반형 132개소 중 상위 10%인 14개소에만 주어지는 최우수 A등급을 받았습니다.',
          '여기에 한국코치협회 주관 제23회 대한민국 코칭컨페스티벌에서 2026 코칭문화 확산 우수기관상을 수상했고, 9월 광진구청 양성평등 유공자 단체상 표창도 받았습니다. 대학·IT 기업 3자 취업연계 협약과 입학 전 집단상담, 이력서·면접 코칭, 수료 후 사후관리가 촘촘히 맞물렸기에 교육생도 흔들리지 않고 끝까지 완주할 수 있었습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-01-program.webp',
          alt: '2026년 12월 23일 동부여성발전센터 성과보고 및 송년행사 현수막과 프로그램 안내 티켓',
          caption: '동부와 함께하는 여정, 모두가 빛나는 순간 — 2026년 동부여성발전센터 성과보고회 및 송년행사 현장',
          fit: 'contain'
        }
      },
      {
        heading: '비전공 경력 전환자가 완주한 설계 원리와 연구 근거',
        paragraphs: [
          '현장에서 자주 보는 장면입니다. 장기 AI 교육이 중도에 흔들리는 이유는 최신 기술이 부족해서가 아니라, 학습자가 코딩 문법 앞에서 자신감을 잃고 자기 경력과의 연결 고리를 놓치기 때문입니다. 2과정 시작 전 랩리워크가 선발 집단과 포스트잇 학습 수요를 텍스트 마이닝으로 분석해 보니, 비IT 전공이 76%인 집단에서 실무 역량 갈증(53%)과 정서적 안전·동기 요구(37%)가 함께 높았습니다.',
          '학술 연구 세 편도 같은 맥락을 보여 줍니다. 모란디니 등(2023)은 AI 시대 재교육이 기술 기능 전달만으로 작동하지 않으며, 문제해결·의사소통·협업 같은 횡단 역량을 직무와 엮고 AI 태도를 함께 지원해야 한다고 밝혔습니다. 가녜 등(2022)의 자기결정이론 연구는 불확실한 전환기에도 유능감, 자율성, 관계성이 채워져야 동기와 성과가 유지된다고 정리했습니다. 리(2022) 역시 단기 특강보다 기관 차원의 구조화된 학습 경로가 지속 효과를 낸다고 강조했습니다.',
          '그래서 랩리워크는 AX 직무교육에서 문법 암기형 개발자 양성 대신 기존 산업 경험에 AI와 데이터를 결합하는 방향을 택합니다. 요리사가 새 주방 기계를 들일 때 설명서만 외우지 않고 대표 메뉴의 조리 순서를 다시 짜듯, 비전공 기획자도 익숙한 업종 문제를 데이터로 검증하고 AI로 시안을 만들 때 자신감을 얻습니다. DOMAIN 6단계의 과업 분해(Discover)와 판단 기준 객관화(Objectify), D3 데이터 기반 의사결정 구조를 녹이고 중간 익명 피드백으로 속도를 조율한 결과, 어렵지만 팀원들과 강사진 덕분에 순탄하게 넘기고 있어 스스로 뿌듯하다는 현장 반응이 이어졌습니다. 지금 우리 기관의 AI 교육은 학습자가 끝까지 완주해 포트폴리오로 증명할 구조를 갖추고 있을까요?'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-04-certificate.webp',
          alt: '서울특별시동부여성발전센터 직업훈련강사 윤지연 우수상 상장 제2026-015호',
          caption: '직업교육훈련과정 활성화 및 교육생 만족도 향상 공로를 인정받은 제2026-015호 우수상 상장 (2026년 12월 23일)',
          fit: 'contain'
        }
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '비전공자나 경력 전환 희망자도 AX 직무교육으로 데이터 기반 기획자가 될 수 있나요? 가능합니다. 처음부터 코딩 문법을 깊게 암기하기보다 이미 쌓아 온 직무 맥락을 출발점으로 데이터 수집, 해석, 시각화, 기획서 작성까지 단계적으로 잇는 설계가 효과적입니다. 실제 동부여성발전센터 2과정에서도 비IT 전공이 76%였지만 전원 수료로 과정을 마쳤습니다.',
          '기관이 단기 AI 특강 대신 프로젝트형 AX 직무교육을 운영하면 무엇이 달라지나요? 단기 특강은 도구 체험에 머물러 취업이나 현업 적용으로 이어지기 어렵습니다. 반면 문제 정의, 데이터 분석, 포트폴리오 발표, 피드백 코칭을 한 흐름으로 묶은 프로젝트형 운영은 완주율과 만족도를 높이고 경진대회 수상 같은 검증 가능한 산출물을 만듭니다.',
          '2026년 동부여성발전센터와 함께한 580시간은 공공 지원 체계와 현장형 교육 설계가 만날 때 어떤 변화가 열리는지 확인한 한 해였습니다. 다가오는 2027년에도 학습자가 도구의 이름이 아니라 스스로 해결할 문제를 중심에 두고 성장하도록 현장과 데이터를 잇는 교육을 다듬어 가겠습니다. 여러분의 조직에서 내년 가장 먼저 다시 설계해야 할 학습과 업무의 흐름은 무엇인가요?'
        ]
      },
      {
        heading: '핵심 정리',
        paragraphs: [
          '2026년 12월 23일 동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 총 580시간 장기 AX 과정 공로로 최고의 강의상(우수상)을 수상했습니다.',
          '서울시 S등급, 전국 경력온센터 상위 10% A등급, 코칭문화 확산 우수기관상을 받은 센터의 운영 생태계와 프로젝트형 설계가 맞물려 2과정 전원 수료와 서울시 빅데이터 경진대회 대상 등의 결과를 냈습니다.',
          '비전공·경력 전환 학습자의 AI 전환은 기능 암기보다 도메인 문제 해결, 횡단 역량, 유능감·관계성을 지탱하는 학습 설계에서 성패가 갈립니다.'
        ]
      },
      {
        heading: '출처 및 참고문헌',
        paragraphs: [
          '1. 서울특별시동부여성발전센터. (2026). [경축] 서울시동부여성발전센터, 2026년 서울시 운영평가 ‘S등급’ 달성. https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=B0454&bbs_seq=145625',
          '2. 서울특별시동부여성발전센터. (2026). [경축] 동부여성경력온센터, 2026년 전국경력온센터 사업평가 ‘A등급’ 달성. https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=B0454&bbs_seq=145733',
          '3. 서울특별시동부여성발전센터. (2026). 제23회 대한민국 코칭컨페스티벌 2026 코칭문화 확산 우수기관상 수상. https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=B0454&bbs_seq=145508',
          '4. 서울특별시동부여성발전센터. (2026). 2026 AX융합 데이터 기반 기획자 수료식 및 AI 데이터 기반 서비스 기획자 수료식 포토갤러리. https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=P0481&bbs_seq=144611 / https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=P0481&bbs_seq=145054',
          '5. Morandini, S., Fraboni, F., De Angelis, M., Puzzo, G., Giusino, D., & Pietrantoni, L. (2023). The Impact of Artificial Intelligence on Workers’ Skills: Upskilling and Reskilling in Organisations. Informing Science: The International Journal of an Emerging Transdiscipline. https://doi.org/10.28945/5078',
          '6. Gagné, M., Parker, S. K., Griffin, M. A., Dunlop, P. D., Knight, C., Klonek, F. E., & Parent-Rocheleau, X. (2022). Understanding and shaping the future of work with self-determination theory. Nature Reviews Psychology. https://doi.org/10.1038/s44159-022-00056-w',
          '7. Li, L. (2022). Reskilling and Upskilling the Future-ready Workforce for Industry 4.0 and Beyond. Information Systems Frontiers. https://doi.org/10.1007/s10796-022-10308-y'
        ]
      }
    ]
  },
  {
    slug: 'dongbu-women-ax-data-planner-course',
    title: 'AX 시대의 기획자는 데이터를 읽고, AI와 함께 설계하는 사람입니다',
    description: '2026년 서울특별시동부여성발전센터에서 진행되는 「AX융합 데이터 기반 기획자」 과정은 AI 리터러시, 데이터 분석, 디자인씽킹, 보고서 작성, 발표와 포트폴리오 실습을 연결해 취업을 준비하는 여성들의 실무 역량을 키우는 교육입니다.',
    category: '강의 현장',
    date: '2026-06-05',
    location: '서울특별시동부여성발전센터 D스튜디오',
    tags: ['AX융합', '데이터 기반 기획', 'AI 리터러시', '파이썬 데이터 분석', '여성 취업교육', '포트폴리오', '강의 현장'],
    applicationGuide: '교육 일정, 장소, 신청 방법은 서울특별시동부여성발전센터 과정 상세 페이지에서 확인하실 수 있습니다.',
    sections: [
      {
        heading: '데이터와 AI를 함께 다루는 기획자 교육입니다',
        paragraphs: [
          '2026년 3월 27일부터 7월 16일까지, 서울특별시동부여성발전센터 D스튜디오에서 「AX융합 데이터 기반 기획자」 교육이 진행되고 있습니다. 이번 과정은 데이터역량 교육 이수 후 취업을 희망하는 여성을 대상으로 하며, 교육비 전액 무료, 고사양 노트북과 교재·교구 지원까지 포함된 실무형 교육입니다.',
          '이번 교육의 핵심은 단순히 AI 도구 하나를 배우는 데 있지 않습니다. 데이터로 문제를 읽고, AI와 함께 분석하고, 기획서와 보고서로 설득하며, 마지막에는 포트폴리오로 자신의 역량을 증명하는 데 있습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-ax-data-planner-01.jpg',
          alt: '강사가 엑셀 데이터 화면을 보며 데이터 분석 내용을 설명하는 모습',
          caption: '1'
        }
      },
      {
        heading: 'AI 리터러시는 취업 자신감과도 연결됩니다',
        paragraphs: [
          '최근 OpenAlex API로 확인한 2024년 이후 연구들도 이 교육의 방향과 맞닿아 있습니다. OECD의 성인역량 조사 보고서(2024)는 성인의 문해력, 수리력, 적응적 문제해결력이 고용, 임금, 지속학습의 기반이 된다고 설명합니다. AI 시대라고 해서 기본 역량이 덜 중요해지는 것이 아닙니다. 오히려 데이터를 읽고, 문제를 구조화하고, 새로운 도구를 학습하는 능력이 더 중요해지고 있습니다.',
          '2025년 BMC Psychology에 실린 연구는 AI 태도와 AI 리터러시가 진로 자기효능감과 구직 불안 사이에서 중요한 매개 역할을 한다고 분석했습니다. AI를 막연한 위협으로 느끼는 사람과, AI를 자신의 역량을 확장하는 도구로 이해하는 사람은 구직 과정에서 느끼는 불안과 자신감이 달라질 수 있습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-ax-data-planner-02.jpg',
          alt: '강사가 생성형 AI와 지식 학습에 대해 설명하고 참여자들이 듣는 강의 현장',
          caption: '2'
        }
      },
      {
        heading: '기획 역량은 분석, 설계, 표현이 연결될 때 완성됩니다',
        paragraphs: [
          '이 과정에서 다루는 파이썬 데이터 분석과 데이터 기반 예측은 단순한 기술 훈련이 아닙니다. 실무자는 데이터를 통해 문제를 발견하고, 패턴을 해석하고, 의사결정을 제안할 수 있어야 합니다. 기획자는 감각만으로 설득하지 않습니다. 데이터를 근거로 가설을 만들고, AI와 함께 아이디어를 확장하며, 이해관계자가 납득할 수 있는 언어로 결과를 정리해야 합니다.',
          '생성형 AI와 고용가능성에 관한 2024년 연구도 비슷한 시사점을 줍니다. 교육 현장에서 생성형 AI를 무조건 금지하기보다, 윤리적 기준과 학습 목적 안에서 활용하도록 돕는 것이 필요하다는 논의가 확산되고 있습니다. 실제 업무 환경에서는 AI를 피하는 능력보다 AI를 비판적으로 활용하는 능력이 더 중요해지고 있기 때문입니다.'
        ],
        image: {
          src: '/field-notes/dongbu-ax-data-planner-03.jpg',
          alt: '서울특별시동부여성발전센터 D스튜디오에서 진행 중인 AX융합 데이터 기반 기획자 교육 현장',
          caption: '3'
        }
      },
      {
        heading: '포트폴리오로 실무 가능성을 증명합니다',
        paragraphs: [
          '이번 교육의 방향은 “AI를 잘 쓰는 사람”에서 멈추지 않습니다. “AI와 데이터로 더 좋은 기획을 할 수 있는 사람”을 목표로 합니다. 디자인씽킹은 사용자의 문제를 발견하게 하고, 데이터 분석은 그 문제를 근거 있게 설명하게 하며, 보고서와 프레젠테이션은 해결안을 설득 가능한 형태로 바꾸게 합니다. 이 연결이 바로 AX 시대의 기획 역량입니다.',
          '마지막 단계인 포트폴리오 실무역량 및 분석 발표는 특히 중요합니다. 취업을 준비하는 과정에서 가장 강력한 증거는 “무엇을 배웠는가”보다 “무엇을 만들어냈는가”입니다. 참여자들은 교육 과정에서 배운 AI, 데이터 분석, 기획, 발표 역량을 하나의 결과물로 정리하며 자신의 실무 가능성을 보여주게 됩니다.'
        ]
      },
      {
        heading: '좋은 교육은 스스로 질문하게 만드는 일입니다',
        paragraphs: [
          'AX 시대의 기획자는 기술자만도, 문서 작성자만도 아닙니다. 데이터를 읽고, 사람의 문제를 이해하고, AI를 협업 도구로 활용하며, 실행 가능한 제안을 만드는 사람입니다. 「AX융합 데이터 기반 기획자」 과정은 그 역량을 실제 교육 현장에서 하나씩 쌓아가는 과정입니다.',
          '랩리워크는 이번 교육을 통해 참여자들이 AI와 데이터를 두려워해야 할 변화가 아니라, 자신의 가능성을 넓히는 도구로 경험할 수 있도록 함께하고 있습니다. 중요한 것은 도구의 이름이 아니라, 그 도구로 어떤 문제를 해결할 수 있는가입니다. 그리고 좋은 교육은 바로 그 질문을 스스로 던질 수 있게 만드는 일에서 시작됩니다.'
        ]
      },
      {
        heading: '참고 논문 및 자료',
        paragraphs: [
          '1. OECD. (2024). Do Adults Have the Skills They Need to Thrive in a Changing World? doi:10.1787/b263dc5d-en',
          '2. BMC Psychology. (2025). Mediating effect of AI attitudes and AI literacy on the relationship between career self-efficacy and job-seeking anxiety. doi:10.1186/s40359-025-02757-2',
          '3. Cogent Education. (2024). Guiding principles of generative AI for employability and learning in UK universities. doi:10.1080/2331186x.2024.2357898'
        ]
      }
    ]
  },
  {
    slug: 'kpc-ai-job-redesign-agent-course',
    title: 'AI 시대의 직무재설계와 AI 에이전트 활용 과정에 랩리워크가 함께합니다',
    description: '한국생산성본부의 「AI 시대의 직무재설계와 AI 에이전트 활용」 과정은 AI에 맡길 일과 사람이 집중해야 할 핵심 가치를 구분하고, 실무형 AI 에이전트를 직접 기획하는 교육입니다.',
    category: '강의 현장',
    date: '2026-06-02',
    location: '한국생산성본부',
    tags: ['AI 직무재설계', 'AI 에이전트', '생성형 AI 교육', '업무 생산성', '직무혁신', '강의 현장'],
    sections: [
      {
        heading: 'AI를 쓰는 법보다 중요한 것은 일을 다시 설계하는 법입니다',
        paragraphs: [
          '생성형 AI의 확산은 단순히 새로운 도구를 배우는 문제를 넘어, 우리가 맡은 직무와 일하는 방식을 다시 정의해야 하는 과제로 이어지고 있습니다. 이제 중요한 질문은 “AI를 사용할 수 있는가”가 아니라 “내 업무 중 무엇을 AI와 함께 재설계할 것인가”입니다.',
          '한국생산성본부에서 개설되는 「AI 시대의 직무재설계와 AI 에이전트 활용」 과정은 이러한 변화에 대응하기 위한 실무 중심 교육입니다. 랩리워크는 본 과정에서 AI 시대의 직무 변화, 업무 재설계, AI 에이전트 활용 전략을 현업 관점에서 다룹니다.'
        ],
        image: {
          src: 'https://images.pexels.com/photos/34046709/pexels-photo-34046709.jpeg?auto=compress&cs=tinysrgb&w=1200',
          alt: '비즈니스 교육 워크숍에서 참가자들이 노트북을 보며 토론하는 모습',
          caption: '업무 맥락을 기준으로 AI 활용 가능 영역을 찾는 실습형 교육을 지향합니다. 이미지: Pexels'
        }
      },
      {
        heading: 'AI에 맡길 일과 사람이 집중해야 할 가치를 구분합니다',
        paragraphs: [
          '이번 과정의 핵심은 단순한 AI 기능 소개가 아닙니다. 참가자는 자신의 직무를 세분화해 AI에 맡길 수 있는 업무와 사람이 집중해야 할 핵심 가치를 구분하고, 이를 바탕으로 실제 업무 흐름에 적용 가능한 AI 에이전트를 기획해보게 됩니다.',
          '특히 AI 활용에 대한 막연한 기대나 불안을 넘어, 개인의 역할과 경쟁력을 새롭게 정의하는 데 초점을 둡니다. AI가 업무를 대체하는 것이 아니라, 구성원이 더 가치 있는 판단과 설계에 집중하도록 돕는 파트너가 될 수 있도록 사례와 실습 중심으로 접근합니다.'
        ]
      },
      {
        heading: '맞춤형 AI 에이전트를 직접 기획하고 적용합니다',
        paragraphs: [
          'AI 에이전트는 단순한 자동화 도구가 아니라 업무 흐름을 이해하고, 반복되는 판단과 산출물 생성을 보조하는 새로운 협업 방식입니다. 그래서 좋은 에이전트를 만들기 위해서는 먼저 자신의 업무 구조를 정확히 파악해야 합니다.',
          '본 과정은 참가자가 재설계된 업무 흐름을 바탕으로 실무형 맞춤 AI 에이전트를 직접 기획하고 적용하는 경험을 제공하도록 구성되어 있습니다. AI 활용 역량을 기르고 싶은 재직자, 반복 업무를 줄이고 고부가가치 업무에 집중하고 싶은 실무자에게 특히 적합합니다.'
        ],
        image: {
          src: 'https://images.pexels.com/photos/6326041/pexels-photo-6326041.jpeg?auto=compress&cs=tinysrgb&w=1200',
          alt: '노트북을 활용해 온라인 교육과 업무 설명을 진행하는 강의 장면',
          caption: 'AI 에이전트는 직무 맥락과 업무 흐름을 이해할 때 실질적인 성과로 이어집니다. 이미지: Pexels'
        }
      },
      {
        heading: 'AI 시대의 경쟁력은 도구 활용을 넘어 역할 재정의에서 시작됩니다',
        paragraphs: [
          '랩리워크는 이번 과정을 통해 참가자들이 AI를 “도구”로 익히는 데서 멈추지 않고, 자신의 업무를 재설계하고 AI 에이전트를 실무에 적용하는 구체적인 방법을 가져갈 수 있도록 돕겠습니다.',
          'AI 시대에 자신의 역할과 경쟁력을 다시 점검하고 싶은 분, 조직 내 AI 활용을 확산해야 하는 담당자, 업무 생산성을 높이고 싶은 실무자라면 이번 과정을 통해 AI와 함께 일하는 방식을 더 선명하게 설계할 수 있을 것입니다.'
        ]
      }
    ],
    link: {
      label: '한국생산성본부 과정 상세 보기',
      href: 'https://www.kpc.or.kr/PTWED003_dtil_view.do?ecno=48676'
    },
    poster: {
      src: 'https://www.kpc.or.kr/upload/outside/temp/2026/05/06/20260506_135505592_01232.jpg',
      alt: 'AI 시대의 직무재설계와 AI 에이전트 활용 과정 안내 포스터',
      caption: '한국생산성본부 「AI 시대의 직무재설계와 AI 에이전트 활용」 과정 안내 이미지'
    }
  }
];

export function getFieldNotePost(path: string) {
  const slug = path.replace('/field-notes/', '');
  return FIELD_NOTE_POSTS.find(post => post.slug === slug);
}

export function getBlogPost(path: string) {
  const slug = path.replace('/blog/', '');
  return BLOG_POSTS.find(post => post.slug === slug);
}

export function getProgramBySlug(path: string) {
  const slug = path.replace('/programs/', '');
  return CORE_PROGRAMS.find(program => program.slug === slug);
}
