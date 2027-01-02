import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const shell = await readFile(join(dist, 'index.html'), 'utf8');

const site = {
  name: '랩리워크',
  alternateName: 'Lab Re:work',
  url: 'https://www.labrework.com',
  email: 'lab.rework26@gmail.com',
  logo: 'https://www.labrework.com/og-image.png'
};

const posts = [
  {
    path: '/blog/atd-2026-hrd-shift-multiplier-leadership-context-over-content',
    title: 'ATD 2026이 보여준 HRD의 전환: 정답을 주는 리더에서 질문하는 멀티플라이어로 바꾸는 AI 시대 리더십 교육',
    description: 'ATD 2026 ICE의 323개 세션 분석과 리즈 와이즈먼 기조강연, 리더십 메타분석 연구를 바탕으로 정답 지시형 관리자에서 심리적 안전감과 맥락을 설계하는 멀티플라이어로 전환하는 AI 시대 리더십 교육 체크리스트를 정리합니다.',
    category: 'AI HRD',
    datePublished: '2027-01-02',
    dateModified: '2027-01-02',
    author: '랩리워크',
    keywords: ['ATD 2026', 'AI 시대 리더십', '심리적 안전감', 'AI HRD', '멀티플라이어 리더십'],
    sections: [
      {
        heading: '멀티플라이어 리더십이란 무엇인가',
        paragraphs: [
          '2026년 5월 열린 ATD 2026에서 리더십 개발은 3년 연속 최다 세션 트랙을 기록했고, 핵심 1위 키워드는 기술이 아니라 심리적 안전감과 신뢰였습니다.',
          '멀티플라이어 리더십이란 AI와 정보가 넘치는 환경에서 리더가 스스로 모든 정답을 쥔 해결사가 되려 하지 않고, 명확한 문제 정의와 질문, 심리적 안전감을 통해 구성원의 사고력과 소유권을 끌어올리는 리더십 방식을 말합니다.'
        ]
      },
      {
        heading: '기술의 파도 한가운데서 다시 소환된 심리적 안전감과 펜의 비유',
        paragraphs: [
          'ATD 2026의 7개 대형 트랙 323개 세션을 분석한 결과 리더십 트랙 1위 키워드는 심리적 안전감과 신뢰였으며, 학습 효과 측정과 ROI도 독립 키워드 군으로 떠올랐습니다. 리즈 와이즈먼은 기조강연에서 리더가 손에 쥔 펜을 팀원에게 돌려주어 실무자가 주도권을 쥐게 하는 우아한 절제를 강조했습니다.'
        ]
      },
      {
        heading: '지식(콘텐츠)에서 맥락(컨텍스트)으로 옮겨 가는 평가 기준',
        paragraphs: [
          '자료와 지식 같은 콘텐츠는 이제 AI가 순식간에 가져옵니다. 반면 우선순위, 이해관계자 우려, 과거 의사결정 맥락 같은 컨텍스트는 현장의 경험으로만 쌓입니다. AI 시대의 리더와 HRD가 길러야 할 역량은 정답을 많이 아는 지식이 아니라 맥락을 읽고 명확한 과제를 설계하는 힘입니다.'
        ]
      },
      {
        heading: '권한 위임, 코칭, 겸손한 리더십의 효과를 입증한 연구',
        paragraphs: [
          '리 등(2018)의 임파워링 리더십 메타분석은 과업 성과와 창의성 향상을 밝혔고, 존스 등(2016)은 직장 코칭이 기술 습득과 자기효능감을 높임을 검증했습니다. 오웬스와 헤크먼(2016) 역시 겸손한 리더십이 팀 학습과 성과로 이어짐을 확인했습니다.'
        ]
      },
      {
        heading: '현장 리더십을 바꾸는 랩리워크의 점검 기준 4가지',
        paragraphs: [
          '랩리워크는 Desire 프리즘 동기 진단과 1on1 코칭 가이드를 결합해 회의 질문 비중, 수정 기준 제시 여부, 절감 시간의 핵심 과업 재배치, 현업 1on1 실행률과 업무 흐름 변화 추적을 점검합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          'ATD 2026 트렌드를 반영할 때 팀장 AI 리더십 교육에서 가장 먼저 바꿔야 할 것은 무엇인가요? 프롬프트 기능 시연 비중을 줄이고, AI 결과물을 팀원과 어떻게 검토하며 권한과 책임을 나눌지 다루는 실전 1on1과 피드백 시뮬레이션으로 전환해야 합니다.',
          '교육 효과 측정(ROI)을 강화하려면 HRD 담당자가 당장 무엇부터 기록해야 하나요? 수강 완료율과 만족도 외에 반복 업무 소요 시간 변화, 리더의 위임·피드백 행동 변화, 현업 업무 흐름 개선 건수 가운데 한두 가지를 사전 합의해 추적하는 것이 현실적입니다.'
        ]
      }
    ],
    faqs: [
      {
        question: 'ATD 2026 트렌드를 반영할 때 팀장 AI 리더십 교육에서 가장 먼저 바꿔야 할 것은 무엇인가요?',
        answer: '프롬프트 기능 시연 비중을 줄이고, AI가 만든 결과물을 팀원과 어떻게 검토하며 어떤 기준으로 권한과 책임을 나눌지 다루는 실전 1on1과 피드백 시뮬레이션으로 전환해야 합니다.'
      },
      {
        question: '교육 효과 측정(ROI)을 강화하려면 HRD 담당자가 당장 무엇부터 기록해야 하나요?',
        answer: '수강 완료율과 강의 만족도 외에, 교육 전후 팀의 반복 업무 소요 시간 변화, 리더의 위임·피드백 행동 변화, 실제 현업에 적용된 업무 흐름 개선 건수 가운데 한두 가지를 사전 합의해 추적하는 것이 현실적입니다.'
      }
    ],
    takeaways: [
      'ATD 2026에서 리더십 개발은 3년 연속 최다 세션 트랙을 기록했고, 핵심 1위 키워드는 기술이 아니라 심리적 안전감과 신뢰였습니다.',
      '지식(콘텐츠)이 흔해진 AI 시대에는 정답을 제시하는 해결사가 아니라 맥락(컨텍스트)을 설계하고 팀에게 펜을 돌려주는 멀티플라이어 리더십이 요구됩니다.',
      '임파워링 리더십·코칭·겸손한 리더십 연구와 Desire 프리즘·1on1 실행 지표를 결합해야 리더십 교육이 현업 행동 변화로 이어집니다.'
    ],
    citations: [
      { text: '서울대학교 산업인력개발학과 피플랩 · ATD 2026 ICE 디브리핑 리포트. (2026). ATD 2026 ICE 트랙·세션 분석 및 기조강연(Liz Wiseman) 리뷰.' },
      { text: 'World Economic Forum. (2025). The Future of Jobs Report 2025.' },
      { text: 'Lee, A., Willis, S., & Tian, A. W. (2018). Empowering leadership: A meta-analytic examination of incremental contribution, mediation, and moderation. Journal of Organizational Behavior.', url: 'https://doi.org/10.1002/job.2220' },
      { text: 'Jones, R. J., Woods, S. A., & Guillaume, Y. R. F. (2016). The effectiveness of workplace coaching: A meta-analysis of learning and performance outcomes from coaching. Journal of Occupational and Organizational Psychology.', url: 'https://doi.org/10.1111/joop.12119' },
      { text: 'Owens, B. P., & Hekman, D. R. (2016). How Does Leader Humility Influence Team Performance? Exploring the Mechanisms of Contagion and Collective Promotion Focus. Academy of Management Journal.', url: 'https://doi.org/10.5465/amj.2013.0660' }
    ]
  },
  {
    path: '/blog/value-chain-ai-workforce-classification-non-developer-ax',
    title: 'AI 인력 부족은 개발자 부족이 아니다: 가치사슬 기반 AI 인력 분류로 다시 짜는 비개발 직군 AX 전략',
    description: 'SPRi 이슈리포트 IS-227(2026)과 실증 연구를 바탕으로, 개발자 부족 프레임의 한계를 넘어 8단계 가치사슬과 코어·응용·융합·일반활용 4유형 AI 인력 분류로 비개발 현업 AX를 설계하는 전략을 정리합니다.',
    category: '워크 리디자인',
    datePublished: '2026-12-31',
    dateModified: '2026-12-31',
    author: '랩리워크',
    keywords: ['AI 인력 분류', '비개발 직군 AX', '워크 리디자인', '과업 4분류', 'DOMAIN 6단계'],
    sections: [
      {
        heading: '가치사슬 기반 AI 인력 분류란 무엇인가',
        paragraphs: [
          '기업이 느끼는 AI 인력 부족은 단순히 모델 개발자가 모자라서가 아니라, 검증·운영·산업 적용·현업 활용으로 수요가 이동한 구조적 불균형에서 비롯됩니다. 소프트웨어정책연구소(SPRi) 이슈리포트 IS-227은 8단계 가치사슬과 코어·응용·융합·일반활용 4유형으로 AI 인력 분류를 재정립할 것을 제안합니다.',
          '가치사슬 기반 AI 인력 분류란 AI 인력을 단일 직종이나 개발자 직무명으로 묶지 않고, 기획과 데이터 확보부터 모델 개발, 검증, 배포 운영, 산업과 조직 전환까지 8단계 가치사슬에서 수행하는 역할과 유형으로 구분하는 체계를 말합니다.'
        ]
      },
      {
        heading: '개발자만 찾다 놓치는 4가지 역할과 현장 병목',
        paragraphs: [
          '기존 국가표준직업분류나 산업 실태조사는 AI 공급 기업과 개발자 직무 중심이라 AI 거버넌스, 성능·안전성 검증, 산업별 AI 적용, 비개발 직무의 AI 활용 실무가 대부분 미분류 영역으로 비어 있었습니다. 조직이 현장에 필요한 진짜 병목을 직무 이름으로는 찾아낼 수 없는 상태가 이어져 왔습니다.'
        ]
      },
      {
        heading: '코어·응용·융합·일반활용, 무엇이 다른가',
        paragraphs: [
          'SPRi 보고서는 AI 인력을 코어, 응용, 융합, 일반활용 네 유형으로 나눕니다. 미국 연방인사관리국(OPM) 역시 별도 직렬을 떼어 내지 않고 기존 직무 안에서 전체 업무 시간의 25% 이상 AI 업무를 수행하는 역할을 식별합니다. 승부는 소수 코어 개발자 확보에서 현업 융합·일반활용 인력의 밀도로 옮겨 갔습니다.'
        ]
      },
      {
        heading: '과업 재편과 기업 성장을 입증한 경제·경영 연구',
        paragraphs: [
          '아세모글루와 레스트레포(2019)는 자동화 기술이 만드는 새로운 보완 과업의 안착이 성장의 핵심임을 밝혔고, 펠튼 등(2021)은 AI 노출도가 비개발 지식 직무 전반으로 확산됨을 실증했습니다. 바비나 등(2024) 역시 AI 인적 자본 투자가 제품 혁신과 매출 성장의 격차를 만든다고 보고했습니다.'
        ]
      },
      {
        heading: '가치사슬 병목에서 출발하는 랩리워크의 업무 재설계',
        paragraphs: [
          '랩리워크는 DOMAIN 6단계와 과업 4분류(없앨 일·맡길 일·도울 일·남길 일)를 AI 인력 분류 관점과 연결해 현업 부서의 업무를 과업 단위로 분해하고, 사내 도메인 숙련자를 융합·검증·일반활용 역할로 전환하는 경로를 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '중견·중소기업은 코어 AI 개발자를 뽑기 어려운데 어떻게 AX를 시작해야 하나요? 모델을 바닥부터 만드는 코어 개발보다 검증된 AI 모델을 사내 업무 흐름에 붙이는 융합·일반활용 단계부터 시작해 내부 실무자에게 문제 정의와 과업 4분류, 결과 검증 역할을 맡기는 편이 현실적입니다.',
          '가치사슬 기반 AI 인력 분류를 사내 HRD 교육에 어떻게 적용할 수 있나요? 전 직원을 한 반에 모아 같은 프롬프트 강의를 듣게 하는 대신 기초 일반활용 트랙, 현업 업무를 재설계하는 융합 트랙, 검증·운영 거버넌스 트랙으로 역할을 나누어 설계해야 합니다.'
        ]
      }
    ],
    faqs: [
      {
        question: '중견·중소기업은 코어 AI 개발자를 뽑기 어려운데 어떻게 AX를 시작해야 하나요?',
        answer: '모델을 직접 바닥부터 만드는 코어 개발보다 이미 검증된 AI 모델을 사내 업무 흐름에 붙이는 융합·일반활용 단계부터 시작하는 편이 현실적입니다. 도메인 맥락을 잘 아는 내부 실무자에게 문제 정의와 과업 4분류, 결과 검증 역할을 맡기면 개발자 없이도 실질 성과를 낼 수 있습니다.'
      },
      {
        question: '가치사슬 기반 AI 인력 분류를 사내 HRD 교육에 어떻게 적용할 수 있나요?',
        answer: '전 직원을 한 반에 모아 같은 프롬프트 강의를 듣게 하는 대신, 기초 일반활용 트랙, 현업 업무를 재설계하는 융합 트랙, 검증·운영 거버넌스 트랙으로 역할을 나누어 교육 목표와 산출물을 다르게 설계해야 합니다.'
      }
    ],
    takeaways: [
      '산업 현장의 AI 인력 부족은 모델 개발자 총량 부족보다 검증·운영·산업 적용·현업 활용 단계의 구조적 병목에서 비롯됩니다.',
      'SPRi 이슈리포트 IS-227은 직종 중심 분류의 한계를 넘어 8단계 가치사슬과 코어·응용·융합·일반활용 4유형으로 AI 인력 분류를 재정립할 것을 제시합니다.',
      'DOMAIN 6단계와 과업 4분류를 결합해 사내 도메인 숙련자를 융합·검증·활용 역할로 전환할 때 비개발 직군 중심의 AX 성과가 열립니다.'
    ],
    citations: [
      { text: '지은희. (2026). AI 확산 시대에 대응한 가치사슬 기반 AI 인력 분류체계 재정립. 소프트웨어정책연구소(SPRi) 이슈리포트 IS-227.' },
      { text: 'Acemoglu, D., & Restrepo, P. (2019). Automation and New Tasks: How Technology Displaces and Reinstates Labor. Journal of Economic Perspectives.', url: 'https://doi.org/10.1257/jep.33.2.3' },
      { text: 'Felten, E., Raj, M., & Seamans, R. (2021). Occupational, industry, and geographic exposure to artificial intelligence: A novel dataset and its potential uses. Strategic Management Journal.', url: 'https://doi.org/10.1002/smj.3286' },
      { text: 'Babina, T., Fedyk, A., He, A., & Hodson, J. (2024). Artificial intelligence, firm growth, and product innovation. Journal of Financial Economics.', url: 'https://doi.org/10.1016/j.jfineco.2023.103745' }
    ]
  },
  {
    path: '/blog/three-kpi-ai-performance-management-contribution-paradox',
    title: 'AI로 일을 줄인 직원이 오히려 불이익을 걱정한다면: 기여 역설과 Shadow AI를 푸는 AI 성과관리',
    description: 'AI로 업무를 줄인 직원이 역할 축소와 유지보수 부담을 우려해 Shadow AI로 숨어드는 기여 역설을 짚고, 구성원·AI·상호작용 3-KPI로 성과 귀속을 설계하는 AI 성과관리 기준을 정리합니다.',
    category: '성과·리더십',
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    author: '랩리워크',
    keywords: ['AI 성과관리', '3-KPI', '기여 역설', 'Shadow AI', '성과·리더십', 'DOMAIN 6단계'],
    sections: [
      {
        heading: 'AI 성과관리란 무엇인가',
        paragraphs: [
          '구성원이 AI로 업무 시간을 줄일수록 본인 역할이 좁아지거나 평가에서 불이익을 우려하면, 노하우를 숨기고 개인적으로만 AI를 쓰는 Shadow AI가 퍼집니다. 구성원 KPI, AI KPI, 상호작용 KPI를 분리하는 3축 설계는 기여 역설을 풀고 합리적인 인력 운영 기준을 세우는 출발점입니다.',
          'AI 성과관리란 AI가 만들어 낸 직접 효율과 그 AI를 설계하고 검증하며 유지보수한 구성원의 인간 기여를 분리해 측정하고 보상하는 평가 체계를 말합니다.'
        ]
      },
      {
        heading: '일을 줄여 놓았더니 내 자리가 좁아지는 기여 역설',
        paragraphs: [
          '사내 업무 자동화를 만든 실무자에게 유지보수 문의만 몰리고 공식 점수가 없으며, 절감된 공수가 보고될수록 본인 역할이 축소될까 두려워지면 기여 역설이 발생합니다. 기존 평가 기준을 그대로 둔 채 효율화만 재촉하면 구성원은 Shadow AI로 숨어들 수밖에 없습니다.'
        ]
      },
      {
        heading: '기술의 한계가 아니라 성과 귀속과 평가 구조의 문제',
        paragraphs: [
          '통제 정책이나 단순 AI 사용 횟수 지표만으로는 형식적 활용만 늘어납니다. 사람 본연의 판단 성과, AI 자동화 처리 효율, 그리고 업무 분해·기준 객관화·고도화를 이끈 인간의 기여 세 층위를 분리하고 직급별 기대 역할을 함께 반영해야 공정성이 생깁니다.'
        ]
      },
      {
        heading: '알고리즘 통제와 지식 은폐에 관한 연구 근거',
        paragraphs: [
          '켈로그 등(2020)은 불투명한 알고리즘 통제가 우회 행동과 비공식 저항을 부른다고 정리했고, 코넬리 등(2019)은 평가 불이익과 권력 상실을 예상할 때 지식 은폐가 강해진다고 밝혔습니다. 탕 등(2023) 역시 AI 상호작용 환경의 정서적 부담을 관리하지 않으면 몰입이 흔들림을 입증했습니다.'
        ]
      },
      {
        heading: '3-KPI 분리 설계로 보는 랩리워크의 해법',
        paragraphs: [
          '랩리워크는 기존 인사 시스템을 통째로 갈아엎기 전에 구성원 KPI, AI KPI, 상호작용 KPI를 분리 측정하는 3-KPI 통합 구조를 제안합니다. DOMAIN 6단계 기반 문제 정의·판단 기준 객관화·유지보수·사내 재사용 가치를 공식 기여로 인정해 Shadow AI를 자발적으로 양지화합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          'AI 성과관리를 도입하려면 기존 ERP나 인사평가 시스템을 전부 새로 개발해야 하나요? 아닙니다. 기존 부서별 KPI 논리 위에 AI 성과와 상호작용 기여 항목을 얹어 대표 부서 한 곳에서 먼저 시범 검증하는 편이 현실적입니다.',
          'AI 사용 횟수를 그대로 평가 지표로 쓰면 안 되는 이유는 무엇인가요? 단순 접속 빈도나 호출 건수만 재면 보여 주기식 질문만 늘고 실제 업무 개선은 일어나지 않습니다. 절감된 공수, 오류 감소, 사내 재사용 가치를 보는 편이 정확합니다.'
        ]
      }
    ],
    faqs: [
      {
        question: 'AI 성과관리를 도입하려면 기존 ERP나 인사평가 시스템을 전부 새로 개발해야 하나요?',
        answer: '아닙니다. 처음부터 거대한 시스템을 바꾸기보다 기존 부서별 KPI 논리 위에 AI 성과와 상호작용 기여 항목을 얹어 대표 부서 한 곳에서 먼저 시범 검증하는 편이 현실적입니다.'
      },
      {
        question: 'AI 사용 횟수를 그대로 평가 지표로 쓰면 안 되는 이유는 무엇인가요?',
        answer: '단순 접속 빈도나 호출 건수만 재면 보여 주기식 질문만 늘고 실제 업무 개선은 일어나지 않습니다. 사용 횟수보다 절감된 공수, 오류 감소, 그리고 다른 팀원이 실제로 가져다 쓴 재사용 가치를 보는 편이 정확합니다.'
      }
    ],
    takeaways: [
      'AI로 업무 시간을 줄인 구성원이 역할 축소나 유지보수 과부하를 우려하면 Shadow AI와 지식 은폐가 확산됩니다.',
      '알고리즘 통제와 지식 은폐 연구는 평가 기준의 투명성과 심리적 안전감이 전제돼야 자발적 노하우 공유가 일어남을 보여 줍니다.',
      '구성원 KPI, AI KPI, 상호작용 KPI를 분리하는 3-KPI 설계로 제작·검증·재사용 기여를 인정해야 지속 가능한 AI 성과관리가 작동합니다.'
    ],
    citations: [
      { text: 'Kellogg, K. C., Valentine, M. A., & Christin, A. (2020). Algorithms at Work: The New Contested Terrain of Control. Academy of Management Annals.', url: 'https://doi.org/10.5465/annals.2018.0174' },
      { text: 'Connelly, C. E., Černe, M., Dysvik, A., & Škerlavaj, M. (2019). Understanding knowledge hiding in organizations. Journal of Organizational Behavior.', url: 'https://doi.org/10.1002/job.2407' },
      { text: 'Tang, P. M., Koopman, J., Mai, K. M., De Cremer, D., Zhang, J. H., Reynders, P., Ng, C. T. S., & Chen, I.-H. (2023). No person is an island: Unpacking the work and after-work consequences of interacting with artificial intelligence. Journal of Applied Psychology.', url: 'https://doi.org/10.1037/apl0001103' }
    ]
  },
  {
    path: '/blog/tacit-knowledge-codification-beyond-human-bound-ax',
    title: '말하듯 적은 현업 업무를 재사용 워크플로우로 바꾸는 암묵지 구조화 전략',
    description: '2026 AX in Action 워크숍(손진호 알고리즘랩스 대표)과 지식 창조·HCI 연구를 바탕으로, 투입 인력에 묶인 용역형 전환의 한계를 넘어 숙련자 암묵지 구조화로 확장 가능한 AI 워크플로우를 만드는 기준을 정리합니다.',
    category: '워크 리디자인',
    datePublished: '2026-12-27',
    dateModified: '2026-12-27',
    author: '랩리워크',
    keywords: ['암묵지 구조화', '도메인 모델', 'AI 에이전트', '워크 리디자인', 'DOMAIN 6단계'],
    sections: [
      {
        heading: '암묵지 구조화란 무엇인가',
        paragraphs: [
          '컨설턴트가 직접 인터뷰하고 개발자가 건별로 구현하는 방식의 AI 전환은 투입 인력 수에 묶여 전사 규모로 확장되지 않습니다. 산업 가치사슬을 움직이는 진짜 원리는 문서에 없는 숙련자의 판단 규칙이므로, AI가 역질문으로 꺼내어 정리하는 지식 구조화가 먼저입니다.',
          '암묵지 구조화란 숙련자의 머릿속과 손끝에만 남아 있어 문서에 적히지 않은 현장 판단 기준, 예외 처리 조건, 우선순위 규칙을 AI와 대화하며 재사용 가능한 흐름과 데이터 형태로 꺼내어 기록하는 작업을 말합니다.'
        ]
      },
      {
        heading: '인력 투입량에 묶여 멈추는 세 가지 병목',
        paragraphs: [
          '2026년 12월 2일 AX in Action 포럼 워크숍에서 손진호 대표는 차별화된 현장 이해 부족, 투입 공수 중심의 고급 SI 견적 한계, 거버넌스와 기술부채가 남는 바이브 코딩의 한계를 짚었습니다. 발굴·구축·확산이 모두 사람 수에 묶여 있으면 조직 규모가 커질수록 비용과 시간의 벽에 부딪힙니다.'
        ]
      },
      {
        heading: '물리 모델과 사회 모델을 넘어 도메인 모델로',
        paragraphs: [
          '현업 실무자가 매일 수행하는 일을 말하듯 그대로 적고 AI가 빈틈을 파고드는 역질문을 던져 주면, 45분 안팎의 짧은 대화만으로도 하나의 업무 흐름 초안을 뽑아낼 수 있습니다. 외부 전문가가 건별 맞춤 개발을 떠안기보다 재사용할 수 있는 암묵지 구조화 체계를 조직 안에 남겨 공수 의존도를 낮추어야 합니다.'
        ]
      },
      {
        heading: '암묵지의 이전과 구조화를 증명한 학술 연구',
        paragraphs: [
          '노나카(1994)는 개인의 암묵지가 외부화를 통해 명시적 개념과 절차로 바뀔 때 조직 자산이 된다고 설명했고, 술란스키(1996)는 인과적 모호성으로 인한 내부 끈적임이 사내 확산의 핵심 장벽임을 실증했습니다. 김 등(2025)의 CHI 연구 역시 정보 그래프와 LLM을 결합한 협업 계획이 의사소통 간극을 줄이고 과업 정의를 정교화함을 입증했습니다.'
        ]
      },
      {
        heading: '공수 견적이 아니라 재사용 자산을 남기는 랩리워크',
        paragraphs: [
          '랩리워크는 DOMAIN 6단계의 앞단인 Discover와 Objectify 단계에 집중해 현업 담당자의 반복 작업과 예외 판단 순간을 구조화된 질문표와 도면으로 정리하고, 다음 팀의 에이전트 설계와 신규 직원 교육의 출발 자산으로 축적합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '현업이 직접 코딩 도구로 업무를 자동화하는 시도는 하지 말아야 하나요? 작은 개인 실험으로는 유익합니다. 다만 여러 팀이 함께 쓰는 업무라면 보안, 권한, 유지보수 책임과 함께 판단 규칙을 먼저 문서로 정리해 기술부채로 남지 않게 관리해야 합니다.',
          '숙련자가 자기 노하우를 꺼내 놓는 일을 번거로워하거나 꺼릴 때는 어떻게 하나요? 백지 문서를 채우라고 지시하지 말고 AI가 먼저 구체적 상황을 물어보는 짧은 인터뷰 형식을 써야 합니다. 아울러 공유된 노하우가 본인 평가와 재사용 기여로 정당하게 인정받는 기준을 먼저 약속해야 합니다.'
        ]
      }
    ],
    faqs: [
      {
        question: '현업이 직접 코딩 도구로 업무를 자동화하는 시도는 하지 말아야 하나요?',
        answer: '작은 개인 실험으로는 유익합니다. 다만 여러 팀이 함께 쓰는 업무라면 보안, 권한, 유지보수 책임과 함께 판단 규칙을 먼저 문서로 정리해 기술부채로 남지 않게 관리해야 합니다.'
      },
      {
        question: '숙련자가 자기 노하우를 꺼내 놓는 일을 번거로워하거나 꺼릴 때는 어떻게 하나요?',
        answer: '백지 문서를 채우라고 지시하지 말고 AI가 먼저 구체적 상황을 물어보는 짧은 인터뷰 형식을 써야 합니다. 아울러 공유된 노하우가 본인 평가와 재사용 기여로 정당하게 인정받는 기준을 먼저 약속해야 합니다.'
      }
    ],
    takeaways: [
      '발굴, 구축, 확산이 투입 인력 수에 묶인 용역형 AI 전환은 거버넌스와 기술부채 벽에 막혀 확장되지 않습니다.',
      'AI가 역질문으로 현장 경험을 끌어내어 재사용 가능한 워크플로우로 옮기는 암묵지 구조화가 확장의 열쇠입니다.',
      'DOMAIN Discover와 Objectify로 쌓은 판단 기준 자산은 에이전트 개발과 조직 학습의 공통 토대가 됩니다.'
    ],
    citations: [
      { text: 'Kim, D. H., Jeong, D., Yadgarova, S., Shin, H., & Kim, J. (2025). PlanTogether: Facilitating AI Application Planning Using Information Graphs and Large Language Models. CHI Conference on Human Factors in Computing Systems.', url: 'https://doi.org/10.1145/3706598.3714044' },
      { text: 'Nonaka, I. (1994). A Dynamic Theory of Organizational Knowledge Creation. Organization Science.', url: 'https://doi.org/10.1287/orsc.5.1.14' },
      { text: 'Szulanski, G. (1996). Exploring internal stickiness: Impediments to the transfer of best practice within the firm. Strategic Management Journal.', url: 'https://doi.org/10.1002/smj.4250171105' }
    ]
  },
  {
    path: '/blog/agentic-ai-probabilistic-meets-deterministic-enterprise-roi',
    title: '기업의 94%가 ROI를 못 보는 진짜 이유: 에이전틱 AI를 수익으로 바꾸는 3단계 플레이북',
    description: '2026 AX in Action 워크숍(김근명 세일즈포스 아키텍트)과 인간 중심 AI 연구를 바탕으로, 확률론적 에이전틱 AI와 결정론적 핵심 시스템을 결합해 실질 ROI를 만드는 3단계 설계 원칙을 정리합니다.',
    category: '워크 리디자인',
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
    author: '랩리워크',
    keywords: ['에이전틱 AI', '결정론적 시스템', 'ROI', '워크 리디자인', '도메인 AI 에이전트', 'DOMAIN 6단계'],
    sections: [
      {
        heading: '에이전틱 AI란 무엇인가',
        paragraphs: [
          '최신 거대언어모델을 사내에 붙여도 기업 규칙과 데이터 권한을 담은 핵심 시스템과 맞물리지 않으면 비즈니스 수익으로 이어지지 않습니다. 가능성을 제안하는 확률론적 에이전틱 AI와 허용 여부를 판정하는 결정론적 업무 시스템이 한 플랫폼에서 함께 작동해야 안전한 확장이 가능합니다.',
          '에이전틱 AI란 단순히 질문에 문장으로 답하는 챗봇을 넘어, 정해진 목표를 수행하기 위해 사내 데이터와 업무 규칙에 접근하고 판단과 실행 단계를 스스로 연결해 나가는 자율형 인공지능 체계를 말합니다.'
        ]
      },
      {
        heading: '확률론적 제안과 결정론적 판정의 결합',
        paragraphs: [
          '2026년 12월 2일 AX in Action 포럼 워크숍에서 김근명 엔터프라이즈 아키텍트는 기업의 94%가 아직 AI 도입으로 뚜렷한 투자 대비 수익을 거두지 못하고 있다는 현실을 짚었습니다. 언어모델이 가능성을 제안하는 확률론적 도구라면, 회사 정책과 예산·권한·보안을 지키는 일은 결정론적 시스템의 몫입니다.'
        ]
      },
      {
        heading: '실제 수익을 만든 3단계 실행 플레이북',
        paragraphs: [
          '작고 명확한 현업 과업에 빠르게 집중해 검증하고(Quick & Focused), 인접 부서와 업무로 넓힌 뒤(Expand), 결과를 지속적으로 측정해 규칙과 데이터를 다듬는 운영 순환(Optimize)을 돌려야 ROI가 유지됩니다. 해외 금융·항공·스마트홈 사례들도 이 주기를 통해 처리 기간 단축과 90% 안팎의 고객 만족도를 함께 달성했습니다.'
        ]
      },
      {
        heading: '신뢰 가능한 자동화와 통제 구조를 뒷받침하는 연구',
        paragraphs: [
          '슈나이더만(2020)은 높은 자동화가 인간 통제와 결합할 때 신뢰성과 안전성을 확보한다고 제시했고, 바레도 아리에타 등(2019)은 설명 가능성을 통한 책임 있는 도입을 강조했습니다. 워너와 베거(2018) 역시 감지·포착·전환을 반복하는 동적 역량이 장기 성과를 가른다고 밝혔습니다.'
        ]
      },
      {
        heading: '비즈니스 마인드셋으로 짜는 랩리워크의 에이전트 설계',
        paragraphs: [
          '랩리워크는 DOMAIN 6단계 중 Accountable 책임 경계와 Integrate 협업 통합을 D3 의사결정 역량과 결합해, 한 장의 기준 문서로 입력 데이터·판단 규칙·예외 중단 조건을 명문화한 위에서만 에이전틱 AI가 작동하도록 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '작은 기업도 거대한 통합 플랫폼이 있어야 자율형 에이전트를 쓸 수 있나요? 그렇지 않습니다. 현재 쓰는 문서와 업무 도구의 승인 규칙과 예외 기준을 명확히 적어 두고 작은 반복 과업 하나에서 시작해 측정과 개선 주기를 돌리는 일이 핵심입니다.',
          '자율형 에이전트를 도입할 때 가장 먼저 경계해야 할 실수는 무엇인가요? 규칙과 권한 한도를 정하지 않은 채 확률론적 모델에 최종 실행 버튼을 바로 넘기는 일입니다. 되돌리기 어려운 동작에는 반드시 결정론적 확인 조건과 사람의 승인 절차를 걸어 두어야 합니다.'
        ]
      }
    ],
    faqs: [
      {
        question: '작은 기업도 거대한 통합 플랫폼이 있어야 자율형 에이전트를 쓸 수 있나요?',
        answer: '그렇지 않습니다. 핵심은 플랫폼의 가격이 아니라 현재 쓰는 문서와 업무 도구의 승인 규칙, 예외 기준을 명확히 적어 두고 작은 반복 과업 하나에서 시작해 측정과 개선 주기를 돌리는 일입니다.'
      },
      {
        question: '자율형 에이전트를 도입할 때 가장 먼저 경계해야 할 실수는 무엇인가요?',
        answer: '규칙과 권한 한도를 정하지 않은 채 확률론적 모델에 최종 실행 버튼을 바로 넘기는 일입니다. 할인 승인이나 대외 발송처럼 되돌리기 어려운 동작에는 반드시 결정론적 확인 조건과 사람의 승인 절차를 걸어 두어야 합니다.'
      }
    ],
    takeaways: [
      'AI 모델 단독으로는 기업을 운영할 수 없으며, 가능성을 제안하는 확률론적 AI와 규칙·권한을 지키는 결정론적 시스템이 함께 작동해야 합니다.',
      '빠르게 집중해 검증하고 확장하며 측정·개선하는 3단계 운영 주기를 돌려야 실질적인 비즈니스 ROI가 유지됩니다.',
      'Accountable 책임 경계와 D3 기준 문서를 먼저 세워 높은 자동화와 안전한 인간 통제를 동시에 확보해야 합니다.'
    ],
    citations: [
      { text: 'Shneiderman, B. (2020). Human-Centered Artificial Intelligence: Reliable, Safe & Trustworthy. International Journal of Human-Computer Interaction.', url: 'https://doi.org/10.1080/10447318.2020.1741118' },
      { text: 'Barredo Arrieta, A., Díaz-Rodríguez, N., Del Ser, J., Bennetot, A., Tabik, S., Barbado, A., Garcia, S., Gil-Lopez, S., Molina, D., Benjamins, R., Chatila, R., & Herrera, F. (2019). Explainable Artificial Intelligence (XAI): Concepts, taxonomies, opportunities and challenges toward responsible AI. Information Fusion.', url: 'https://doi.org/10.1016/j.inffus.2019.12.012' },
      { text: 'Warner, K. S. R., & Wäger, M. (2018). Building dynamic capabilities for digital transformation: An ongoing process of strategic renewal. Long Range Planning.', url: 'https://doi.org/10.1016/j.lrp.2018.12.001' }
    ]
  },
  {
    path: '/blog/from-individual-ai-productivity-to-firm-ax-performance',
    title: '직원은 AI로 빨라졌는데 회사는 왜 그대로일까: 개인 생산성을 기업 성과로 잇는 기업 AX 설계',
    description: '2026 AX in Action 기조강연(강효석 서울대 교수)과 실증 연구를 바탕으로, AI 역량의 울퉁불퉁한 경계와 번아웃 역설을 넘어 개인 생산성을 조직 수익성으로 연결하는 기업 AX 설계 기준을 정리합니다.',
    category: '워크 리디자인',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    author: '김기현',
    keywords: ['기업 AX', '워크 리디자인', '생산성 J커브', '업무 재설계', 'DOMAIN 6단계'],
    sections: [
      {
        heading: '기업 AX란 무엇인가',
        paragraphs: [
          '직원 개개인이 생성형 AI로 문서를 빠르게 작성해도 업무 연결 방식과 의사결정 구조가 그대로면 기업 전체의 수익성과 고객 가치는 개선되지 않습니다. AI 역량은 울퉁불퉁한 경계를 가지며, 경계 밖 업무에 무분별하게 쓰면 오류율이 높아지고 오히려 업무 강도와 인지적 피로를 키우는 역설이 발생합니다.',
          '기업 AX란 직원에게 AI 도구를 나누어 주는 수준에 머물지 않고, 개인이 아낀 시간과 확장된 역량을 업무 흐름 재설계, 권한과 책임 재배분, 고유 데이터 결합을 통해 실제 사업 성과로 연결하는 전환 과정을 말합니다.'
        ]
      },
      {
        heading: '울퉁불퉁한 경계와 더 바빠지는 조직의 역설',
        paragraphs: [
          '2026년 12월 2일 AX in Action 기조강연에서 강효석 서울대 교수는 AI 역량의 울퉁불퉁한 경계를 짚었습니다. 경계 안 과업에서는 완수량이 12.2%, 속도가 25.1% 늘고 저숙련자(+43%)의 상승 폭이 컸지만, 경계 밖 복합 판단 과업에서는 적절한 해답 확률이 19%포인트 떨어졌습니다.'
        ]
      },
      {
        heading: '무형 자산과 조직 재설계가 성과를 만든다는 연구',
        paragraphs: [
          '델아쿠아 등(2026)의 현장 실험은 AI 경계 안팎 구분 없는 활용의 위험을 입증했고, 브린욜프슨과 록, 사이버슨(2020)은 생산성 J커브 이론을 통해 무형 자산 투자가 쌓여야 기업 단위 수확이 시작됨을 보였습니다. 버호프 등(2019) 역시 조직 구조와 성과 지표를 함께 바꾸어야 경쟁우위가 생긴다고 정리했습니다.'
        ]
      },
      {
        heading: '개인의 속도를 기업의 실적으로 잇는 랩리워크의 기업 AX',
        paragraphs: [
          '랩리워크는 DOMAIN 6단계 방법론과 3대 KPI 구조를 결합해 AI 경계 안의 위임 영역과 경계 밖 인간 검증 영역을 구분하고, 절감 시간을 숙련자 검증 역량과 신규 고객 가치 창출에 재투자하도록 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '개인 실험은 열어 두되 오류 위험이 큰 복합 판단 영역만 명확히 선을 긋고 부서 단위의 보고 절차와 업무 연결 방식을 병행해 다듬어 가야 합니다. 번아웃을 막으려면 없앨 보고서와 회의를 먼저 줄인 뒤 남는 시간을 핵심 의사결정 검증 시간으로 공식 배정해야 합니다.'
        ]
      }
    ],
    takeaways: [
      'AI 역량은 울퉁불퉁한 경계를 가지므로 경계 안 과업은 위임하고 경계 밖 복합 판단은 사람이 검증해야 합니다.',
      '절감된 시간에 더 많은 요청을 얹으면 기업 성과는 정체되고 업무 강도와 인지적 피로, 학습 저해만 커집니다.',
      '생산성 J커브를 넘으려면 무형의 업무 재설계, 3대 KPI, 자원 재투자 기준을 갖춘 기업 AX가 필요합니다.'
    ],
    citations: [
      { text: "Dell'Acqua, F., McFowland, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K. C., & Rajendran, S. (2026). Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality. Organization Science.", url: 'https://doi.org/10.1287/orsc.2025.21838' },
      { text: 'Brynjolfsson, E., Rock, D., & Syverson, C. (2020). The Productivity J-Curve: How Intangibles Complement General Purpose Technologies. American Economic Journal: Macroeconomics.', url: 'https://doi.org/10.1257/mac.20180386' },
      { text: 'Verhoef, P. C., Broekhuizen, T., Bart, Y., Bhattacharya, A., Dong, J. Q., Fabian, N., & Haenlein, M. (2019). Digital transformation: A multidisciplinary reflection and research agenda. Journal of Business Research.', url: 'https://doi.org/10.1016/j.jbusres.2019.09.022' }
    ]
  },
  {
    path: '/blog/conflict-intelligent-leadership-cloud-problems-ax',
    title: '시계 문제처럼 풀려다 조직이 멈추는 이유: AI 전환기 갈등을 성과로 바꾸는 갈등지능형 리더십',
    description: '2026 동아비즈니스포럼 피터 콜먼 컬럼비아대 교수 강연과 메타분석 연구를 바탕으로, AI 전환기 반복 갈등을 단순 조율이 아닌 구조와 면역력의 관점으로 푸는 갈등지능형 리더십 전략을 정리합니다.',
    category: '성과·리더십',
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    author: '김기현',
    keywords: ['갈등지능형 리더십', '성과·리더십', 'AX 리더십', '변화관리', 'DOMAIN 6단계'],
    sections: [
      {
        heading: '갈등지능형 리더십이란 무엇인가',
        paragraphs: [
          'AI 전환기에 조직 내부의 마찰과 불신이 커지는 이유는 갈등 자체보다 리더가 복합 위기를 단순한 부품 수리처럼 다루기 때문입니다. 갈등을 없애려 억누르거나 피하기보다 안정성, 개방성, 대응 폭을 갖춘 갈등지능형 리더십으로 전환의 에너지로 바꾸어야 합니다.',
          '갈등지능형 리더십이란 마찰을 없애야 할 적이나 고장 난 부품으로 보지 않고, 그 안에 담긴 정보와 변화 에너지를 읽어 조직의 적응과 혁신으로 연결하는 역량을 말합니다.'
        ]
      },
      {
        heading: '시계 문제와 구름 문제를 구분하지 못한 조직의 함정',
        paragraphs: [
          '2026년 12월 2일 동아비즈니스포럼에서 피터 콜먼 교수는 칼 포퍼의 비유로 단순 갈등인 시계 문제와 복합 갈등인 구름 문제를 구분했습니다. 보잉 켈리 오트버그 CEO가 시애틀 공장 현장부터 찾은 장면처럼, 신뢰와 품질이 얽힌 복합 사안은 단발성 지시로 풀 수 없습니다.'
        ]
      },
      {
        heading: '임상의와 공중보건 의사의 시선으로 배우는 세 가지 역량',
        paragraphs: [
          '리더 1,700명과 구성원 800명 연구에서 공통으로 작동한 핵심 역량은 안정성, 개방성, 대응 폭 세 가지였습니다. 같은 갈등이 세 번 이상 재발하거나 부서 간 번진다면 존 스노의 콜레라 지도처럼 사람 탓이 아닌 패턴과 구조를 고치는 공중보건 관점으로 옮겨야 합니다.'
        ]
      },
      {
        heading: '갈등과 긴장의 생산성을 증명한 연구들',
        paragraphs: [
          '드 드뢰와 와인가르트(2003)는 방치된 갈등의 위험을 경고했고, 드 위트 등(2012)의 116편 메타분석은 신뢰가 뒷받침된 팀에서 관계 갈등과 분리된 과업 갈등이 의사결정과 혁신을 높임을 보였습니다. 샤드 등(2016)의 역설 경영 연구도 모순된 요구를 동시에 품고 조정하는 리더십이 지속 성과를 만든다고 정리했습니다.'
        ]
      },
      {
        heading: '현장의 긍정적 일탈을 제도로 옮기는 랩리워크의 설계',
        paragraphs: [
          '랩리워크는 컬럼비아대의 338개 긍정적 일탈 사례처럼 현장에서 이미 작동 중인 작은 AI 해법과 마찰 지점을 DOMAIN Discover·Objectify 단계로 지도화해 역할 구조 개선으로 풀어냅니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '복합 사안에서 갈등을 눌러 닫으면 숨은 저항이 자라 전체 속도가 느려집니다. 같은 마찰이 다른 부서로 번지거나 세 번 이상 재발한다면 피벗 테스트에 따라 개인 설득이 아닌 역할과 평가 기준을 수정해야 합니다.'
        ]
      }
    ],
    takeaways: [
      'AI 전환기 조직 마찰을 단순 부품 수리처럼 다루면 반복 재발하며, 확산성과 반복 횟수를 따져 구조 접근으로 전환해야 합니다.',
      '안정성, 개방성, 대응 폭을 갖춘 갈등지능 역량과 관계·과업 갈등의 분리가 팀 혁신 성과를 높입니다.',
      '현장 구성원이 이미 만들어 낸 긍정적 일탈 사례를 모아 DOMAIN 구조로 제도화하면 조직 면역력이 자랍니다.'
    ],
    citations: [
      { text: 'De Dreu, C. K. W., & Weingart, L. R. (2003). Task versus relationship conflict, team performance, and team member satisfaction: A meta-analysis. Journal of Applied Psychology.', url: 'https://doi.org/10.1037/0021-9010.88.4.741' },
      { text: 'de Wit, F., Greer, L. L., & Jehn, K. A. (2012). The paradox of intragroup conflict: A meta-analysis. Journal of Applied Psychology.', url: 'https://doi.org/10.1037/a0024844' },
      { text: 'Schad, J., Lewis, M. W., Raisch, S., & Smith, W. K. (2016). Paradox Research in Management Science: Looking Back to Move Forward. Academy of Management Annals.', url: 'https://doi.org/10.5465/19416520.2016.1162422' }
    ]
  },
  {
    path: '/blog/ai-hrd-beyond-answer-giving-ai-tutor-design',
    title: '교육 만족도는 높은데 왜 실력은 안 늘까: 답을 주는 AI를 넘어 사고력을 키우는 AI HRD 설계',
    description: '2026 AX in Action 포럼 강양석 대표 발표와 교육심리 실증 연구를 바탕으로, 정답 대행이 만드는 학습 착각을 넘어 문답과 논증 중심의 사고력을 기르는 AI HRD 설계 원칙을 정리합니다.',
    category: 'AI HRD',
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    author: '김기현',
    keywords: ['AI HRD', 'AI 튜터', '메타인지', '기업교육', 'DOMAIN 6단계'],
    sections: [
      {
        heading: 'AI HRD란 무엇인가',
        paragraphs: [
          '생성형 AI가 즉각 매끈한 답을 대신 써 주면서 구성원은 많이 배웠다고 느끼지만 정작 스스로 판단하는 기초 근력은 약해지는 역설이 커집니다. 직무 교육과 평가의 만족도 설문을 넘어 학습자가 숨은 전제를 짚고 논리를 증명하게 만드는 교육 체계 전환이 필요합니다.',
          'AI HRD란 단순히 사내에 프롬프트 작성법이나 툴 사용법을 전파하는 교육이 아니라, 구성원이 인공지능을 사고의 대리인이 아닌 질문 파트너로 삼아 문제 정의와 비판적 검증 역량을 기르도록 학습과 평가 체계를 다시 짜는 인재 개발 접근을 말합니다.'
        ]
      },
      {
        heading: '잘 배웠다는 느낌과 실제 실력이 반대로 움직이는 장면',
        paragraphs: [
          '2026년 12월 2일 AX in Action 포럼에서 강양석 딥스킬 대표는 브레인 롯과 하버드 물리학 능동 학습 실험을 통해 편안한 강의 만족도와 실제 시험 성적이 반대로 움직이는 현상을 짚었습니다. 직접 답을 주는 AI를 열어 주면 교육 만족도는 높지만 회의에서 자기 논리를 설명하는 역량은 오히려 떨어집니다.'
        ]
      },
      {
        heading: '답을 가리는 튜터와 논증 구조로 바꾼 실증 사례들',
        paragraphs: [
          '범용 LLM은 긴 대화에서 앞선 오해를 붙들고 학습자 비위를 맞추는 아첨 한계가 있습니다. 반면 UNSW 경영전략 수업의 개념 그래프 대화 평가, 한국연구재단 경진대회 예선, DBR AI 논술대회 본선처럼 답 대신 숨은 전제를 묻는 문답 구조가 실제 사고력을 드러냈습니다.'
        ]
      },
      {
        heading: '정답 대행의 위험과 튜터링 효과를 입증한 연구',
        paragraphs: [
          '바스타니 등(2025)의 고교생 약 1,000명 무작위 통제 실험은 정답을 주는 LLM 집단이 연습 점수는 올랐지만 도구가 없는 본시험에서 17% 하락했음을 보였고, 판 등(2024)은 메타인지적 게으름을 확인했습니다. 쿨릭과 플레처(2016)의 메타분석은 단계적 질문과 피드백을 주는 지능형 튜터링이 학습 성과를 높임을 입증했습니다.'
        ]
      },
      {
        heading: '만족도 설문을 넘어 실력을 남기는 랩리워크의 교육 설계',
        paragraphs: [
          '랩리워크는 DOMAIN Discover와 Objectify 단계를 교육에 결합해 실무자가 자기 팀 안건을 AI 반론 앞에서 한 장의 논증 문서로 방어하고 숨은 전제와 오류를 직접 찾아내도록 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '문답식 능동 학습은 낯선 이론 시험 대신 다음 주 보고할 실제 팀 안건을 소재로 삼아야 거부감이 줄어듭니다. 효과 지표 역시 만족도 점수가 아니라 AI 환각·전제 오류 필터링 비율과 리뷰 과정의 논리 설명 변화로 측정해야 합니다.'
        ]
      }
    ],
    takeaways: [
      '정답을 바로 주는 AI는 배웠다는 느낌과 연습 점수를 높이지만 도구가 사라지면 실제 실력을 떨어뜨립니다.',
      '교육 만족도 설문 대신 학습자가 숨은 전제를 짚고 논거를 방어하는 능동적 문답 설계가 AI HRD의 핵심입니다.',
      '사내 실무 안건과 DOMAIN 논증 구조를 결합해 AI 환각을 가려내는 질문 근육을 키워야 성과가 남습니다.'
    ],
    citations: [
      { text: 'Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö., & Mariman, R. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. Proceedings of the National Academy of Sciences.', url: 'https://doi.org/10.1073/pnas.2422633122' },
      { text: 'Fan, Y., Tang, L., Le, H., Shen, K., Tan, S., Zhao, Y., Shen, Y., Li, X., & Gašević, D. (2024). Beware of metacognitive laziness: Effects of generative artificial intelligence on learning motivation, processes, and performance. British Journal of Educational Technology.', url: 'https://doi.org/10.1111/bjet.13544' },
      { text: 'Kulik, J. A., & Fletcher, J. D. (2016). Effectiveness of Intelligent Tutoring Systems: A Meta-Analytic Review. Review of Educational Research.', url: 'https://doi.org/10.3102/0034654315581420' }
    ]
  },
  {
    path: '/blog/ai-job-redesign-four-quadrant-error-cost-matrix',
    title: 'AI가 사람보다 조금 못해도 써야 하는 업무와 절대 넘기면 안 되는 업무: 오류 비용으로 짜는 AI 직무재설계',
    description: '2026 동아비즈니스포럼 앤디 우 하버드대 교수 기조강연과 실증 연구를 바탕으로, 오류 비용과 데이터 유무에 따른 4분면 과업 배치 및 AI 직무재설계 기준을 정리합니다.',
    category: '워크 리디자인',
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    author: '김기현',
    keywords: ['AI 직무재설계', '워크 리디자인', '과업 4분류', '데이터 중앙화', 'DOMAIN 6단계'],
    sections: [
      {
        heading: 'AI 직무재설계란 무엇인가',
        paragraphs: [
          '생성형 AI를 도입하고도 이익이 늘지 않는 조직은 도구 성능이 아니라 누가 어떤 과업을 맡을지 기준이 빠져 있기 때문입니다. 산출물 품질이 사람보다 다소 낮아지더라도 비용과 시간을 크게 아낄 수 있는 업무와, 오류 비용이 커서 사람이 반드시 지켜야 할 업무를 가르는 과업 단위 재설계가 필요합니다.',
          'AI 직무재설계란 직원 한 사람의 직함을 뭉뚱그려 보지 않고 업무를 개별 과업으로 쪼갠 뒤, 데이터 보유 여부와 오류 비용을 기준으로 AI와 사람의 역할 경계를 다시 짜는 과정을 말합니다.'
        ]
      },
      {
        heading: '품질이 조금 낮아져도 AI가 가치를 만드는 조건',
        paragraphs: [
          '2026년 12월 2일 동아비즈니스포럼 기조강연에서 하버드경영대학원 앤디 우 교수는 자연어 인터페이스 전환과 함께 전략의 핵심인 품질·비용 격차를 짚었습니다. 라이언에어 사례처럼 산출물 품질이 다소 낮아지더라도 비용과 시간을 크게 아낄 수 있으면 가치가 커지는 영역이 있고, 반대로 치명적 오류가 발생하는 영역도 있습니다.'
        ]
      },
      {
        heading: '오류 비용과 데이터로 나누는 4분면 과업 배치',
        paragraphs: [
          '명시적 데이터 유무와 오류 비용의 높낮이로 과업을 나누면 AI 에이전트 전담 영역, 전문가 검수 영역, 제너럴리스트 선택 영역, 사람 우선 영역으로 구분됩니다. 또한 남의 일은 대체되고 내 일은 남을 것이라는 편향을 막기 위해 상하가 함께 검증하는 상호 책임의 고리가 필요합니다.'
        ]
      },
      {
        heading: '연구가 입증한 과업 분해와 검증의 조건',
        paragraphs: [
          '엘룬두 등(2024)은 LLM 영향이 직무 전체가 아니라 과업 단위로 집중됨을 보였고, 달 등(2024)은 법률 환각 검증으로 고위험 영역의 인간 검수 필요성을 입증했습니다. 브린욜프슨과 리, 레이먼드(2025)의 현장 연구도 AI 생산성 효과가 숙련자 데이터 축적과 공유 구조에 따라 크게 갈림을 확인했습니다.'
        ]
      },
      {
        heading: '가장 느린 두 가지를 먼저 여는 랩리워크의 설계',
        paragraphs: [
          '랩리워크는 사내 데이터 중앙화와 DOMAIN 6단계 기반 과업 4분류를 결합해 절감된 공수가 핵심 업무 재배치로 이어지는 AI 직무재설계 로드맵을 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '모든 고객 접점에 품질 낮은 AI를 쓰라는 뜻이 아니라 감당 가능한 내부 초안과 1차 분류에서 비용을 아껴 핵심 서비스 품질에 재투자하는 배치가 핵심입니다. 직원이 과업을 숨기지 않도록 아낀 시간을 옮길 가치 있는 역할부터 먼저 약속해야 합니다.'
        ]
      }
    ],
    takeaways: [
      '자연어 인터페이스 시대의 AI 전략은 품질 극대화만이 아니라 오류 비용을 따져 비용과 시간 격차를 키우는 과업 배치입니다.',
      '명시적 데이터 유무와 오류 비용을 기준으로 4분면 과업을 나누고, 상호 책임의 고리로 직무 편향을 걷어 내야 합니다.',
      '사내 데이터 중앙화와 DOMAIN 기반 업무 재설계처럼 시간 걸리는 구조 작업부터 지금 시작해야 지속적인 수익이 남습니다.'
    ],
    citations: [
      { text: 'Eloundou, T., Manning, S., Mishkin, P., & Rock, D. (2024). GPTs are GPTs: Labor market impact potential of LLMs. Science.', url: 'https://doi.org/10.1126/science.adj0998' },
      { text: 'Dahl, M., Magesh, V., Süzgün, M., & Ho, D. E. (2024). Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models. The Journal of Legal Analysis.', url: 'https://doi.org/10.1093/jla/laae003' },
      { text: 'Brynjolfsson, E., Li, D., & Raymond, L. (2025). Generative AI at Work. The Quarterly Journal of Economics.', url: 'https://doi.org/10.1093/qje/qjae044' }
    ]
  },
  {
    path: '/blog/breaking-false-alignment-true-agreement-ai-culture',
    title: '회의실에서는 모두 고개를 끄덕였는데 AI 전환이 멈추는 이유: 거짓 합의를 깨는 생산적 토론 설계',
    description: '2026 동아비즈니스포럼 줄리아 다 BCG 파트너 강연과 심리적 안전감 연구를 바탕으로, 임원진의 거짓 합의를 넘어 임원과 현장 간 변화 거리를 좁히는 AI 조직문화 5단계 합의 설계를 정리합니다.',
    category: '조직문화',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    author: '김기현',
    keywords: ['AI 조직문화', '심리적 안전감', '변화관리', '조직문화', 'DOMAIN Accountable'],
    sections: [
      {
        heading: 'AI 조직문화란 무엇인가',
        paragraphs: [
          'AI 전환 회의에서 모두가 고개를 끄덕이고 나와도 실제 현장이 멈춘다면 진정한 합의가 아니라 거짓 정렬 상태일 가능성이 높습니다. 경영진과 직원 사이의 변화 거리를 인정하고 이견을 초기에 문서로 꺼내 다루어야 마비와 과잉활동, 터널시야를 막을 수 있습니다.',
          'AI 조직문화란 구성원과 리더가 전환의 이유와 목표, 역할 경계에 대해 서로 다른 생각을 숨기지 않고 맞춰 가며 실험을 이어 가는 협업 규범을 말합니다.'
        ]
      },
      {
        heading: '만장일치 뒤에 숨은 세 갈래 해석',
        paragraphs: [
          '2026년 12월 2일 동아비즈니스포럼에서 줄리아 다 BCG 파트너는 대규모 자산 매각을 앞둔 경영진 3분의 2가 전략에 합의했다고 답했지만 두 문장으로 적자 세 갈래로 찢어진 사례를 전했습니다. 거짓 정렬은 조직에 마비, 과잉활동, 터널시야라는 세 가지 병증을 남깁니다.'
        ]
      },
      {
        heading: '변화 거리를 벌리는 세 가지 심리 함정',
        paragraphs: [
          '임원 1,000명과 직원 5,000명을 비교한 조사에서도 임원의 낙관에 비해 현장의 기대감이 낮은 변화 거리가 확인됐습니다. 허위 합의 효과, 정서 예측 오류, 아빌린 역설 세 가지 편향이 회의실의 침묵과 거짓 합의를 만듭니다.'
        ]
      },
      {
        heading: '심리적 안전감과 허위 합의를 다룬 연구',
        paragraphs: [
          '프레이저 등(2016)의 136개 표본 메타분석과 에드먼드슨과 레이(2014)의 연구는 불이익 걱정 없이 이견을 말할 수 있는 심리적 안전감이 정보 공유와 학습 행동, 변화 적응력을 높임을 입증했습니다. 로스 등(1977)의 실험은 확인 절차 없는 회의가 허위 합의 효과를 키우는 메커니즘을 보여 줍니다.'
        ]
      },
      {
        heading: '거짓 합의를 깨는 랩리워크의 5단계 합의 설계',
        paragraphs: [
          '랩리워크는 DOMAIN 6단계의 Accountable 단계에 앞서 질문 범위와 기준 설정, 사전 문서 교환, 투명한 쟁점 토론, 미해결 쟁점 기록, 단일 메시지 전파라는 5단계 합의 프로토콜을 적용합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '초기 합의 없는 빠른 출발이 뒤에서 마비와 재작업으로 더 큰 지연을 만들므로 기준 설정과 사전 문서 교환이 오히려 실행 속도를 높입니다. 또한 리더가 먼저 모르는 지점과 반대 데이터를 요청하고 Desire 프리즘 같은 구조화된 진단 도구를 활용해야 합니다.'
        ]
      }
    ],
    takeaways: [
      '회의실의 겉보기 합의 뒤에 왜·무엇을·어떻게의 해석이 갈리면 마비, 과잉활동, 터널시야가 발생합니다.',
      '허위 합의 효과와 정서 예측 오류, 임원과 직원의 변화 거리를 넘으려면 문서 기반 사전 의견 교환과 건강한 토론이 필수입니다.',
      '심리적 안전감을 바탕으로 한 5단계 합의와 Accountable 경계 설정이 지속 가능한 AI 조직문화를 만듭니다.'
    ],
    citations: [
      { text: 'Frazier, M. L., Fainshmidt, S., Klinger, R. L., Pezeshkan, A., & Vracheva, V. (2016). Psychological Safety: A Meta-Analytic Review and Extension. Personnel Psychology.', url: 'https://doi.org/10.1111/peps.12183' },
      { text: 'Edmondson, A. C., & Lei, Z. (2014). Psychological Safety: The History, Renaissance, and Future of an Interpersonal Construct. Annual Review of Organizational Psychology and Organizational Behavior.', url: 'https://doi.org/10.1146/annurev-orgpsych-031413-091305' },
      { text: 'Ross, L., Greene, D., & House, P. (1977). The "false consensus effect": An egocentric bias in social perception and attribution processes. Journal of Experimental Social Psychology.', url: 'https://doi.org/10.1016/0022-1031(77)90049-x' }
    ]
  },
  {
    path: '/blog/scientific-experimentation-d3-data-driven-decision',
    title: '직급 높은 사람의 직감과 AI 환각이 만날 때: 과학적 실험으로 바꾸는 데이터 기반 의사결정',
    description: '2026 동아비즈니스포럼 스테펀 톰키 하버드대 교수 강연과 실증 연구를 바탕으로, 직급자의 직감과 AI 환각에 휘둘리지 않고 반증 가능한 가설과 작은 실험으로 판단하는 데이터 기반 의사결정 원칙을 정리합니다.',
    category: '성과·리더십',
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    author: '김기현',
    keywords: ['데이터 기반 의사결정', 'D3', '실험문화', '성과·리더십', 'DOMAIN Objectify'],
    sections: [
      {
        heading: '데이터 기반 의사결정이란 무엇인가',
        paragraphs: [
          '불확실성이 큰 AI 시대에 과거의 성공 경험이나 그럴듯한 생성 결과만 믿고 큰 결정을 내리면 치명적 오판으로 이어집니다. 성과를 내는 조직은 직감이나 직급 대신 반증 가능한 가설을 세우고 작은 실험으로 현실을 먼저 마주합니다.',
          '데이터 기반 의사결정이란 경험적 직감이나 막연한 추정에 기대지 않고 반증 가능한 가설과 작은 현장 실험으로 인과관계를 검증해 판단하는 방식을 말합니다.'
        ]
      },
      {
        heading: '성공한 리더가 상황적 오만에 빠지는 순간',
        paragraphs: [
          '2026년 12월 2일 동아비즈니스포럼에서 스테펀 톰키 교수는 JC페니 론 존슨의 상황적 오만과 레고 크누스토르프·콜스의 실험 사례를 대비해 설명했습니다. 레고는 기존 가정을 의심해 부품 복잡도를 절반으로 줄였고, 콜스는 100개 매장 테스트로 매출 영향부터 검증했습니다.'
        ]
      },
      {
        heading: '가장 높은 연봉자의 의견과 AI 환각의 위험한 결합',
        paragraphs: [
          '최고 직급자의 직감(HiPPO)이 AI가 만든 그럴듯한 환각과 결합하면 오판 위험이 커집니다. 아마존 역시 6억 개가 넘는 상품 페이지 개선에 AI를 투입하지만, 효과 검증 체계를 통과해 살아남는 산출물은 약 8%에 불과합니다.'
        ]
      },
      {
        heading: '실험하는 조직이 더 높은 성과를 낸다는 연구 근거',
        paragraphs: [
          '카무포 등(2019)의 무작위 통제 실험은 과학자처럼 가설과 반증 테스트를 거친 창업자가 더 높은 수익을 내고 가망 없는 아이디어를 빨리 접음을 입증했습니다. 코하비 등(2013)과 브린욜프슨 등(2011)의 연구도 대규모 통제 실험과 데이터 기반 의사결정이 생산성과 수익성을 높인다고 확인했습니다.'
        ]
      },
      {
        heading: '가설을 테스트로 바꾸는 랩리워크의 D3 설계',
        paragraphs: [
          '랩리워크는 DOMAIN 6단계의 Objectify 기준과 D3(1-Page 데이터 기반 의사결정) 역량을 결합해, 주장을 반증 가능한 가설 문장으로 바꾸고 작은 실험에서 정보를 건져 올리는 구조를 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '데이터가 부족한 신사업이나 AI 도입 과제라도 부서 하나나 소수 고객 집단에서 2주만 시범 실험을 돌리면 치명적 가정을 걸러낼 수 있습니다. AI 분석 보고서를 검증할 때는 가정이 틀렸음을 입증할 반증 조건 한 줄부터 적고 원천 수치와 대조해야 합니다.'
        ]
      }
    ],
    takeaways: [
      '과거 성공에 기댄 상황적 오만과 최고 직급자의 직감은 AI의 그럴듯한 환각과 만날 때 가장 위험해집니다.',
      '아마존 사례처럼 AI 산출물도 엄격한 효과 검증을 거쳐야 하며, 테스트는 늘리고 가정은 줄여야 합니다.',
      'D3와 Objectify 기준으로 반증 가능한 가설을 세우고 작게 실험하는 것이 데이터 기반 의사결정의 출발점입니다.'
    ],
    citations: [
      { text: 'Camuffo, A., Cordova, A., Gambardella, A., & Spina, C. (2019). A Scientific Approach to Entrepreneurial Decision Making: Evidence from a Randomized Control Trial. Management Science.', url: 'https://doi.org/10.1287/mnsc.2018.3249' },
      { text: 'Kohavi, R., Deng, A., Frasca, B., Walker, T., & Xu, Y. (2013). Online controlled experiments at large scale. ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD).', url: 'https://doi.org/10.1145/2487575.2488217' },
      { text: 'Brynjolfsson, E., Hitt, L. M., & Kim, H. H. (2011). Strength in Numbers: How Does Data-Driven Decisionmaking Affect Firm Performance? SSRN Electronic Journal.', url: 'https://doi.org/10.2139/ssrn.1819486' }
    ]
  },
  {
    path: '/blog/why-smart-organizations-resist-ai-four-frictions',
    title: '똑똑한 조직일수록 좋은 AI 기술을 거부하는 이유: 기능을 더하기 전에 4가지 마찰부터 줄여야 합니다',
    description: '2026 동아비즈니스포럼 데이비드 숀설 교수 강연과 행동과학 연구를 바탕으로, 지시와 보상만 늘리는 대신 관성·노력·감정·반발의 4가지 마찰을 낮춰 AI 변화저항을 푸는 설계 기준을 정리합니다.',
    category: '조직문화',
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    author: '김기현',
    keywords: ['AI 변화저항', '조직문화', '변화관리', '잡 크래프팅', 'Desire 프리즘'],
    sections: [
      {
        heading: 'AI 변화저항이란 무엇인가',
        paragraphs: [
          '조직이 새로운 AI 기술을 거부하는 이유는 기술 성능이 부족해서가 아니라 보이지 않는 네 가지 심리적 마찰 때문입니다. 기능과 보상을 더 얹으려 할수록 오히려 거부감이 커지며, 익숙한 시작점과 작은 실험 공간을 열어 주어야 현장이 움직입니다.',
          'AI 변화저항이란 구성원이 새 기술의 가치를 머리로는 인정하면서도 익숙한 습관, 번거로움, 불안감, 강요에 대한 반발 때문에 실제 업무 적용을 미루거나 거부하는 현상을 말합니다.'
        ]
      },
      {
        heading: '좋은 기술인데도 현장이 움직이지 않은 장면들',
        paragraphs: [
          '2026년 12월 2일 동아비즈니스포럼에서 데이비드 숀설 교수는 변화를 연료와 마찰의 힘겨루기로 설명했습니다. 관성 마찰을 줄인 챗지피티의 검색창 UI, 노력 마찰을 줄인 토스의 30초 송금, 감정 마찰을 푼 케이크 믹스와 햇반 사례처럼 마찰을 먼저 걷어 내야 현장이 움직입니다.'
        ]
      },
      {
        heading: '연료를 얹을수록 마찰이 커지는 조직의 패턴',
        paragraphs: [
          '임원이 사용을 강요할수록 구성원은 자율성을 빼앗긴다고 느껴 반발 마찰이 커집니다. 반대로 재피어가 일주일간 전 직원이 자유롭게 AI 도구를 실험하게 하자 일주일 만에 80%가 도구를 받아들였습니다.'
        ]
      },
      {
        heading: '심리학과 행동과학이 밝힌 저항의 메커니즘',
        paragraphs: [
          '오렉(2003)은 개인의 변화저항을 루틴 유지, 정서적 반응, 인지적 경직성, 단기 불편 회피 네 축으로 밝혔고, 슈타인들 등(2015)은 선택의 자유가 위협받을 때 심리적 반발이 발생함을 보였습니다. 론고니 등(2019) 역시 AI가 개인 맥락을 무시할 것이라는 정서적 우려가 저항으로 이어진다고 확인했습니다.'
        ]
      },
      {
        heading: 'AI 변화저항을 낮추는 랩리워크의 설계',
        paragraphs: [
          '랩리워크는 Desire 프리즘으로 구성원의 동기 장애물을 진단하고, 잡 크래프팅 워크숍을 통해 실무자가 자기 업무 중 AI로 줄이고 싶은 과업을 직접 선택하도록 설계합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '임원이 강하게 밀어붙이기보다 직원이 직접 실험할 작은 시간과 선택권을 열어 주어야 자발적 활용이 자랍니다. 또한 빈 프롬프트 창 대신 팀 업무에 맞춘 첫 질문 예시와 사내 맥락 서식을 미리 채워 노력 마찰을 줄여 주어야 합니다.'
        ]
      }
    ],
    takeaways: [
      'AI 도입 실패는 기술 성능 부족이 아니라 관성, 노력, 감정, 반발이라는 네 가지 마찰에서 비롯됩니다.',
      '보상이나 지시를 늘리는 접근은 오히려 반발을 키우며, 익숙한 화면과 작은 실험 자율성이 AI 변화저항을 낮춥니다.',
      'Desire 프리즘과 잡 크래프팅으로 감정의 벽을 풀고 실무자가 직접 변화 과업을 고르게 해야 정착됩니다.'
    ],
    citations: [
      { text: 'Oreg, S. (2003). Resistance to change: Developing an individual differences measure. Journal of Applied Psychology.', url: 'https://doi.org/10.1037/0021-9010.88.4.680' },
      { text: 'Steindl, C., Jonas, E., Sittenthaler, S., Traut-Mattausch, E., & Greenberg, J. (2015). Understanding Psychological Reactance: New Developments and Findings. Zeitschrift für Psychologie.', url: 'https://doi.org/10.1027/2151-2604/a000222' },
      { text: 'Longoni, C., Bonezzi, A., & Morewedge, C. K. (2019). Resistance to Medical Artificial Intelligence. Journal of Consumer Research.', url: 'https://doi.org/10.1093/jcr/ucz013' }
    ]
  },
  {
    path: '/blog/ai-leadership-employee-trust-work-change',
    title: 'AI 도구는 다 깔렸는데 조직이 제자리인 이유: 직원 신뢰와 업무 변화에서 갈리는 리더의 조건',
    description: '2026 동아비즈니스포럼 피터 카펠리 교수 강연 사례와 실증 연구를 바탕으로, AI 도입 이후 직원 신뢰와 업무 재설계로 성과를 만드는 AX 리더십의 조건을 정리합니다.',
    category: '성과·리더십',
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    author: '김기현',
    keywords: ['AX 리더십', '성과관리', '리더십', '변화관리', '3-KPI', '잡 크래프팅'],
    sections: [
      {
        heading: 'AX 리더십이란 무엇인가',
        paragraphs: [
          '사내에 AI 도구를 도입해도 조직 성과가 멈추는 진짜 원인은 기술 부족이 아니라 직원의 신뢰와 업무 변화관리 부재입니다. 성공한 기업들은 인력 감축 대신 남는 시간을 고부가가치 업무로 재배치하고 실무자가 직접 도구를 검증하게 만들었습니다.',
          'AX 리더십이란 구성원의 신뢰와 심리적 안전감을 지키면서 일의 흐름과 역할을 다시 설계해 AI 전환을 실제 성과로 연결하는 리더의 실행 역량을 말합니다.'
        ]
      },
      {
        heading: '현장 사례가 드러낸 도입 정체의 진짜 원인',
        paragraphs: [
          '2026년 12월 2일 서울에서 열린 동아비즈니스포럼에서 와튼스쿨 피터 카펠리 교수는 미국 샌안토니오 의료기관, 캐나다 왕립은행, 액센츄어 등 다양한 조직의 도입 사례를 공유했습니다. 샌안토니오 의료기관은 챗봇 도입 전 지점마다 달랐던 예약 규칙을 52쪽 규정집으로 표준화하고, 최고경영자가 감원 없음을 약속한 뒤 직원들이 챗봇 오류를 직접 검증하게 해 매출을 25% 이상 높였습니다.',
          '캐나다 왕립은행은 사내 대형언어모델로 상담 시간을 약 15% 줄인 뒤 인원을 줄이지 않고 남는 시간을 고객 맞춤 상품 상담으로 전환했습니다. 액센츄어 마케팅 부서 역시 감원이 아니라 속도 향상을 목표로 선언하고 실무자가 과업별 에이전트를 점검하게 해 제작 기간을 약 40% 단축했습니다.'
        ]
      },
      {
        heading: '직원이 돕지 않으면 멈추는 구조와 AX 리더십의 역할',
        paragraphs: [
          '구성원 입장에서는 일자리가 줄거나 어설픈 실수로 체면을 구길까 봐 도구를 멀리하게 됩니다. 의료 현장의 자동 진료 기록 도구도 강의식 교육에서는 외면받았지만, 진료실 옆 1대1 동행 코칭과 동료 의사의 추천을 거치며 정착했습니다.',
          '반대로 직원이 신뢰하지 않는 도구는 아무리 정교해도 현장에서 쓰이지 않습니다. 랩리워크는 이 지점을 교육만으로 풀지 않고, 도구보다 일의 흐름과 사람의 신뢰를 먼저 봅니다.'
        ]
      },
      {
        heading: '신뢰와 조직 준비도를 입증한 학술 연구',
        paragraphs: [
          '글릭슨과 울리(2020)가 20년간의 실증 연구를 종합한 리뷰에 따르면, 조직 내 AI 도입 성공은 구성원이 기술을 신뢰하는가에 크게 좌우되며 인지적 신뢰는 도구의 투명성과 예측 가능한 작동에서 자랍니다.',
          '탐베와 카펠리, 야쿠보비치(2019)는 HR 분야 AI 도입에서 알고리즘 결정에 대한 직원 반발을 핵심 장벽으로 꼽고 인과 추론·실험·직원 참여를 결합할 것을 제안했습니다. 요흔크 등(2020) 역시 AI 전문가 25명 인터뷰를 통해 기술보다 전략 정렬, 문화, 지식, 데이터 등 조직 준비 수준이 성과를 좌우한다고 분석했습니다.'
        ]
      },
      {
        heading: '직원 신뢰와 업무 재설계를 잇는 랩리워크의 관점',
        paragraphs: [
          '랩리워크는 이런 조직을 만날 때 툴 활용 교육 이전에 두 가지 실행 조건부터 봅니다. 첫째는 구성원 KPI, AI KPI, 상호작용 KPI를 분리해 AI를 고치고 돕는 기여를 인정하는 3-KPI 성과 귀속 설계입니다.',
          '둘째는 판도라 주얼리가 점장의 1차 서류 선별만 자동화하고 최종 면접 권한을 남겨 매장 이직 문제를 푼 것처럼, 절감된 시간을 핵심 역할로 옮겨 주는 잡 크래프팅 관점의 업무 재배치입니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          'AI 도입 시 직원 저항을 줄이려면 감원 불안부터 없애고 현업 실무자가 AI 도구의 오류를 검증하고 개선하는 주체로 참여하게 만들어야 합니다. 툴 강의보다 업무 옆 1대1 동행 지원이 훨씬 빠르게 저항을 낮춥니다.',
          '단순 반복 업무를 자동화하더라도 리코 사례처럼 모델 운영비와 예외 처리 인력이 남으면 기대한 수익률에 못 미칠 수 있으므로, 남는 시간을 고부가가치 상담이나 새 문제 해결에 배치해야 실질 성과가 커집니다.'
        ]
      }
    ],
    takeaways: [
      'AI 도입이 멈추는 주된 이유는 기술 한계가 아니라 변화 과정을 감당할 지원과 신뢰의 부족입니다.',
      '성공 조직은 감원 대신 남는 시간을 핵심 업무로 옮기고 실무자가 직접 도구를 검증하게 만들었습니다.',
      '투명한 성과 기준과 참여형 업무 재설계를 결합한 AX 리더십이 조직 전환의 열쇠입니다.'
    ],
    citations: [
      { text: 'Glikson E, Woolley AW. Human Trust in Artificial Intelligence: Review of Empirical Research. Academy of Management Annals. 2020.', url: 'https://doi.org/10.5465/annals.2018.0057' },
      { text: 'Tambe P, Cappelli P, Yakubovich V. Artificial Intelligence in Human Resources Management: Challenges and a Path Forward. California Management Review. 2019.', url: 'https://doi.org/10.1177/0008125619867910' },
      { text: 'Jöhnk J, Weißert M, Wyrtki K. Ready or Not, AI Comes—An Interview Study of Organizational AI Readiness Factors. Business & Information Systems Engineering. 2020.', url: 'https://doi.org/10.1007/s12599-020-00676-7' }
    ]
  },
  {
    path: '/blog/human-ai-role-boundary-four-task-classification',
    title: '주방은 자동화했는데 왜 서빙과 최종 검수는 사람이 남았을까: 과업 4분류로 설계하는 사람과 AI의 경계',
    description: '자동화 스마트매장 현장 관찰과 메타분석 연구를 바탕으로, 기술 도입 전에 없앨 일·맡길 일·도울 일·남길 일을 나누는 과업 4분류 기준을 정리합니다.',
    category: '워크 리디자인',
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    author: '김기현',
    keywords: ['과업 4분류', '워크 리디자인', '업무 재설계', '역할재정의', 'DOMAIN 6단계', 'AX 전환'],
    sections: [
      {
        heading: '과업 4분류란 무엇인가',
        paragraphs: [
          '자동화를 먼저 구축한 현장일수록 모든 일을 기계에 넘기지 않고 사람의 끝단 역할을 분명히 남깁니다. 기술 도입의 성패는 도구 성능보다 없앨 일, 맡길 일, 도울 일, 남길 일을 나누는 기준에 달려 있습니다.',
          '과업 4분류란 조직의 업무를 없앨 일, 맡길 일, 도울 일, 남길 일 네 가지로 나누어 사람과 AI의 역할을 다시 배치하는 기준을 말합니다.'
        ]
      },
      {
        heading: '자동화 최전선에서도 사람이 지킨 두 자리',
        paragraphs: [
          '랩리워크 김기현 파트너가 최근 찾은 베이징의 한 자동화 스마트매장에서는 로봇팔과 컨베이어 벨트가 주방을 채우고 있었습니다. 주문이 들어오면 자동 출고기가 식재료를 내보내지만, 음식이 손님에게 가기 직전 배식구에서는 여전히 직원이 접시를 손보고 최종 검수를 마칩니다.',
          '이 스마트매장이 같은 규모의 기존 매장보다 인력을 약 20~23.5% 줄이면서도 높은 서비스 품질을 유지한 비결은 화려한 로봇 자체가 아니었습니다. 매장 뒤편에서 생산량과 재고, 유통기한, 설비 상태를 실시간으로 통제하는 지능형 주방 관리 시스템이 중심을 잡고 있었기 때문입니다.',
          '눈여겨볼 대목은 사람과 기계의 경계입니다. 처음에는 서빙 로봇을 10대까지 배치했다가 동선 병목과 충돌이 반복되자 6~7대로 줄이고 직원 2명이 고객 응대를 맡는 구조로 바꿨습니다. 반복적이고 표준화가 가능한 식재료 출고와 이송은 시스템과 로봇에 맡겼지만, 고객과 눈을 맞추는 응대와 플레이팅 최종 검수는 사람이 끝까지 책임지는 자리로 남겨 두었습니다.'
        ]
      },
      {
        heading: '기술이 빠진 자리가 아니라 구조가 바뀐 자리',
        paragraphs: [
          '현장에서 많은 조직이 빠지는 함정은 한꺼번에 모든 업무를 자동화로 밀어 넣으려는 조급함입니다. 도구만 들이고 뒷단의 업무 흐름과 책임 경계를 정하지 않으면, 오작동이나 예외 상황이 생겼을 때 결국 사람이 두 번 일하게 됩니다.',
          '랩리워크는 이 지점을 교육이나 기기 도입만으로 풀지 않습니다. 도구보다 일의 흐름을 먼저 봅니다. 조직이 AI나 자동화를 들일 때 가장 먼저 해야 할 일은 기술 목록을 고르는 것이 아니라, 현재 구성원이 손으로 하는 과업을 네 칸으로 나누는 작업입니다.'
        ]
      },
      {
        heading: '연구가 확인한 사람과 AI 결합의 조건',
        paragraphs: [
          '말론과 바카로 연구진(2024)이 106편의 실험 연구와 370개 효과크기를 통합한 메타분석에 따르면, 사람과 AI가 결합했을 때 평균 성과는 사람 단독이나 AI 단독의 최고치보다 낮게 나타났습니다. 특히 의사결정 과업에서는 결합 손실이 발생한 반면 콘텐츠 생성 과업에서는 이득이 컸으며, 사람이 AI보다 원래 잘하던 영역에서 결합 효과가 뚜렷했습니다.',
          '라이슈와 크라코프스키(2020) 역시 자동화와 증강을 양자택일로 떼어 놓지 않고 함께 설계해야 상호 보완성이 생긴다고 분석했습니다. 파커와 그로테(2020)도 직무 설계를 기술 도입 단계부터 함께 다뤄야 구성원의 자율성과 성과가 동시에 살아난다고 밝혔습니다.'
        ]
      },
      {
        heading: '과업 4분류로 먼저 그려 보는 역할 경계',
        paragraphs: [
          '그래서 랩리워크는 이런 조직을 만날 때 DOMAIN 6단계 방법론 가운데 Map 단계, 즉 데이터와 과업을 과업 4분류 기준으로 나누는 작업부터 함께 봅니다. 먼저 가치가 사라진 보고와 중복 확인을 없앨 일로 걷어내고, 규칙이 명확한 정리와 이송은 AI에 맡길 일로 넘깁니다.',
          '판단의 초안이 필요한 일은 도울 일로 묶어 AI가 보조하게 하고, 최종 품질 검수와 고객 관계, 예외 책임은 사람이 남길 일로 못 박습니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '이 기준은 사무직 기획, 영업, HR, 고객 응대처럼 반복과 판단이 섞여 있는 모든 팀 업무에 바로 적용할 수 있습니다. 오히려 문서 작성과 취합이 많은 사무 조직일수록 맡길 일과 남길 일을 구분하는 효과가 빠르게 나타납니다.',
          '자동화할 업무를 정할 때 가장 먼저 경계해야 할 실수는 현재 비효율적인 업무를 그대로 AI에 옮기는 일입니다. 없앨 일을 먼저 지우지 않으면 불필요한 보고서와 회의 자료만 더 빠르게 늘어납니다.'
        ]
      }
    ],
    takeaways: [
      '자동화 현장에서도 품질을 지키는 힘은 겉으로 보이는 기계가 아니라 뒷단 관리 시스템과 사람의 최종 검수입니다.',
      'AI 도입 전에 과업 4분류로 없앨 일, 맡길 일, 도울 일, 남길 일을 나누어야 중복 작업과 병목을 막을 수 있습니다.',
      '메타분석 연구도 과업 특성을 가리지 않은 결합은 오히려 성과를 깎을 수 있음을 보여 줍니다.'
    ],
    citations: [
      { text: 'Malone TW, Vaccaro MA, Campero A, Song J, Wen H, Almaatouq A. When combinations of humans and AI are useful: A systematic review and meta-analysis. Nature Human Behaviour. 2024.', url: 'https://doi.org/10.1038/s41562-024-02024-1' },
      { text: 'Raisch S, Krakowski S. Artificial Intelligence and Management: The Automation-Augmentation Paradox. Academy of Management Review. 2020.', url: 'https://doi.org/10.5465/amr.2018.0072' },
      { text: 'Parker SK, Grote G. Automation, Algorithms, and Beyond: Why Work Design Matters More Than Ever in a Digital World. Applied Psychology. 2020.', url: 'https://doi.org/10.1111/apps.12241' }
    ]
  },
  {
    path: '/blog/ai-era-talent-evaluation-criteria',
    title: 'AI 시대의 새로운 인재 평가 기준을 어떻게 설계할까?',
    description: '생성형 AI 시대에 기존 성과 평가가 왜 한계를 맞는지, AI 리터러시와 업무 재설계 과정을 중심으로 새로운 인재 평가 기준을 정리합니다.',
    category: 'AI HRD',
    datePublished: '2026-07-01',
    dateModified: '2026-07-01',
    author: '김기현',
    keywords: ['AI 시대 인재평가', '성과관리', 'AI 리터러시', '인사평가', '업무재설계', 'HRD', '생성형 AI', '리더십'],
    sections: [
      {
        heading: 'AI 시대의 평가는 결과물의 양보다 판단 과정을 봐야 한다',
        paragraphs: [
          '생성형 AI의 보편화로 기존의 텍스트나 코드 양 중심의 성과 평가는 더 이상 작동하지 않습니다. 미래형 고성과자는 AI를 도구로 다루는 능력과 결과물을 비판적으로 검증하는 AI 리터러시를 갖춘 사람입니다.',
          '한 고객사에서 이런 장면을 본 적이 있습니다. 인공지능 도구가 전사적으로 도입되자마자 주니어 직원들이 작성하는 기획서의 양이 세 배 넘게 늘어났습니다. 하지만 리더들은 정작 누구를 고성과자로 평가해야 할지 깊은 혼란에 빠졌습니다.'
        ]
      },
      {
        heading: 'AI가 만든 결과물의 홍수 속에서 길을 잃은 리더들',
        paragraphs: [
          '과거에는 기획안 서두의 시장 분석을 정교하게 채우거나 기초적인 분석 리포트를 남들보다 빠르게 만드는 직원이 유능하다는 평가를 받았습니다. 그러나 생성형 AI가 단 몇 초 만에 그럴듯한 초안을 뽑아내면서 모든 직원의 서류가 상향 평준화된 것처럼 보이기 시작했습니다.',
          '리더들은 겉보기에 완벽한 보고서들 사이에서 진짜 문제를 해결한 인재가 누구인지 구별해 내지 못합니다. 기존 평가 지표로는 생성형 AI를 몰래 써서 양만 채운 결과물과 진지하게 고민해 만든 결과물을 걸러내기 어렵습니다.'
        ]
      },
      {
        heading: '양적 산출물에서 질문과 검증의 프로세스로 이동해야 한다',
        paragraphs: [
          '생성형 AI가 업무에 깊숙이 들어온 조직일수록, 평가는 결과 중심에서 과정 중심으로 이동해야 합니다. 랩리워크는 현장에서 이 지점을 단순한 인사 제도 개편이 아니라 업무 재설계라는 렌즈로 접근합니다.',
          'AI 시대의 고성과자는 해결해야 할 비즈니스 문제를 정확하게 쪼개어 AI에게 명확하게 질문하는 프롬프팅 역량, 그리고 AI가 내놓은 그럴듯한 환각 현상을 필터링하는 비판적 검증 능력을 동시에 가진 사람입니다.'
        ]
      },
      {
        heading: '데이터와 글로벌 연구가 증명하는 고성과자의 재정의',
        paragraphs: [
          'Betterworks의 2026년 성과 역량 보고서는 인사 조직 리더의 90%가 인공지능이 이미 고성과자의 기준을 재정의했다고 응답했지만, AI 시대의 새로운 인재 평가 기준을 공식 제도로 업데이트했다고 답한 기업은 42%에 그쳤다고 제시합니다.',
          'Human Resource Management에 게재된 Pan, Froese, Xue의 연구는 AI가 성과 평가에 참여할 때 기술적 차원뿐 아니라 직원 경험과 관계적 차원을 함께 고려해야 한다고 설명합니다. AI와 인간의 협업 관계를 명확히 정립할 때 평가 만족도를 높이는 실무적 단서가 만들어집니다.'
        ]
      },
      {
        heading: '작은 실험으로 평가 방식을 다시 설계해야 한다',
        paragraphs: [
          '그래서 랩리워크는 도구 사용법을 가르치는 일회성 강의 대신, 리더와 구성원이 함께 모여 평가 지표를 합의하는 워크숍을 제안합니다. 핵심은 작은 실험으로 평가 방식을 바꿔야 정착된다는 점입니다.',
          '예를 들어 한 분기 동안 주 단위 싱크업 미팅에서 결과물이 아니라 이번 주에 AI와 검증한 가설의 목록을 공유하게 만들 수 있습니다. 이를 통해 리더는 직원이 문제를 정의하는 깊이를 관찰할 수 있고, 자연스럽게 AI 시대의 새로운 인재 평가 기준을 수립할 수 있습니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '새로운 평가 기준을 도입할 때는 주니어 직원들이 이를 상시적인 감시나 감찰로 받아들이지 않도록 심리적 안전감을 주는 것이 우선입니다. 프로세스 평가의 목적이 통제가 아니라 성장을 돕는 상시 코칭이라는 점을 리더의 언어로 명확히 전달해야 합니다.',
          '전통적인 정량적 성과 지표와 AI 리터러시 평가 지표의 가장 큰 차이는 평가 대상이 산출물의 결과인가, 아니면 문제를 해결해 나가는 판단력과 맥락 이해도인가에 있습니다.'
        ]
      }
    ],
    takeaways: [
      '생성형 AI 시대에는 텍스트나 코드의 양만으로 성과를 평가하기 어렵다.',
      '미래형 고성과자는 AI를 활용하는 능력과 결과물을 비판적으로 검증하는 AI 리터러시를 함께 갖춘 사람이다.',
      '평가는 결과 중심에서 업무 재설계 과정과 피드백 루프를 관찰하는 다면적 프레임워크로 전환되어야 한다.'
    ],
    citations: [
      { text: 'Betterworks. State of Performance Enablement 2026 Report. Betterworks Insights. 2026.', url: 'https://www.betterworks.com/' },
      { text: 'Pan Y, Froese FJ, Xue S. The Role of AI in Performance Appraisal: A Mixed-Method Study of Employee Experience Through a Relational Lens. Human Resource Management. 2025.', url: 'https://doi.org/10.1002/hrm.70049' }
    ]
  },
  {
    path: '/blog/hr-mega-trend-ai-work-redesign',
    title: 'HR 메가 트렌드 AI 시대의 워크 리디자인, 도구 도입을 넘어 일의 본질을 바꾸는 법',
    description: 'AI 시대의 워크 리디자인이 왜 단순한 도구 도입을 넘어 일의 분해와 재결합, 데이터 축적 구조 설계로 이어져야 하는지 정리합니다.',
    category: 'AI HRD',
    datePublished: '2026-06-25',
    dateModified: '2026-06-25',
    author: '김기현',
    keywords: ['HR 메가 트렌드', '워크 리디자인', '생성형 AI', '직무재설계', 'AI HRD', '디지털 전환', '업무자동화', '조직전략'],
    sections: [
      {
        heading: 'AI 시대의 워크 리디자인은 도구 도입이 아니라 일의 재설계다',
        paragraphs: [
          '생성형 AI의 진정한 가치는 단순한 기능 습득이 아니라 업무 프로세스를 완전히 해체하고 다시 조립하는 설계 능력에 있습니다. 실무자의 하루를 돈과 시간이라는 자원 관점에서 분해해야 비로소 효율적인 기술이 들어갈 빈틈과 사람이 집중해야 할 고부가가치 영역이 선명해집니다.',
          '최근 한 유통 기업 미팅룸에서 리더분들과 마주 앉았을 때의 일입니다. 사내에 여러 생성형 AI 계정을 지급했지만 실무진의 활용률은 제자리걸음이었고, 정작 중요한 핵심 업무에는 여전히 시간이 부족하다는 불만이 터져 나오고 있었습니다.'
        ]
      },
      {
        heading: '기술은 넘쳐나는데 왜 정작 중요한 일에 쓸 시간은 부족할까',
        paragraphs: [
          '수많은 기업들이 인공지능 도구들을 앞다투어 현장에 도입합니다. 대부분의 조직이 걷고 있는 디지털 여정의 첫걸음은 이처럼 단순한 도구 도입 단계에 머물러 있습니다. 이 단계에서는 어떤 성과를 만드는 방식을 택해야 할지, 어디서부터 어떻게 뜯어고쳐야 할지 막연한 질문들만 겉돌게 됩니다.',
          '비즈니스 환경에서 가장 중요하고 유한한 자원은 결국 돈과 시간입니다. 우리가 조직의 혁신을 위해 가장 먼저 들여다보아야 할 핵심은 바로 돈과 시간을 쓰는 실제 사람들의 하루입니다.'
        ]
      },
      {
        heading: '업무를 완벽하게 해체하고 다시 조립하는 분해와 재결합의 원칙',
        paragraphs: [
          '랩리워크가 컨설팅 현장에서 중요하게 여기는 접근법은 기술 교육 이전에 일의 맥락과 흐름을 먼저 정교하게 분석하는 것입니다. 워크 리디자인 방법론의 핵심은 일의 분해와 일의 재결합이라는 구체적인 혁신 원칙에 있습니다.',
          '비즈니스 부서와 인사 부서가 긴밀하게 협업하여 실제 실무자들이 수행하는 모든 과업을 아주 미세한 단계까지 해체하는 작업이 선행되어야 합니다. 현장에서 실제로 무슨 일이 어떤 순서로 일어나고 있는지 확인할 때, 비로소 자원이 새어나가는 낭비의 구조와 기술이 들어갈 최적의 영역이 드러납니다.',
          '재결합의 대원칙은 고부가가치 업무 중심으로 역할을 전면 재편하고, 단순 반복 처리 업무는 기술을 통해 최대한 자동화하며, 고도의 복잡한 판단이나 관계 조율 및 협업은 사람이 담당하도록 역할을 다시 정의하는 것입니다.'
        ]
      },
      {
        heading: '생성형 기술이 지닌 과학적 근거',
        paragraphs: [
          '에릭 브린욜프슨 교수가 이끈 연구진의 연구 결과에 따르면, 생성형 기술 기반의 보조 도구를 실제 업무 환경에 도입했을 때 직원의 시간당 과업 해결률로 측정된 생산성이 평균 14%에서 15%가량 향상되었습니다.',
          '생산성 향상의 혜택이 주니어 실무자들에게 더 압도적으로 집중되었다는 사실은 기술 시스템이 조직 내부의 노하우를 빠르게 확산시키는 촉매제 역할을 수행함을 보여줍니다. 단순히 도구의 사용법만 나열하는 교육으로는 이와 같은 구조적 성과를 기대하기 어렵습니다.'
        ]
      },
      {
        heading: '도구보다 데이터가 쌓이는 일의 구조를 설계해야 한다',
        paragraphs: [
          '조직을 만날 때마다 저는 눈앞의 도구 자체에 매몰되기보다 일하는 과정에서 확보되는 데이터에 먼저 집중하시라고 조언해 드립니다. 결국 일터에서의 핵심 싸움은 데이터가 올바르게 쌓이고 있느냐에 달려 있습니다.',
          '랩리워크는 프롬프트 명령어 몇 줄을 단순히 암기시키는 강의를 지향하지 않습니다. 기술과 데이터가 유기적으로 연동되는 연결 및 통합 단계를 점검하고, 업무 방식 자체가 인공지능과 인간의 협업 중심으로 재편되는 전환 단계를 함께 만들어 가고자 합니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          'HR 메가 트렌드 AI 시대의 워크 리디자인 프로젝트는 사내에 다양한 솔루션과 인공지능 인프라를 도입했음에도 불구하고 직원들의 업무 과부하가 해소되지 않거나 생산성 향상이 체감되지 않을 때 필요합니다.',
          'IT 중심 자동화가 시스템의 데이터 처리 속도나 비용 효율화에 초점을 맞춘다면, HR 중심의 워크 리디자인은 사람의 경험과 역할, 조직학습의 역동에서 출발합니다. 기술의 도움으로 확보한 여유 자원을 고부가가치 과업에 전략적으로 재배치하고 구성원들이 더 주도적으로 전문성을 발휘할 수 있도록 일의 생태계를 구축한다는 점에서 다릅니다.'
        ]
      }
    ],
    takeaways: [
      '생성형 AI의 가치는 기능 습득보다 업무 프로세스를 해체하고 다시 조립하는 설계 능력에서 나온다.',
      '실무자의 하루를 돈과 시간의 관점에서 분해해야 기술이 들어갈 영역과 사람이 집중할 영역이 선명해진다.',
      '성공적인 디지털 전환은 무분별한 툴 도입보다 가치 있는 데이터가 자연스럽게 쌓이는 업무 구조를 만드는 데 달려 있다.'
    ],
    citations: [
      { text: 'Brynjolfsson E, Li D, Raymond LR. Generative AI at Work. NBER Working Paper No. 31161. 2023.', url: 'https://doi.org/10.3386/w31161' },
      { text: 'Draup for Talent. Work Redesign Framework. Draup Insights. 2026.', url: 'https://draup.com/' }
    ]
  },
  {
    path: '/blog/generative-ai-employee-training-workflow-redesign',
    title: '단순한 툴 사용법을 넘어 일하는 흐름을 바꾸는 생성 AI 직원 교육 디자인',
    description: '생성 AI 직원 교육이 단순한 툴 사용법을 넘어 업무 흐름과 직무 맥락을 다시 설계해야 하는 이유를 익명 합성 사례와 최신 연구 흐름으로 정리합니다.',
    category: 'AI HRD',
    datePublished: '2026-06-18',
    dateModified: '2026-06-18',
    author: '김기현',
    keywords: ['생성 AI 직원 교육', 'AI HRD', '업무 재설계', '워크플로우', '직무재설계', 'AX 전환', '조직학습', '랩리워크'],
    sections: [
      {
        heading: '생성 AI 직원 교육의 핵심은 기능보다 흐름이다',
        paragraphs: [
          '생성 AI 직원 교육의 핵심은 기능 학습이 아니라 흩어진 업무 단계를 유기적으로 연결하는 전체 워크플로우의 재설계에 있습니다. 개별 작업의 완벽함보다 전체 업무 흐름의 단절과 조율 비용을 줄이는 시스템적 관점이 실질적인 조직의 생산성을 결정합니다.',
          '한 고객사에서 이런 장면을 봤습니다. 전국의 매장 운영을 총괄하는 현장 리더들이 모인 자리였습니다. 회사에서 유료 생성형 AI 계정을 배포했지만 실무자들은 이메일 초안 작성에만 도구를 쓰고 있었습니다. 매일 쏟아지는 수백 건의 고객 불만 분석과 매뉴얼 정비라는 진짜 핵심 업무에는 활용하지 못하고 있었지요.'
        ]
      },
      {
        heading: '도구는 쥐어졌지만 갈 길을 잃은 업무 현장의 목소리',
        paragraphs: [
          '이 사례는 특정 기업 한 곳의 이야기가 아니라 저희가 여러 프로젝트에서 반복해서 마주치는 익명 합성 사례입니다. 많은 경영진이 최신 기술만 도입하면 조직이 저절로 혁신될 것이라 기대합니다. 하지만 교육장에서 만난 실무자들의 고민은 완전히 달랐습니다. AI가 좋다는 것은 알겠는데 내 업무 중 정확히 어느 단계에 툴을 끼워 넣어야 할지 모르겠다는 호소였습니다.',
          '실제로 유통 서비스업 현장에서는 매일 다양한 형태의 정성 데이터가 발생합니다. 매장 방문 고객의 불만이나 현장 매니저들의 피드백 등이 결합된 복잡한 맥락의 업무입니다. 직원들은 AI에게 단발성으로 질문을 던졌다가 원론적인 답변이 돌아오면 이내 실망하고 익숙한 수작업 방식으로 돌아가곤 했습니다. 도구의 문제가 아니라 AI를 다루는 일의 구조가 잡히지 않았기 때문입니다.'
        ]
      },
      {
        heading: '기능의 반복이 만드는 함정과 단절된 워크플로우의 한계',
        paragraphs: [
          '제가 이 문제를 볼 때 중요하게 보는 건 개별 과업의 생산성 함정입니다. 조직 안에서 일어나는 업무는 결코 단절된 하나의 점으로 존재하지 않습니다. 질문을 던지고 답변을 얻고 이를 검증하여 다음 단계 보고서에 반영하는 연속적인 사슬 구조를 이룹니다.',
          '직원들이 현장에서 겪는 진짜 보틀넥은 조율 비용에 있습니다. AI가 초안을 잡아주더라도 이를 인간이 다시 검토하고 양식을 바꾸고 다른 부서에 전달하는 과정에서 수많은 단절이 일어납니다. 시스템적 관점이 부족한 상태에서의 도구 도입은 오히려 직원들에게 AI 산출물을 검증하고 수정해야 하는 새로운 형태의 관리 노동을 부과하여 업무 피로도를 높이는 부작용을 낳기도 합니다.'
        ]
      },
      {
        heading: '과업의 단편화에서 시스템적 사슬 구조로의 전환을 증명하는 연구',
        paragraphs: [
          'MIT 슬론 경영대학원 연구진이 발표한 2026년 연구는 생성형 AI의 가치가 단일 과업의 효율성뿐 아니라 전체 워크플로우를 어떻게 시퀀싱하고 연결하는가에 달려 있음을 설명합니다. 이 연구는 과업 사슬화라는 개념을 제시하며 인접한 과업들을 AI 친화적인 클러스터로 묶어 연속적으로 처리할 때 조율 비용이 최소화된다고 봅니다.',
          '글로벌 컨설팅 기업 맥킨지의 2025년 변화관리 보고서에서도 비슷한 흐름이 관찰됩니다. 보고서에 따르면 생성형 AI 도입 후 성과를 내는 고성과 기업들은 단순한 도구 사용법 교육에 그치지 않고 직무 프로세스 자체를 재구성하는 정형화된 교육을 제공했습니다.'
        ]
      },
      {
        heading: '랩리워크가 제안하는 직무 맥락 기반의 학습과 작은 실험',
        paragraphs: [
          '랩리워크가 현장에서 중요하게 보는 지점은 구성원들이 매일 처리하는 일의 흐름입니다. 랩리워크는 이 지점을 단순한 일회성 강의로만 풀지 않습니다. 우리는 현장 리더들과 함께 그들의 업무 과정을 펼쳐놓고 AI가 연속해서 처리할 수 있는 사슬 구간을 발굴하는 일종의 업무 재설계 워크숍을 결합합니다.',
          '고객 피드백 데이터가 수집되면 AI가 자동으로 감정을 분류하고 연이어 카테고리별 요약을 수행하며 동시에 매장 운영 매뉴얼 매칭까지 완료하도록 흐름을 재설계할 수 있습니다. 인간은 마지막 단계에서 맥락적 판단과 최종 의사결정만 내리도록 역할을 재정의하는 것입니다. 도구보다 일의 흐름을 먼저 보고 이를 작은 실험으로 바꾸어 현업에 적용해야 비로소 변화가 정착됩니다.'
        ]
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '생성 AI 직원 교육은 전사적으로 AI 도구 라이선스를 배포했으나 실제 업무 활용률이 정체되어 있을 때, 혹은 디지털 전환을 추진 중이지만 실무진의 변화 저항과 막연한 불안감이 높을 때 가장 필요합니다.',
          '일반적인 프롬프트 활용 강의가 범용적인 명령어 패턴이나 기능적인 사용법을 일방향으로 전달한다면 랩리워크의 교육은 고객사의 실제 현업 데이터와 도메인 맥락을 기반으로 진행됩니다. 툴의 기능을 외우는 것이 아니라 참가자들이 직접 자신의 업무 사슬을 쪼개고 AI 협업 구조로 재조립하는 실습 중심의 컨설팅형 과정을 지향합니다.'
        ]
      }
    ],
    takeaways: [
      '생성 AI 직원 교육은 프롬프트 기능 학습보다 업무 흐름 재설계를 먼저 다뤄야 한다.',
      'AI 도입의 병목은 개별 산출물보다 검토, 전달, 조율이 끊기는 지점에서 생긴다.',
      '랩리워크는 고객사의 실제 직무 맥락을 바탕으로 AI가 이어서 처리할 수 있는 업무 사슬을 찾고 작은 실험으로 정착시킨다.'
    ],
    citations: [
      { text: 'Demirer M, Horton JJ, Immorlica N, Lucier B, Shahidi P. Chaining Tasks, Redefining Work: A Theory of AI Automation. arXiv. 2026. arXiv:2606.15960.', url: 'https://arxiv.org/abs/2606.15960' },
      { text: 'Mayer H, Yee L, Chui M, Roberts R. Reconfiguring work: Change management in the age of gen AI. McKinsey & Company. 2025.', url: 'https://www.mckinsey.com/' }
    ]
  },
  {
    path: '/blog/ai-work-redesign-after-generative-ai',
    title: 'AI 도입은 왜 교육보다 ‘일의 재설계’가 먼저인가: 2024년 이후 논문들이 말하는 조직 변화의 조건',
    description: '2024년 이후 OpenAlex에서 확인한 AI·HRD·조직학습 관련 논문을 바탕으로 AI 도입이 도구 교육을 넘어 직무 재설계, 심리적 안전감, 리더십, 거버넌스 설계로 이어져야 하는 이유를 정리합니다.',
    category: 'AI HRD',
    datePublished: '2026-06-05',
    dateModified: '2026-06-05',
    author: '김기현',
    keywords: ['AI HRD', '생성형 AI', '직무재설계', '조직학습', '심리적 안전감', 'AI 리터러시', '리더십', '변화관리'],
    sections: [
      {
        heading: 'AI 도입의 질문은 도구가 아니라 일의 재설계다',
        paragraphs: [
          '생성형 AI 교육을 요청하는 조직에서 가장 자주 나오는 질문은 “우리 직원들이 어떤 도구를 배워야 할까요?”이다. 하지만 2024년 이후 발표된 AI·HRD·조직학습 연구들을 보면 더 중요한 질문은 “우리 조직은 AI가 들어온 뒤 일을 어떻게 다시 설계할 것인가?”다.',
          'OpenAlex API로 2024년 이후 발표된 AI와 HRD, 조직학습, 직무 변화 관련 논문을 살펴보면 AI는 단순히 업무 속도를 높이는 도구가 아니다. 채용, 성과관리, 코칭, 리더십, 학습, 심리적 안전감, 조직 정의감까지 건드리는 변화 요인이다.'
        ]
      },
      {
        heading: 'AI는 HR 활동과 업무 맥락을 함께 바꾼다',
        paragraphs: [
          'Frontiers in Psychology의 2024년 스코핑 리뷰는 AI가 HR 활동에 미치는 영향을 업무 자동화, HR 데이터 활용 최적화, 인간 역량의 증강, 업무 맥락 재설계, 일의 사회적·관계적 측면 변화로 정리한다.',
          '이 관점에서 AI HRD 교육은 프롬프트 작성법만 가르치는 방식으로는 부족하다. 구성원은 AI 결과를 검토하는 법, 자동화 가능한 일과 사람이 책임져야 할 일을 구분하는 법, 편향과 오류를 조직적으로 다루는 법을 배워야 한다.'
        ]
      },
      {
        heading: 'AI 도입은 몰입과 저항을 동시에 만든다',
        paragraphs: [
          '제조·린 조직 연구는 AI가 직원 몰입에 영향을 줄 수 있음을 보여준다. 구성원이 AI를 감시나 대체 시스템으로 느끼면 몰입은 떨어지고, 판단과 개선 활동을 돕는 도구로 경험하면 참여를 높이는 촉매가 될 수 있다.',
          'AI 코칭 연구들도 같은 시사점을 준다. AI는 시간과 비용 측면에서 가능성을 열지만, 전문직 종사자에게 위협감과 방어적 반응을 만들 수 있다. 사람의 전문성을 단순 대체하는 방식이 아니라 판단과 관계 형성을 보완하는 방식으로 설계되어야 한다.'
        ]
      },
      {
        heading: '심리적 안전감과 학습 지향 리더십이 필요하다',
        paragraphs: [
          '2025년 한국 직장인 연구는 조직의 AI 도입이 심리적 안전감에 부정적 영향을 줄 수 있고, 이것이 직원 우울 수준과 연결될 수 있음을 분석했다. 동시에 윤리적 리더십은 이 관계를 조절하는 요인으로 제시된다.',
          '2024년 학습 지향 리더십 리뷰는 리더가 지원, 교육, 역할 모델링을 직접 수행하고, 학습 분위기와 업무 조직, 자원, 지식 공유를 간접적으로 설계해야 한다고 본다. AI 도입에서도 리더는 AI 사용을 지시하는 사람이 아니라 AI와 함께 배우는 환경을 설계하는 사람이어야 한다.'
        ]
      },
      {
        heading: 'AI HRD 교육은 리터러시, 직무 재설계, 변화관리로 확장되어야 한다',
        paragraphs: [
          '랩리워크 관점에서 AI HRD 교육은 세 단계로 설계될 필요가 있다. 첫째, AI 리터러시다. 구성원이 생성형 AI의 가능성과 한계를 이해하고 결과물을 비판적으로 검토할 수 있어야 한다.',
          '둘째, 직무 재설계다. 각자의 업무를 과업, 관계, 판단의 단위로 나누고 AI와 사람이 함께 일할 흐름을 다시 그려야 한다. 셋째, 조직 변화관리다. 심리적 안전감, 윤리 기준, 리더의 역할 모델링, 데이터 거버넌스를 함께 설계해야 한다.'
        ]
      }
    ],
    takeaways: [
      '2024년 이후 연구들은 AI 도입을 업무 자동화보다 업무 맥락 재설계의 문제로 본다.',
      'AI HRD 교육은 프롬프트 교육을 넘어 검토, 판단, 윤리, 역할 재정의를 포함해야 한다.',
      'AI 도입은 심리적 안전감과 리더십의 영향을 크게 받는다.',
      'HRD의 역할은 AI 사용법 전달자가 아니라 AI와 함께 일하는 방식을 설계하는 변화관리자다.'
    ],
    citations: [
      { text: 'OpenAlex API. Search query: generative AI organizational learning workplace HRD. Filter: from_publication_date:2024-01-01. Retrieved 2026-06-05.', url: 'https://api.openalex.org/' },
      { text: 'The effects of artificial intelligence on human resource activities and the roles of the human resource triad. Frontiers in Psychology. 2024.', url: 'https://doi.org/10.3389/fpsyg.2024.1360401' },
      { text: 'Tortorella GL, et al. How does artificial intelligence impact employees’ engagement in lean organisations? International Journal of Production Research. 2024.', url: 'https://doi.org/10.1080/00207543.2024.2368698' },
      { text: 'Transformative AI in human resource management: enhancing workforce planning with topic modeling. Cogent Business & Management. 2024.', url: 'https://doi.org/10.1080/23311975.2024.2432550' },
      { text: 'The coach bots are coming: exploring global coaches’ attitudes and responses to the threat of AI coaching. Human Resource Development International. 2024.', url: 'https://doi.org/10.1080/13678868.2024.2375934' },
      { text: 'Ethics in digital and AI coaching. Human Resource Development International. 2024.', url: 'https://doi.org/10.1080/13678868.2024.2315928' },
      { text: 'Learning-Oriented Leadership in Organizations: An Integrative Review of Qualitative Studies. Human Resource Development Review. 2024.', url: 'https://doi.org/10.1177/15344843241239723' },
      { text: 'The dark side of artificial intelligence adoption: linking artificial intelligence adoption to employee depression via psychological safety and ethical leadership. Humanities and Social Sciences Communications. 2025.', url: 'https://doi.org/10.1057/s41599-025-05040-2' }
    ]
  },
  {
    path: '/blog/organizational-culture-change-covid-genai',
    title: '조직문화의 변화: 코로나19와 생성AI 이후, 일하는 방식은 어떻게 다시 설계되는가',
    description: '코로나19는 조직문화의 중심을 출근과 통제에서 회복탄력성, 심리적 안전감, 원격협업으로 옮겼고, 생성AI는 다시 판단, 학습, 거버넌스의 문화를 요구하고 있습니다.',
    category: '조직문화',
    datePublished: '2026-05-28',
    dateModified: '2026-05-28',
    author: '김기현',
    keywords: ['조직문화', '조직변화', '코로나19', '생성AI', '원격근무', '심리적 안전감', '번아웃', 'AI 거버넌스', 'HRD', '변화관리'],
    sections: [
      {
        heading: '코로나19는 조직문화의 기본값을 바꾸었다',
        paragraphs: [
          '조직문화는 어느 날 갑자기 바뀌지 않는다. 보통은 위기가 먼저 오고, 일하는 방식이 흔들리고, 그 뒤에 사람들이 “우리 조직은 무엇을 정상으로 볼 것인가”를 다시 묻기 시작한다. 코로나19는 출근, 대면회의, 상사의 관찰, 같은 공간에 있다는 감각을 흔들었다.',
          '이번 글은 2012년 이후 PubMed에 등재된 논문 중 Europe PMC 기준 인용수 50회 이상인 연구를 중심으로 작성했다. 단순히 인용수가 높은 오래된 논문만 따르지 않기 위해 최근 논문에 가중치를 두었다.'
        ]
      },
      {
        heading: '위기 속 문화는 실행 조건으로 드러난다',
        paragraphs: [
          'Houghton 외(2020)의 Cochrane 리뷰는 호흡기 감염병 상황에서 의료진이 감염예방지침을 따르는 데 영향을 주는 요인을 정리했다. 지침의 명확성, 교육, 물리적 자원, 리더십, 팀 내 의사소통이 모두 중요했다.',
          'Wu 외(2020)는 동료지원과 위기 커뮤니케이션이 기관의 회복탄력성을 높이는 핵심 전략이라고 보았다. 위기 속에서 사람들은 정보보다 먼저 신뢰를 찾고, 지침보다 먼저 이 조직이 나를 보호하려 하는가를 확인한다.'
        ]
      },
      {
        heading: '원격근무는 장소가 아니라 협업 리듬의 문제다',
        paragraphs: [
          'Allen 외(2015)는 telecommuting 연구를 종합하며 원격근무가 성과와 직무만족에 긍정적일 수 있지만, 고립감과 경계관리 문제를 함께 만든다고 정리했다.',
          '팬데믹 이후 조직문화의 질문은 원격근무를 허용할 것인가에서 어떤 일을 언제 함께 해야 하는가로 바뀌었다. 좋은 문화는 사무실 복귀율이 아니라 협업의 리듬을 설계한다.'
        ]
      },
      {
        heading: '번아웃과 유지가 조직문화의 성적표가 되었다',
        paragraphs: [
          'Cohen 외(2023)는 보건전문직의 웰빙과 번아웃을 낮추는 직장 개입을 검토했고, de Vries 외(2023)는 병원에서 인력 유지에 영향을 주는 요인을 체계적으로 정리했다.',
          '두 연구가 만나는 지점은 명확하다. 조직문화는 좋은 분위기가 아니라 사람이 계속 일할 수 있게 만드는 시스템이다. 업무량, 리더십, 인정, 성장 기회, 심리적 안전감이 연결될 때 구성원은 남는다.'
        ]
      },
      {
        heading: '생성AI는 판단과 학습의 문화를 흔든다',
        paragraphs: [
          '팬데믹이 일하는 장소와 관계의 문화를 흔들었다면, 생성AI는 판단과 학습의 문화를 흔든다. Thirunavukarasu 외(2023)와 Sallam(2023)은 대규모언어모델과 ChatGPT가 교육, 연구, 실무에 기회를 주지만 정확성, 편향, 윤리, 책임성 문제가 동시에 따라온다고 정리했다.',
          '이제 조직문화의 핵심 질문은 AI를 쓰게 할 것인가가 아니라 어떤 판단은 사람이 책임지고, 어떤 작업은 AI와 함께 할 것인가가 된다.'
        ]
      },
      {
        heading: 'AI 정착은 기술보다 구현과 거버넌스의 문제다',
        paragraphs: [
          'Petersson 외(2022)는 AI 구현의 장벽으로 데이터 품질, 역량 부족, 책임 소재, 조직 내 신뢰, 기존 업무흐름과의 충돌을 제시했다. Reddy(2024)는 생성AI 도입에도 구현과학 기반의 단계적 도입, 거버넌스, 지속가능한 확산 경로가 필요하다고 주장했다.',
          '즉, AI가 조직문화에 들어오는 순간 HRD와 OD의 역할은 더 커진다. 교육은 사용법 안내가 아니라 검증, 책임, 협업 규칙을 만드는 과정이 된다.'
        ]
      }
    ],
    takeaways: [
      '코로나19 이후 조직문화는 출근 중심의 통제 문화에서 회복탄력성, 신뢰, 심리적 안전감, 원격협업 설계로 이동했다.',
      '생성AI는 조직문화의 초점을 도구 사용에서 판단, 책임, 검증, 거버넌스, 지속학습 문화로 확장시킨다.',
      '앞으로의 HRD와 OD는 교육 프로그램이 아니라 함께 일하는 방식의 재계약을 설계해야 한다.'
    ],
    citations: [
      { text: 'Thirunavukarasu AJ, et al. Large language models in medicine. Nature Medicine. 2023;29:1930-1940. PMID: 37460753. Europe PMC cited by 1473.', url: 'https://doi.org/10.1038/s41591-023-02448-8' },
      { text: 'Sallam M. ChatGPT Utility in Healthcare Education, Research, and Practice. Healthcare (Basel). 2023;11(6):887. PMID: 36981544. Europe PMC cited by 1173.', url: 'https://doi.org/10.3390/healthcare11060887' },
      { text: 'Houghton C, et al. Barriers and facilitators to healthcare workers adherence with infection prevention and control guidelines. Cochrane Database Syst Rev. 2020;4:CD013582. PMID: 32315451. Europe PMC cited by 443.', url: 'https://doi.org/10.1002/14651858.CD013582' },
      { text: 'Allen TD, Golden TD, Shockley KM. How Effective Is Telecommuting? Psychol Sci Public Interest. 2015;16(2):40-68. PMID: 26403188. Europe PMC cited by 256.', url: 'https://doi.org/10.1177/1529100615593273' },
      { text: 'Cohen C, et al. Workplace interventions to improve well-being and reduce burnout. BMJ Open. 2023;13:e071203. PMID: 37385740. Europe PMC cited by 197.', url: 'https://doi.org/10.1136/bmjopen-2022-071203' },
      { text: 'Petersson L, et al. Challenges to implementing artificial intelligence in healthcare. BMC Health Serv Res. 2022;22:850. PMID: 35778736. Europe PMC cited by 179.', url: 'https://doi.org/10.1186/s12913-022-08215-8' },
      { text: 'Reddy S. Generative AI in healthcare: an implementation science informed translational path. Implementation Science. 2024;19:27. PMID: 38491544. Europe PMC cited by 147.', url: 'https://doi.org/10.1186/s13012-024-01357-9' },
      { text: 'de Vries N, et al. The Race to Retain Healthcare Workers. Inquiry. 2023;60:469580231159318. PMID: 36912131. Europe PMC cited by 142.', url: 'https://doi.org/10.1177/00469580231159318' },
      { text: 'Wu AW, Connors C, Everly GS Jr. COVID-19: Peer Support and Crisis Communication Strategies to Promote Institutional Resilience. Ann Intern Med. 2020;172(12):822-823. PMID: 32251512. Europe PMC cited by 122.', url: 'https://doi.org/10.7326/M20-1236' },
      { text: 'Gómez-Salgado J, et al. Work engagement and psychological distress of health professionals during the COVID-19 pandemic. J Nurs Manag. 2021;29(5):1016-1025. PMID: 33400325. Europe PMC cited by 55.', url: 'https://doi.org/10.1111/jonm.13239' }
    ]
  },
  {
    path: '/blog/genai-organization-change-evidence-based',
    title: '생성AI는 조직을 어떻게 바꾸는가: 논문이 말하는 도입 이후의 변화 설계',
    description: '2022년 이후 발표된 고인용 연구를 바탕으로 생성AI가 일하는 방식, 직무 구조, 학습 체계, 거버넌스에 미치는 영향과 HRD가 준비해야 할 과제를 정리합니다.',
    category: 'AI HRD',
    datePublished: '2026-05-27',
    dateModified: '2026-05-27',
    author: '김기현',
    keywords: ['생성AI', 'ChatGPT', '조직변화', '변화관리', 'AI HRD', '직무재설계', '구현과학', '조직개발', '디지털전환', 'AI리터러시'],
    sections: [
      {
        heading: '생성AI 도입은 기술 문제가 아니라 변화관리 문제',
        paragraphs: [
          '한 의료기관의 사례에서 출발해보자. ChatGPT-4에 의사-환자 대화 녹취를 입력해 SOAP 형식의 진료기록을 자동 생성한 연구(Kernberg et al., 2024)는 평균 23.6건의 오류를 보고했다. 그중 86%가 누락(omission)이었다. 흥미로운 점은 결론이다. 연구진은 AI 도입이 문서 작성 부담을 줄일 가능성은 분명하지만, 기존 워크플로에 매끄럽게 통합되어야 하며 임상가의 검토 단계가 반드시 설계되어야 한다고 밝혔다.',
          '즉, 기술 자체의 정확도보다 조직이 어떻게 검증과 교정 절차를 끼워 넣느냐가 성과를 가른다는 것이다. 도구는 워크플로 안에 끼워질 때 비로소 가치를 만든다.'
        ]
      },
      {
        heading: '구조화된 도입 프로그램과 거버넌스가 필요하다',
        paragraphs: [
          'Reddy(2024)는 생성AI를 의료조직에 도입하려면 기술수용모델(TAM)과 NASSS 같은 구현과학 프레임이 필수라고 주장했다. 파일럿-확산-지속의 단계적 변화관리, 이해관계자 참여 설계, 책임 거버넌스가 없이는 도입은 실패하거나 표류한다.',
          '이는 한국 HRD가 지금까지 AI 리터러시 교육 한 줄로 처리해온 영역을 훨씬 넘는 과제다.'
        ]
      },
      {
        heading: '직무 재설계와 KSA 재정의가 뒤따른다',
        paragraphs: [
          'Bhuyan 외(2025)는 생성AI가 임상 영역뿐 아니라 비임상 행정, 즉 의료문서, 청구·수가관리, 홍보, 교육의 효율을 동시에 끌어올린다고 보고했다. 반복 행정업무가 줄어든 자리에는 검토·판단·소통 역량을 요구하는 직무가 들어선다.',
          '인사부서는 KSA(지식·기술·태도) 정의를 다시 써야 한다.'
        ]
      },
      {
        heading: 'AI는 IT 과제가 아니라 조직개발 과제다',
        paragraphs: [
          'Yu 외(2023)는 생성AI 도입이 IT 부서만의 과제가 아님을 강조하며, 이해관계자가 함께 설계하는 공동 디자인(co-design) 프로세스를 핵심 원칙으로 제시한다.',
          'HRD 언어로 옮기면 이렇다. AI는 OD(조직개발) 과제이지, IT 과제가 아니다.'
        ]
      },
      {
        heading: '비판적 활용 역량이 AI 정착의 핵심이다',
        paragraphs: [
          'Wang 외(2023)는 AI 도구의 개발자와 사용자 모두 언제 그 접근이 개선되어야 하는지 이해할 역량이 필요하다고 강조했다. 이는 조직 구성원이 AI를 맹신하지도, 회피하지도 않게 만드는 비판적 활용 역량의 중요성을 의미한다.',
          'Liu 외(2023)의 연구 역시 ChatGPT가 의사결정 보조 역할은 잘 수행하지만 단독 판단자로는 신뢰할 수 없다는 점을 보여준다. 생성AI는 대체가 아니라 증강 도구다.'
        ]
      }
    ],
    takeaways: [
      'AI 도입 성과는 모델 성능이 아니라 조직의 변화관리·구현과학 역량이 결정한다.',
      '생성AI는 임상·행정 워크플로를 동시에 재편하며, 직무 재설계와 KSA 재정의를 요구한다.',
      '도입은 IT 과제가 아니라 OD(조직개발) 과제다. 공동 디자인과 비판적 활용 역량 없이는 정착하지 않는다.'
    ],
    citations: [
      { text: 'Wang H, et al. Scientific discovery in the age of artificial intelligence. Nature. 2023;620(7972):47-60.', url: 'https://doi.org/10.1038/s41586-023-06221-2' },
      { text: 'Reddy S. Generative AI in healthcare: an implementation science informed translational path on application, integration and governance. Implementation Science. 2024;19(1):27.', url: 'https://doi.org/10.1186/s13012-024-01357-9' },
      { text: 'Yu P, Xu H, Hu X, Deng C. Leveraging Generative AI and Large Language Models: A Comprehensive Roadmap for Healthcare Integration. Healthcare (Basel). 2023;11(20):2776.', url: 'https://doi.org/10.3390/healthcare11202776' },
      { text: 'Liu J, et al. Utility of ChatGPT in Clinical Practice. J Med Internet Res. 2023;25:e48568.', url: 'https://pubmed.ncbi.nlm.nih.gov/37379067/' },
      { text: 'Kernberg A, Gold JA, Mohan V. Using ChatGPT-4 to Create Structured Medical Notes From Audio Recordings of Physician-Patient Encounters. J Med Internet Res. 2024;26:e54419.', url: 'https://doi.org/10.2196/54419' },
      { text: 'Bhuyan SS, et al. Generative Artificial Intelligence Use in Healthcare. J Med Syst. 2025;49(1):10.', url: 'https://doi.org/10.1007/s10916-024-02136-1' }
    ]
  },
  {
    path: '/blog/ai-hrd-training',
    title: 'AI 시대의 HRD 교육, 무엇이 달라져야 할까',
    description: '생성형 AI 확산 이후 HRD 교육은 도구 사용법을 알려주는 단기 교육을 넘어, 구성원이 실제 업무 방식을 재설계하도록 돕는 변화관리 프로그램이 되어야 합니다.',
    category: 'AI HRD',
    datePublished: '2026-05-27',
    dateModified: '2026-05-27',
    author: 'Lab Re:work',
    keywords: ['AI HRD 교육', '생성형 AI 교육', 'AX 전환', '조직문화'],
    sections: [
      {
        heading: 'AI HRD 교육은 도구 교육에서 끝나면 안 된다',
        paragraphs: [
          '많은 조직이 생성형 AI 교육을 시작했지만, 교육 이후 업무 방식이 실제로 바뀌지 않는 경우가 많습니다. AI 도구 사용법만 익히는 교육은 구성원의 일하는 방식, 의사결정 방식, 협업 문화를 바꾸기 어렵기 때문입니다.',
          'AI 시대의 HRD 교육은 구성원이 자신의 업무를 다시 정의하고, 반복 업무와 고부가가치 업무를 구분하며, AI를 동료처럼 활용하는 실험을 할 수 있어야 합니다.'
        ]
      },
      {
        heading: '업무 맥락과 변화관리 설계가 핵심이다',
        paragraphs: [
          '랩리워크는 AI 활용 교육을 조직문화와 직무 재설계 관점에서 다룹니다. 구성원의 불안과 저항을 낮추고, 작은 성공 경험을 만들며, 실제 업무 산출물로 이어지는 프로그램을 설계합니다.',
          '좋은 AI HRD 교육은 구성원이 무엇을 자동화할까보다 나는 어떤 일에 더 집중해야 할까를 묻게 만듭니다.'
        ]
      }
    ],
    takeaways: [
      'AI 교육은 도구 사용법보다 업무 재설계와 연결되어야 합니다.',
      '구성원의 심리적 불안과 저항을 다루는 변화관리 설계가 필요합니다.',
      '실제 업무 산출물과 작은 성공 경험이 AI 활용 확산의 핵심입니다.'
    ],
    citations: []
  }
];

const blogPage = {
  path: '/blog',
  title: 'AX 연구 · 현장 인사이트 | 랩리워크',
  description: '워크 리디자인, 인재 평가 기준, 조직문화, 잡 크래프팅에 관한 연구 칼럼과 강의·기업 워크숍 현장 기록을 한곳에 모은 랩리워크 인사이트입니다.'
};

const fieldNotePosts = [
  {
    path: '/field-notes/dongbu-women-2026-ax-training-award-review',
    title: '서울특별시동부여성발전센터 운영평가 S등급과 함께한 1년: 랩리워크 AX 직무교육 2개 과정 회고',
    description: '2026년 서울특별시동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 최고의 강의상(우수상)을 수상했습니다. 1·2과정 총 580시간 AX 직무교육 성과와 서울시 S등급·전국 상위 10% A등급을 거둔 센터의 운영 생태계를 기록합니다.',
    category: '교육 운영 사례',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    location: '서울특별시동부여성발전센터',
    author: '랩리워크',
    keywords: ['AX 직무교육', '서울특별시동부여성발전센터', 'AI 데이터 기반 서비스 기획자', 'AX융합 데이터 기반 기획자', '동부여성경력온센터', '교육 운영 사례', '랩리워크'],
    applicationGuide: '서울특별시동부여성발전센터(동부여성경력온센터)의 2026년 기관 성과 공지와 향후 AX·데이터·취업 교육과정 모집 안내는 공식 홈페이지에서 확인하실 수 있습니다.',
    link: {
      label: '서울특별시동부여성발전센터 공식 홈페이지 보기',
      href: 'https://dongbu.seoulcareerup.or.kr/'
    },
    sections: [
      {
        heading: '최고의 강의상 수상과 현장형 AX 직무교육의 출발점',
        paragraphs: [
          '2026년 12월 23일 서울특별시동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 올해 두 개 장기 AX 과정을 대표해 최고의 강의상(우수상)을 수상했습니다. 총 580시간으로 운영한 1·2과정은 2과정 전원 100% 수료와 서울시 빅데이터 활용 경진대회 창업부문 대상 등 현장 결과로 이어졌습니다.',
          '2026년 12월 23일 오전, 서울특별시동부여성발전센터 2층 대강당에서 열린 성과보고 및 송년행사 동부와 함께하는 여정, 모두가 빛나는 순간 자리에서 올해 두 개의 장기 AI·데이터 교육과정을 이끈 랩리워크 윤지연 파트너가 대표로 최고의 강의상, 상장명 우수상(제2026-015호)을 받았습니다.',
          '현장형 AX 직무교육이란 생성형 AI 도구 기능을 단편적으로 익히는 데 그치지 않고, 학습자의 기존 직무 경험과 데이터 분석, 문제 정의, 포트폴리오 산출까지 한 흐름으로 잇는 전환 교육을 말합니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-02-stage-screen.webp',
          alt: '2026년 서울특별시동부여성발전센터 성과보고회에서 최고의 강의상 시상 무대에 오른 랩리워크 윤지연 파트너 모습',
          caption: '2026년 12월 23일 동부여성발전센터 성과보고 및 송년행사 최고의 강의상 시상 현장'
        }
      },
      {
        heading: '총 580시간의 두 과정, 현장에서 확인한 결과',
        paragraphs: [
          '2026년 랩리워크는 서울특별시동부여성발전센터에서 성평등가족부와 서울시가 지원한 두 개의 장기 국비 과정을 연속 운영했습니다. 3월 27일부터 7월 16일까지 열린 1과정 AX융합 데이터 기반 기획자는 총 300시간 규모로 전체의 약 33%를 프로젝트 기반 학습으로 편성했고, 5월 29일부터 9월 8일까지 진행된 2과정 AI 데이터 기반 서비스 기획자는 비전공·경력 전환 학습자에 맞춘 280시간 실무 과정이었습니다.',
          '1과정 교육생들은 2026 서울시 빅데이터 활용 경진대회 창업부문 대상과 2026 청년 블루푸드테크 아이템 경진대회 최우수상을 받았고, 2과정은 15주 280시간 일정에도 교육생 전원 100% 수료로 마무리됐습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-03-award-moment.webp',
          alt: '2026년 동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 우수상 상장과 꽃다발을 전달받는 모습',
          caption: '1·2과정 총 580시간 운영 강사진을 대표해 우수상 상장과 꽃다발을 수상하는 랩리워크 윤지연 파트너'
        }
      },
      {
        heading: '서울시 S등급과 전국 상위 10% A등급, 센터의 운영 생태계',
        paragraphs: [
          '서울특별시동부여성발전센터는 2026년 서울시 여성인력개발기관 운영평가 최고 등급인 S등급(최우수기관)을 달성했습니다. 또한 2026년 12월 1일 새 이름으로 출범한 동부여성경력온센터(구 동부새일센터)는 2026년(2025년 실적) 전국 경력온센터 사업평가에서 일반형 132개소 중 상위 10%인 14개소에만 주어지는 최우수 A등급을 받았습니다.',
          '한국코치협회 주관 제23회 대한민국 코칭컨페스티벌 2026 코칭문화 확산 우수기관상과 광진구청 양성평등 유공자 단체상 표창, 대학·IT 기업 3자 취업연계 협약과 전담 취업상담사의 코칭·사후관리가 맞물려 장기 AX 직무교육의 완주를 뒷받침했습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-01-program.webp',
          alt: '2026년 12월 23일 동부여성발전센터 성과보고 및 송년행사 현수막과 프로그램 안내 티켓',
          caption: '동부와 함께하는 여정, 모두가 빛나는 순간 — 2026년 동부여성발전센터 성과보고회 및 송년행사 현장'
        }
      },
      {
        heading: '비전공 경력 전환자가 완주한 설계 원리와 연구 근거',
        paragraphs: [
          '2과정 시작 전 사전 코호트와 학습 수요를 텍스트 마이닝으로 분석한 결과, 비IT 전공이 76%인 집단에서 실무 역량 갈증(53%)과 정서적 안전·동기 요구(37%)가 함께 높았습니다. 모란디니 등(2023), 가녜 등(2022), 리(2022)의 연구 역시 기술 기능 전달을 넘어 횡단 역량과 유능감·자율성·관계성을 지탱하는 구조화된 학습 경로가 AI 전환기 재교육의 핵심임을 보여 줍니다.',
          '랩리워크는 DOMAIN 6단계의 과업 분해(Discover)·판단 기준 객관화(Objectify)와 D3 데이터 기반 의사결정 구조를 녹이고 중간 익명 피드백으로 속도를 조율해 비전공 기획자의 실무 자신감과 완주율을 끌어올렸습니다.'
        ],
        image: {
          src: '/field-notes/dongbu-2026-ceremony-04-certificate.webp',
          alt: '서울특별시동부여성발전센터 직업훈련강사 윤지연 우수상 상장 제2026-015호',
          caption: '직업교육훈련과정 활성화 및 교육생 만족도 향상 공로를 인정받은 제2026-015호 우수상 상장 (2026년 12월 23일)'
        }
      },
      {
        heading: '자주 묻는 질문',
        paragraphs: [
          '비전공자나 경력 전환 희망자도 AX 직무교육으로 데이터 기반 기획자가 될 수 있나요? 가능합니다. 처음부터 코딩 문법을 깊게 암기하기보다 이미 쌓아 온 직무 맥락을 출발점으로 데이터 수집, 해석, 시각화, 기획서 작성까지 단계적으로 잇는 설계가 효과적입니다. 실제 동부여성발전센터 2과정에서도 비IT 전공이 76%였지만 전원 수료로 과정을 마쳤습니다.',
          '기관이 단기 AI 특강 대신 프로젝트형 AX 직무교육을 운영하면 무엇이 달라지나요? 단기 특강은 도구 체험에 머물러 취업이나 현업 적용으로 이어지기 어렵습니다. 반면 문제 정의, 데이터 분석, 포트폴리오 발표, 피드백 코칭을 한 흐름으로 묶은 프로젝트형 운영은 완주율과 만족도를 높이고 경진대회 수상 같은 검증 가능한 산출물을 만듭니다.'
        ]
      },
      {
        heading: '핵심 정리',
        paragraphs: [
          '2026년 12월 23일 동부여성발전센터 성과보고회에서 랩리워크 윤지연 파트너가 총 580시간 장기 AX 과정 공로로 최고의 강의상(우수상)을 수상했습니다.',
          '서울시 S등급, 전국 경력온센터 상위 10% A등급, 코칭문화 확산 우수기관상을 받은 센터의 운영 생태계와 프로젝트형 설계가 맞물려 2과정 전원 수료와 서울시 빅데이터 경진대회 대상 등의 결과를 냈습니다.',
          '비전공·경력 전환 학습자의 AI 전환은 기능 암기보다 도메인 문제 해결, 횡단 역량, 유능감·관계성을 지탱하는 학습 설계에서 성패가 갈립니다.'
        ]
      }
    ],
    faqs: [
      {
        question: '비전공자나 경력 전환 희망자도 AX 직무교육으로 데이터 기반 기획자가 될 수 있나요?',
        answer: '가능합니다. 처음부터 코딩 문법을 깊게 암기하기보다 이미 쌓아 온 직무 맥락을 출발점으로 데이터 수집, 해석, 시각화, 기획서 작성까지 단계적으로 잇는 설계가 효과적입니다. 실제 동부여성발전센터 2과정에서도 비IT 전공이 76%였지만 전원 수료로 과정을 마쳤습니다.'
      },
      {
        question: '기관이 단기 AI 특강 대신 프로젝트형 AX 직무교육을 운영하면 무엇이 달라지나요?',
        answer: '단기 특강은 도구 체험에 머물러 취업이나 현업 적용으로 이어지기 어렵습니다. 반면 문제 정의, 데이터 분석, 포트폴리오 발표, 피드백 코칭을 한 흐름으로 묶은 프로젝트형 운영은 완주율과 만족도를 높이고 경진대회 수상 같은 검증 가능한 산출물을 만듭니다.'
      }
    ],
    citations: [
      { text: '서울특별시동부여성발전센터 2026년 서울시 운영평가 S등급 달성 공지', url: 'https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=B0454&bbs_seq=145625' },
      { text: '동부여성경력온센터 2026년 전국경력온센터 사업평가 A등급 달성 공지', url: 'https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=B0454&bbs_seq=145733' },
      { text: '제23회 대한민국 코칭컨페스티벌 2026 코칭문화 확산 우수기관상 수상 공지', url: 'https://dongbu.seoulcareerup.or.kr/dongbu/common/bbs/selectBBS.do?bbs_code=B0454&bbs_seq=145508' },
      { text: 'Morandini et al. (2023) Upskilling and Reskilling in Organisations', url: 'https://doi.org/10.28945/5078' },
      { text: 'Gagné et al. (2022) Understanding and shaping the future of work with self-determination theory', url: 'https://doi.org/10.1038/s44159-022-00056-w' },
      { text: 'Li (2022) Reskilling and Upskilling the Future-ready Workforce for Industry 4.0 and Beyond', url: 'https://doi.org/10.1007/s10796-022-10308-y' }
    ]
  },
  {
    path: '/field-notes/dongbu-women-ax-data-planner-course',
    title: 'AX 시대의 기획자는 데이터를 읽고, AI와 함께 설계하는 사람입니다',
    description: '2026년 서울특별시동부여성발전센터에서 진행되는 AX융합 데이터 기반 기획자 교육 현장을 기록합니다. AI 리터러시, 파이썬 데이터 분석, 데이터 기반 기획과 취업 포트폴리오 역량을 다룹니다.',
    category: '강의 현장',
    datePublished: '2026-06-05',
    dateModified: '2026-06-05',
    location: '서울특별시동부여성발전센터 D스튜디오',
    author: '김기현',
    keywords: ['AX융합', '데이터 기반 기획', 'AI 리터러시', '파이썬 데이터 분석', '여성 취업교육', '포트폴리오', '강의 현장'],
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
          'OpenAlex API로 확인한 2024년 이후 연구들도 이 교육의 방향과 맞닿아 있습니다. OECD의 성인역량 조사 보고서(2024)는 성인의 문해력, 수리력, 적응적 문제해결력이 고용, 임금, 지속학습의 기반이 된다고 설명합니다.',
          '2025년 BMC Psychology에 실린 연구는 AI 태도와 AI 리터러시가 진로 자기효능감과 구직 불안 사이에서 중요한 매개 역할을 한다고 분석했습니다.'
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
          '파이썬 데이터 분석과 데이터 기반 예측은 단순한 기술 훈련이 아닙니다. 실무자는 데이터를 통해 문제를 발견하고, 패턴을 해석하고, 의사결정을 제안할 수 있어야 합니다.',
          '생성형 AI와 고용가능성에 관한 2024년 연구도 교육 현장에서 생성형 AI를 윤리적 기준과 학습 목적 안에서 활용하도록 돕는 것이 필요하다는 시사점을 줍니다.'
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
          '이번 교육의 방향은 AI를 잘 쓰는 사람에서 멈추지 않습니다. AI와 데이터로 더 좋은 기획을 할 수 있는 사람을 목표로 합니다.',
          '취업을 준비하는 과정에서 가장 강력한 증거는 무엇을 배웠는가보다 무엇을 만들어냈는가입니다. 참여자들은 교육 과정에서 배운 AI, 데이터 분석, 기획, 발표 역량을 하나의 결과물로 정리하며 자신의 실무 가능성을 보여주게 됩니다.'
        ]
      },
      {
        heading: '좋은 교육은 스스로 질문하게 만드는 일입니다',
        paragraphs: [
          'AX 시대의 기획자는 기술자만도, 문서 작성자만도 아닙니다. 데이터를 읽고, 사람의 문제를 이해하고, AI를 협업 도구로 활용하며, 실행 가능한 제안을 만드는 사람입니다.',
          '랩리워크는 이번 교육을 통해 참여자들이 AI와 데이터를 두려워해야 할 변화가 아니라, 자신의 가능성을 넓히는 도구로 경험할 수 있도록 함께하고 있습니다.'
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
    path: '/field-notes/kpc-ai-job-redesign-agent-course',
    title: 'AI 시대의 직무재설계와 AI 에이전트 활용 과정에 랩리워크가 함께합니다',
    description: '한국생산성본부의 「AI 시대의 직무재설계와 AI 에이전트 활용」 과정은 AI에 맡길 일과 사람이 집중해야 할 핵심 가치를 구분하고, 실무형 AI 에이전트를 직접 기획하는 교육입니다.',
    category: '강의 현장',
    datePublished: '2026-06-02',
    dateModified: '2026-06-02',
    location: '한국생산성본부',
    author: '김기현',
    keywords: ['AI 직무재설계', 'AI 에이전트', '생성형 AI 교육', '업무 생산성', '직무혁신', '강의 현장'],
    sections: [
      {
        heading: 'AI를 쓰는 법보다 중요한 것은 일을 다시 설계하는 법입니다',
        paragraphs: [
          '생성형 AI의 확산은 단순히 새로운 도구를 배우는 문제를 넘어, 우리가 맡은 직무와 일하는 방식을 다시 정의해야 하는 과제로 이어지고 있습니다. 이제 중요한 질문은 AI를 사용할 수 있는가가 아니라 내 업무 중 무엇을 AI와 함께 재설계할 것인가입니다.',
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
          '특히 AI 활용에 대한 막연한 기대나 불안을 넘어, 개인의 역할과 경쟁력을 새롭게 정의하는 데 초점을 둡니다. AI가 업무를 대체하는 것이 아니라 구성원이 더 가치 있는 판단과 설계에 집중하도록 돕는 파트너가 될 수 있도록 사례와 실습 중심으로 접근합니다.'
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
          '랩리워크는 이번 과정을 통해 참가자들이 AI를 도구로 익히는 데서 멈추지 않고, 자신의 업무를 재설계하고 AI 에이전트를 실무에 적용하는 구체적인 방법을 가져갈 수 있도록 돕겠습니다.',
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

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripTags(value) {
  return String(value).replace(/<[^>]*>/g, '');
}

function jsonScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('</', '<\\/')}</script>`;
}

function absoluteUrl(url) {
  return String(url).startsWith('http') ? url : `${site.url}${url}`;
}

function injectMeta(html, route, schemaScripts, bodyHtml) {
  const canonical = `${site.url}${route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const keywords = escapeHtml(route.keywords?.join(', ') || 'AI HRD 교육, 생성형 AI 교육, 조직문화, 변화관리, 랩리워크');
  const headExtra = `
  <link rel="canonical" href="${canonical}" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="keywords" content="${keywords}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:type" content="${['/blog', '/field-notes', '/services'].includes(route.path) || route.path.startsWith('/service/') || route.path.startsWith('/programs/') ? 'website' : 'article'}" />
  <meta property="og:site_name" content="${site.name}" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  ${schemaScripts.join('\n  ')}`;

  return html
    .replace(/<link rel="canonical"[^>]*>\s*/g, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>\s*/g, '')
    .replace(/<meta name="keywords"[^>]*>\s*/g, '')
    .replace(/<meta property="og:title"[^>]*>\s*/g, '')
    .replace(/<meta property="og:description"[^>]*>\s*/g, '')
    .replace(/<meta property="og:url"[^>]*>\s*/g, '')
    .replace(/<meta property="og:type"[^>]*>\s*/g, '')
    .replace(/<meta name="twitter:title"[^>]*>\s*/g, '')
    .replace(/<meta name="twitter:description"[^>]*>\s*/g, '')
    .replace(/<script type="application\/ld\+json">\s*\{[\s\S]*?"@type"\s*:\s*"FAQPage"[\s\S]*?<\/script>\s*/g, '')
    .replace('</head>', `${headExtra}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
}

function layout(content) {
  return `<main style="font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:880px;margin:0 auto;padding:48px 20px;line-height:1.75;color:#172033">
  <header style="margin-bottom:32px;border-bottom:1px solid #e2e8f0;padding-bottom:16px">
    <nav aria-label="주요 메뉴" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
      <a href="/" style="color:#1d4ed8;font-weight:700">랩리워크 홈</a>
      <a href="/services" style="color:#334155">서비스 소개</a>
      <a href="/programs/work-redesign" style="color:#334155">AI Work Redesign</a>
      <a href="/programs/kpi-governance" style="color:#334155">3-KPI 성과관리</a>
      <a href="/programs/domain-agent-d3" style="color:#334155">도메인 에이전트·D3</a>
      <a href="/programs/ax-leadership" style="color:#334155">AX 리더십</a>
      <a href="/blog" style="color:#334155">인사이트</a>
    </nav>
  </header>
  ${content}
</main>`;
}

function articleBody(post) {
  const sections = post.sections.map(section => `
    <section>
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('\n')}
    </section>`).join('\n');

  const takeaways = post.takeaways.map(item => `<li>${escapeHtml(item)}</li>`).join('\n');
  const citations = post.citations.length
    ? `<section><h2>출처</h2><ol>${post.citations.map(citation => `<li><a href="${citation.url}">${escapeHtml(citation.text)}</a></li>`).join('\n')}</ol></section>`
    : '';

  return layout(`
    <article>
      <p style="color:#2563eb;font-weight:700">${escapeHtml(post.category)} · ${escapeHtml(post.datePublished)}</p>
      <h1>${escapeHtml(post.title)}</h1>
      <p><strong>${escapeHtml(post.description)}</strong></p>
      ${sections}
      <section><h2>핵심 정리</h2><ul>${takeaways}</ul></section>
      ${citations}
    </article>`);
}

function blogBody() {
  const allEntries = [...posts, ...fieldNotePosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const cards = allEntries.map(post => `
    <article>
      <p style="color:#2563eb;font-weight:700">${escapeHtml(post.category)} · ${escapeHtml(post.datePublished)}</p>
      <h2><a href="${post.path}">${escapeHtml(post.title)}</a></h2>
      <p>${escapeHtml(post.description)}</p>
    </article>`).join('\n');

  return layout(`
    <h1>AX 연구 · 현장 인사이트</h1>
    <p>${escapeHtml(blogPage.description)}</p>
    ${cards}`);
}

function fieldNotePostBody(post) {
  const sections = post.sections.map(section => `
    <section>
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('\n')}
      ${section.image ? `<figure><img src="${section.image.src}" alt="${escapeHtml(section.image.alt)}" style="max-width:100%;height:auto;border-radius:20px" /><figcaption>${escapeHtml(section.image.caption)}</figcaption></figure>` : ''}
    </section>`).join('\n');
  const applicationGuide = post.applicationGuide || (post.link ? '교육 일정, 장소, 신청 방법은 한국생산성본부 과정 상세 페이지에서 확인하실 수 있습니다.' : '');
  const linkBlock = applicationGuide ? `
      <section>
        <h2>과정 신청 및 상세 안내</h2>
        <p>${escapeHtml(applicationGuide)}</p>
        ${post.link ? `<p><a href="${post.link.href}">${escapeHtml(post.link.label)}</a></p>` : ''}
      </section>` : '';
  const posterBlock = post.poster
    ? `<figure><img src="${post.poster.src}" alt="${escapeHtml(post.poster.alt)}" style="max-width:100%;height:auto;border-radius:20px" /><figcaption>${escapeHtml(post.poster.caption)}</figcaption></figure>`
    : '';

  return layout(`
    <article>
      <p style="color:#2563eb;font-weight:700">${escapeHtml(post.category)} · ${escapeHtml(post.datePublished)} · ${escapeHtml(post.location)}</p>
      <h1>${escapeHtml(post.title)}</h1>
      <p><strong>${escapeHtml(post.description)}</strong></p>
      ${sections}
      ${linkBlock}
      ${posterBlock}
    </article>`);
}

function articleSchema(post) {
  const canonical = `${site.url}${post.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    inLanguage: 'ko-KR',
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    mainEntityOfPage: canonical,
    url: canonical,
    articleSection: post.category,
    keywords: post.keywords,
    author: {
      '@type': post.author === site.name ? 'Organization' : 'Person',
      name: post.author
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      alternateName: site.alternateName,
      url: site.url,
      email: site.email
    },
    citation: post.citations.map(citation => citation.url),
    about: post.keywords.map(keyword => ({ '@type': 'Thing', name: keyword })),
    articleBody: stripTags(articleBody(post))
  };
}

function fieldNotePostSchema(post) {
  const canonical = `${site.url}${post.path}`;
  const images = [
    ...post.sections.flatMap(section => section.image ? [section.image.src] : []),
    ...(post.poster ? [post.poster.src] : [])
  ].map(absoluteUrl);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    inLanguage: 'ko-KR',
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    mainEntityOfPage: canonical,
    url: canonical,
    articleSection: post.category,
    keywords: post.keywords,
    image: images,
    author: {
      '@type': post.author === site.name ? 'Organization' : 'Person',
      name: post.author
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      alternateName: site.alternateName,
      url: site.url,
      email: site.email
    },
    ...(post.citations?.length ? { citation: post.citations.map(c => c.url) } : {}),
    about: post.keywords.map(keyword => ({ '@type': 'Thing', name: keyword })),
    articleBody: stripTags(fieldNotePostBody(post))
  };
}

function breadcrumbSchema(route, label) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '홈', item: site.url },
      { '@type': 'ListItem', position: 2, name: '인사이트', item: `${site.url}/blog` },
      ...(route.path === '/blog' ? [] : [{ '@type': 'ListItem', position: 3, name: label, item: `${site.url}${route.path}` }])
    ]
  };
}

function blogSchema() {
  const allEntries = [...posts, ...fieldNotePosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: blogPage.title,
    description: blogPage.description,
    url: `${site.url}/blog`,
    inLanguage: 'ko-KR',
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: site.url
    },
    blogPost: allEntries.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${site.url}${post.path}`,
      datePublished: post.datePublished
    }))
  };
}

async function writeRoute(routePath, html) {
  const filePath = routePath === '/' ? join(dist, 'index.html') : join(dist, routePath.slice(1), 'index.html');
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, html, 'utf8');
}

const heroMetrics = [
  { value: '200+', label: '교육 · 컨설팅 프로젝트' },
  { value: '20+', label: '협력 기업 · 공공기관' },
  { value: '6+', label: '주요 대기업 AX 워크숍·자문' }
];

const marketShifts = [
  {
    number: '01',
    eyebrow: 'PAIN POINT 01 · 도입 대비 성과 부재',
    title: '툴은 깔았지만 ROI와 설명책임이 보이지 않는다',
    summary: '사내에 AI 계정을 배포하고 특강을 돌려도, 실제 팀 단위 업무 시간과 인력 운영에 어떤 변화가 생겼는지 숫자로 설명할 기준이 없습니다.',
    implication: '개인 툴 활용 → 팀 단위 업무 흐름 해체와 공수(FTE) 재설계'
  },
  {
    number: '02',
    eyebrow: 'PAIN POINT 02 · 개인과 팀 업무의 단절',
    title: '개인 프롬프트 학습만으로는 업무 재구성이 안 된다',
    summary: '개인이 툴 사용법을 익혀도 부서의 보고 체계와 승인·검토 흐름이 그대로면 일은 바뀌지 않습니다. 숙련자의 판단 기준을 팀 워크플로우에 녹여야 합니다.',
    implication: '기능 습득 → 숙련자 판단 기준 객관화(Objectify) 및 과업 4분류'
  },
  {
    number: '03',
    eyebrow: 'PAIN POINT 03 · 기여 역설과 Shadow AI',
    title: 'AI로 일을 줄이면 내 자리가 줄어드는 구조적 모순',
    summary: '구성원이 AI로 업무 시간을 단축할수록 역할 축소나 불이익을 우려하면, 노하우와 에이전트를 숨겨 쓰고(Shadow AI) 공유를 기피하게 됩니다.',
    implication: '단순 인원 감축 압박 → 구성원·AI·상호작용 3-KPI 분리 평가'
  }
];

const domainSteps = [
  { letter: 'D', name: 'Discover', title: '업무 · 문제 발견', phase: '진단', description: '팀의 실제 업무를 과업 단위로 빠짐없이 분해하고 소요 시간·빈도·병목 지점을 파악합니다.', deliverable: '팀 업무 인벤토리 · 기준 공수표' },
  { letter: 'O', name: 'Objectify', title: '판단 기준 객관화', phase: '진단', description: '숙련자가 머릿속으로 수행하던 암묵적 판단 기준과 검증 조건을 설명 가능한 규칙으로 꺼냅니다.', deliverable: '현업 판단 기준 카드' },
  { letter: 'M', name: 'Map', title: '데이터 · 과업 4분류 매핑', phase: '재설계', description: '필요한 데이터의 위치·보안 접근성을 점검하고 모든 과업을 4분류(없앨·맡길·도울·남길 일)로 배치합니다.', deliverable: '자료 흐름 지도 · 과업 4분류표' },
  { letter: 'A', name: 'Accountable', title: '권한과 책임 경계 설정', phase: '재설계', description: 'AI에 위임할 범위와 인간이 최종 검토·승인해야 할 예외(Exception) 조건 및 책임자를 정의합니다.', deliverable: '검토 · 예외 책임 기준표' },
  { letter: 'I', name: 'Integrate', title: '사람–AI 협업 통합', phase: '적용·확산', description: '사내 AI 환경과 보안 기준 안에서 자동화·에이전트 MVP를 실제 팀 워크플로우에 결합합니다.', deliverable: 'To-Be 워크플로우 · 에이전트 MVP' },
  { letter: 'N', name: 'Navigate', title: '정착 · 성과 귀속 · 확산', phase: '적용·확산', description: '적용 전후 공수·품질 효과를 측정하고 3대 KPI와 연계해 조직 전반으로 확산 가능한 Playbook을 구축합니다.', deliverable: '효과 측정 리포트 · 확산 Playbook' }
];

const taskQuadrant = [
  { label: '없앨 일 (Eliminate)', criterion: '결과를 소비하는 의사결정이 없거나 다른 절차에서 이미 중복 생산되는 보고·관행 업무', action: 'AI를 붙이기 전에 과감히 폐기하여 조직의 순수 여력을 먼저 확보합니다.' },
  { label: '맡길 일 (Delegate to AI)', criterion: '입력과 출력 형식이 명확하고, 규칙을 언어로 설명할 수 있으며 결과 검증이 빠른 반복 과업', action: '사내 AI 플랫폼·자동화 스크립트·에이전트에 전담 위임합니다.' },
  { label: '도울 일 (Co-work / Augment)', criterion: '최종 해석과 맥락 판단은 사람이 해야 하지만, AI가 탐색·비교·초안 범위를 넓혀줄 수 있는 과업', action: 'AI가 1차 분석·이상치 탐지를 수행하고 사람이 핵심 판단만 내립니다.' },
  { label: '남길 일 (Human Core)', criterion: '조직의 맥락, 이해관계자 조율, 윤리적 책임, 고부가가치 전략 판단이 결합된 핵심 과업', action: '절감된 시간을 이 영역으로 재배치하여 팀의 실질적 성과를 높입니다.' }
];

const threeKpiRows = [
  { name: '구성원 KPI', target: '구성원 개인·팀', purpose: '구성원이 수행하는 직무 본연의 직접 성과 측정', examples: '의사결정 품질, 이해관계자 만족도, 핵심 과제 달성률' },
  { name: 'AI KPI', target: 'AI 에이전트 · 자동화', purpose: '도입된 AI 워크플로우가 직접 창출한 효율·품질 측정', examples: '과업 처리시간 단축률, 산출량, 오류·재작업 감소율' },
  { name: '상호작용 KPI (DOMAIN)', target: 'AI 가치에 기여한 구성원', purpose: 'AI 설계·지식 객관화·검증·운영 유지보수에 대한 인간 기여 인정', examples: '문제 정의, 판단 기준 카드화, 사내 재사용성(Star), 성능 고도화' }
];

const expertsSummary = [
  { name: '윤지연', title: '데이터와 사람을 잇는 HRD 전문가', summary: '교육공학 석사와 빅데이터(비즈니스인포매틱스) 박사 과정을 통해 인적자원개발(HRD)과 데이터 과학의 융합을 실현하는 전문가입니다. 정량적 데이터 분석 역량과 정성적 코칭·퍼실리테이션 역량(KPC)을 겸비하여 조직의 실질적인 변화를 지원합니다.' },
  { name: '김기현', title: '데이터로 진단하고, AI로 설계하며, 교육으로 성과를 만듭니다.', summary: '한양대학교 MBA 석사와 비즈니스 인포메틱스(빅데이터 전공) 박사 과정을 수료하며 데이터 과학과 경영 전략의 융합을 실현하는 전문가입니다. 생성형 AI 교육, 빅데이터 분석, 창업 전략 등 기업과 스타트업의 실질적인 성과 창출을 돕는 맞춤형 교육을 제공합니다.' },
  { name: '이창현', title: '데이터로 AI 성과와 의사결정을 설계하는 MIS 박사', summary: '한양대학교 경영학부 MIS 학·석·박사 출신 데이터·AI 전략 연구자로, Human-AI 증강과 AI 투명성·신뢰 형성 분야 SSCI Q1 저널 논문과 AI·데이터 특허를 보유하고 있습니다. 업무 진단 데이터 분석과 AI·구성원 성과관리 구조 설계, 파일럿 효과 측정을 이끕니다.' },
  { name: '남미진', title: '개인과 조직의 잠재력을 ON하는 코칭전문가', summary: '비즈니스 코칭 분야에서 15년간 100개 이상의 기업 프로젝트를 수행하며 현장 중심의 데이터와 노하우를 축적해 온 코칭 전문가입니다. 심리학 기반의 깊이 있는 통찰을 통해 지속가능한 행동 변화와 전략적 HRD 솔루션을 제공합니다.' },
  { name: '정상은', title: '개인과 조직의 성장을 돕는 HRD전문가', summary: '조직개발과 리더십 코칭을 기반으로 개인·임원·팀·조직 단위의 변화를 설계해 온 코치·퍼실리테이터입니다. 버크만 진단 기반 코칭과 팀코칭을 통해 실제 현업 성과와 협업 방식을 변화시키는 데 집중합니다.' }
];

const homeFaqs = [
  {
    question: '기존 생성형 AI 툴 교육과 랩리워크의 AI Work Redesign은 무엇이 다른가요?',
    answer: '개인 단위의 프롬프트나 툴 기능 학습만으로는 팀의 보고 체계와 일의 흐름이 바뀌지 않습니다. 랩리워크는 DOMAIN 6단계 방법론으로 팀 업무를 과업 단위로 분해하고, 없앨 일·맡길 일·도울 일·남길 일의 과업 4분류를 통해 절감 공수와 핵심 업무 재배치 기준을 함께 설계합니다.'
  },
  {
    question: '구성원–AI 통합 성과관리(3대 KPI)는 왜 필요한가요?',
    answer: '구성원이 AI로 업무 시간을 줄일수록 본인의 역할이나 평가 입지가 줄어드는 ‘기여로 인한 자기 대체’ 역설이 발생하면 AI를 숨겨 쓰거나(Shadow AI) 지식 공유를 기피하게 됩니다. 구성원 KPI, AI KPI, 상호작용(DOMAIN) KPI를 분리 측정하면 AI 기여 가치를 정당하게 인정하면서 합리적인 인력 운영이 가능합니다.'
  },
  {
    question: 'DOMAIN 6단계 방법론은 어떤 순서로 진행되나요?',
    answer: 'Discover(업무·문제 발견), Objectify(숙련자 판단 기준 객관화), Map(데이터·과업 4분류 매핑), Accountable(AI 권한과 인간 검토·예외 책임 경계 설정), Integrate(사람–AI 협업 워크플로우 통합), Navigate(효과 측정과 전사 확산 Playbook 구축)의 6단계로 진행됩니다.'
  },
  {
    question: '사내 보안 환경이나 비개발 직군에서도 도입할 수 있나요?',
    answer: '가능합니다. 랩리워크는 특정 외부 툴에 종속되지 않고 고객사가 보유한 사내 AI 플랫폼과 보안 기준 안에서 설계합니다. 비전공 실무자도 숙련자의 판단 기준을 구조화해 D3 의사결정 및 AI 에이전트 워크플로우를 현업에 적용할 수 있도록 지원합니다.'
  }
];

const serviceCards = [
  {
    title: 'AI Work Redesign · 에이전트 교육',
    domainSubModule: 'DOMAIN 하위 체계 01 · AX 역량·업무 재설계',
    href: '/service/org-training',
    description: '단순 툴 사용법을 넘어 DOMAIN 6단계와 D3 방법론을 기반으로 도메인 AI 에이전트 워크플로우와 데이터 의사결정 역량을 구축합니다.'
  },
  {
    title: '직무 재설계 · 잡 크래프팅 워크숍',
    domainSubModule: 'DOMAIN 하위 체계 02 · 과업 4분류',
    href: '/service/job-crafting',
    description: '팀 업무를 과업 4분류(없앨·맡길·도울·남길 일)로 해체하고, 구성원이 고부가가치 핵심 업무와 일의 의미를 재정의하도록 설계합니다.'
  },
  {
    title: 'AX 성과관리 · 조직문화 변화관리',
    domainSubModule: 'DOMAIN 하위 체계 03 · 3-KPI 통합 성과관리',
    href: '/service/ax-transformation',
    description: '구성원–AI 통합 3-KPI와 예외 책임 경계를 설계하여 ‘기여로 인한 자기 대체’ 역설과 Shadow AI 리스크를 해결합니다.'
  }
];

const programLinks = [
  { path: '/programs/work-redesign', label: '01. AI Work Redesign 파일럿 & 워크숍 (DOMAIN 6단계)' },
  { path: '/programs/kpi-governance', label: '02. 구성원–AI 통합 성과관리 & 인력 운영 자문 (3대 KPI)' },
  { path: '/programs/domain-agent-d3', label: '03. 도메인 AI 에이전트 워크플로우 & D3 실전 과정' },
  { path: '/programs/ax-leadership', label: '04. AX 리더십 · 조직문화 변화관리 & 직무재설계' }
];

const serviceLinks = [
  { path: '/service/org-training', label: 'AI Work Redesign · 도메인 에이전트 교육' },
  { path: '/service/job-crafting', label: '직무 재설계 · 잡 크래프팅 워크숍' },
  { path: '/service/ax-transformation', label: 'AX 성과관리 · 조직문화 변화관리 자문' }
];

const serviceRoutes = [
  {
    path: '/services',
    eyebrow: 'Lab Re:work · DOMAIN Solution',
    title: '서비스 소개 | DOMAIN 기반 업무 재설계 · 과업 4분류 · 3-KPI - 랩리워크',
    description: '랩리워크의 자체 방법론 DOMAIN과 3대 하위 체계(AX 역량·업무 재설계, 과업 4분류, 3-KPI 통합 성과관리) 기반 자문·교육 서비스를 소개합니다.',
    keywords: ['DOMAIN 방법론', 'AX 역량·업무 재설계', '과업 4분류', '3-KPI', '랩리워크'],
    heading: 'AI로 달라진 업무 환경, DOMAIN 솔루션으로 해결합니다',
    summary: '랩리워크는 특정 툴 기능 교육이 아니라 고객사의 실제 업무와 판단 기준에서 출발하는 Domain First, AI Inside 원칙 아래 DOMAIN 6단계 방법론과 3대 하위 체계를 결합해 팀 단위의 업무 재구성, 과업 4분류 재배치, 구성원–AI 통합 성과관리를 설계합니다.',
    sections: [
      {
        heading: 'DOMAIN 3대 하위 체계 및 서비스 영역',
        items: serviceCards.map(s => ({ title: s.title, href: s.href, text: `${s.domainSubModule} — ${s.description}` }))
      },
      {
        heading: 'DOMAIN 6단계 실행 프로세스',
        list: domainSteps.map(s => `${s.letter}. ${s.name} (${s.title} · ${s.phase}): ${s.description} [산출물: ${s.deliverable}]`)
      },
      {
        heading: '과업 4분류 매트릭스',
        list: taskQuadrant.map(q => `${q.label}: ${q.criterion} → ${q.action}`)
      },
      {
        heading: '구성원–AI 3대 KPI 통합 성과관리',
        list: threeKpiRows.map(k => `${k.name} (대상: ${k.target}): ${k.purpose} — 예시: ${k.examples}`)
      },
      {
        heading: '핵심 프로그램 4종 상세 보기',
        items: programLinks.map(p => ({ title: p.label, href: p.path, text: '세부 커리큘럼, 대상, 기간 및 핵심 산출물 보기' }))
      }
    ],
    relatedLinks: [
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 전체 보기' }
    ]
  },
  {
    path: '/service/org-training',
    eyebrow: 'AI WORK REDESIGN & DOMAIN AGENT',
    domainSubModule: 'DOMAIN 하위 체계 01 · AX 역량·업무 재설계',
    title: 'AI Work Redesign · 도메인 에이전트 교육 | AX 역량·업무 재설계 & D3 - 랩리워크',
    description: 'DOMAIN 6단계와 D3 데이터 의사결정 프레임을 결합해 현업에서 바로 작동하는 도메인 AI 에이전트 워크플로우를 구축합니다.',
    keywords: ['AX 역량·업무 재설계', '도메인 AI 에이전트', 'D3 의사결정', '랩리워크'],
    heading: 'AI Work Redesign · 도메인 에이전트 교육',
    summary: '개인의 프롬프트 실습에서 끝나는 교육을 넘어, 팀의 업무 맥락과 숙련자 판단 기준을 AI 에이전트 및 D3 데이터 의사결정 워크플로우로 통합합니다.',
    meta: [
      { label: '권장 대상', value: '현업 실무진, 사업·서비스 기획자, 데이터 기반 의사결정 담당자' },
      { label: '권장 기간', value: '2일 집중 과정(14~16H) 또는 팀 맞춤형 PBL 워크숍' }
    ],
    sections: [
      {
        heading: '이런 조직에 필요합니다',
        list: [
          '전사에 유료 AI 계정을 배포했으나 메일 초안 외에 핵심 업무 활용률이 정체되어 있는 경우',
          '현업 비개발 직군이 데이터 분석과 AI 에이전트 제작에 심리적·기술적 장벽을 느끼는 경우',
          '교육 수료 후 실제 팀 업무에 적용되는 산출물이나 ROI가 남지 않는 경우'
        ]
      },
      {
        heading: '랩리워크 접근 방식',
        list: [
          '1. 업무 맥락 및 판단 기준 발굴: 일반 사례가 아닌 고객사 직무의 실제 과업과 숙련자 판단 기준(Objectify)에서 출발합니다.',
          '2. 사내 환경 맞춤형 에이전트 & D3 실습: 사내 LLM·코파일럿·파이썬 환경 안에서 바로 실행 가능한 에이전트 MVP와 1-Page 리포트를 만듭니다.',
          '3. 검증 및 현업 정착 멘토링: AI 환각 검증 기준과 인간 검토 예외 조건을 수립하고 2~4주 후속 적용을 점검합니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          '과업 4분류 기반 To-Be 워크플로우',
          '현업 적용 AI 에이전트 MVP',
          'D3 1-Page 의사결정 리포트'
        ]
      }
    ],
    relatedLinks: [
      { href: '/programs/domain-agent-d3', label: '연계 프로그램: 03. 도메인 AI 에이전트 워크플로우 & D3 실전 과정' },
      ...serviceLinks.filter(s => s.path !== '/service/org-training').map(s => ({ href: s.path, label: `다른 서비스: ${s.label}` })),
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  },
  {
    path: '/service/job-crafting',
    eyebrow: 'JOB CRAFTING & WORK DECOMPOSITION',
    domainSubModule: 'DOMAIN 하위 체계 02 · 과업 4분류',
    title: '직무 재설계 · 잡 크래프팅 워크숍 | 과업 4분류 기반 업무 재편 - 랩리워크',
    description: '팀의 업무를 과업 4분류(없앨·맡길·도울·남길 일)로 분해하고 Desire 프리즘 진단을 결합해 고부가가치 핵심 업무로 재배치하는 워크숍입니다.',
    keywords: ['과업 4분류', '잡 크래프팅', '직무 재설계', 'Desire 프리즘', '랩리워크'],
    heading: '직무 재설계 · 잡 크래프팅 워크숍',
    summary: '팀의 업무를 과업 4분류(없앨 일 · 맡길 일 · 도울 일 · 남길 일)로 정밀하게 분해하고, 구성원이 주도적으로 고부가가치 역할을 설계하도록 돕습니다.',
    meta: [
      { label: '권장 대상', value: 'AX 추진 조직, 현업 팀장·실무진, HRD·조직문화 담당자' },
      { label: '권장 기간', value: '1일 워크숍(6~8H) 또는 8~10주 파일럿 병행' }
    ],
    sections: [
      {
        heading: '이런 조직에 필요합니다',
        list: [
          '관행적 중복 보고와 단순 취합 업무 때문에 핵심 전략 업무에 쓸 시간이 부족한 조직',
          'AI 도입으로 내 직무 가치가 줄어들지 않을까 구성원의 불안과 소극적 태도가 커지는 경우',
          '부서별 특성이 달라 전사 공통의 업무 재설계 표준 프레임을 잡기 어려운 경우'
        ]
      },
      {
        heading: '랩리워크 접근 방식',
        list: [
          '1. 과업 인벤토리 및 시간 기준값 정리: 팀 단위로 반복·정형, 분석·보고, 전문·기술 과업을 쪼개 실제 공수를 시각화합니다.',
          '2. 현업 주도 과업 4분류 판정: 기계적 직무 분류가 아니라 현업이 직접 없앨 일과 AI 위임, 인간 핵심 과업을 구분합니다.',
          '3. Desire 프리즘 연계 역할 재정의: 구성원의 핵심 직무 욕구(6대 Desire)와 연결해 절감된 시간을 의미 있는 핵심 업무로 재배치합니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          '팀 업무 인벤토리 · 시간 기준표',
          '과업 4분류 판정 시트',
          'Desire 프리즘 기반 직무 재설계 계획'
        ]
      }
    ],
    relatedLinks: [
      { href: '/programs/work-redesign', label: '연계 프로그램: 01. AI Work Redesign 파일럿 & 워크숍 (DOMAIN 6단계)' },
      ...serviceLinks.filter(s => s.path !== '/service/job-crafting').map(s => ({ href: s.path, label: `다른 서비스: ${s.label}` })),
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  },
  {
    path: '/service/ax-transformation',
    eyebrow: 'AX PERFORMANCE & GOVERNANCE',
    domainSubModule: 'DOMAIN 하위 체계 03 · 3-KPI 통합 성과관리',
    title: 'AX 성과관리 · 조직문화 변화관리 | 구성원-AI 3-KPI - 랩리워크',
    description: '구성원 KPI, AI KPI, 상호작용(DOMAIN) KPI 분리 설계를 통해 기여로 인한 자기 대체 역설과 Shadow AI 리스크를 해소하는 AX 자문입니다.',
    keywords: ['3-KPI', '구성원-AI 성과관리', 'Shadow AI 해소', 'AX 변화관리', '랩리워크'],
    heading: 'AX 성과관리 · 조직문화 변화관리 자문',
    summary: '구성원 KPI · AI KPI · 상호작용(DOMAIN) KPI를 분리 설계하여 AI 활용의 정당한 기여 인정을 보장하고, 합리적 인력 운영과 조직 신뢰를 함께 확보합니다.',
    meta: [
      { label: '권장 대상', value: '경영진, 인사기획·평가보상·HRD·조직개발 리더' },
      { label: '권장 기간', value: '4~12주 자문 및 단일 부서 시범 시연(Mini PoC)' }
    ],
    sections: [
      {
        heading: '이런 조직에 필요합니다',
        list: [
          'AI를 도입했는데 실제로 얼마나 생산성이 높아졌고 어떤 인력 재배치가 필요한지 객관적 기준이 없는 경우',
          'AI로 업무를 줄인 직원이 오히려 불이익을 받을까 봐 노하우와 에이전트를 숨겨 쓰는(Shadow AI) 경우',
          '단기 효율화 압박 속에서 리더와 구성원 간 심리적 안전감과 협업 신뢰가 흔들리는 조직'
        ]
      },
      {
        heading: '랩리워크 접근 방식',
        list: [
          '1. 3-KPI 통합 성과관리 구조 설계: 기존 ERP·HRM 논리를 존중하면서 구성원·AI 직접 성과와 인간의 AI 기여(DOMAIN)를 분리 평가합니다.',
          '2. 단일 부서 시범 시연(Mini PoC): 전사 시스템 개조 전 대표 부서 1곳의 실제 업무로 판단 기준과 역할 보완성 시나리오를 시연·검증합니다.',
          '3. 리더십 · 1on1 변화관리 병행: 성과 귀속 쟁점 관리와 함께 리더의 학습 지향 행동·1on1 코칭 가이드를 조직에 정착시킵니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          '구성원–AI 통합 성과관리 개념 구조도',
          '3-KPI · DOMAIN 평가 기준표',
          '인력 운영 의사결정 가이드 및 쟁점 보고서'
        ]
      }
    ],
    relatedLinks: [
      { href: '/programs/kpi-governance', label: '연계 프로그램: 02. 구성원–AI 통합 성과관리 & 인력 운영 자문 (3대 KPI)' },
      ...serviceLinks.filter(s => s.path !== '/service/ax-transformation').map(s => ({ href: s.path, label: `다른 서비스: ${s.label}` })),
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  },
  {
    path: '/programs/work-redesign',
    eyebrow: 'FLAGSHIP · WORK REDESIGN',
    domainSubModule: 'DOMAIN · AX 역량·업무 재설계 + 과업 4분류',
    title: '01. AI Work Redesign 파일럿 & 워크숍 (DOMAIN 6단계) | 랩리워크',
    description: '팀 단위 업무 해체, 과업 4분류, To-Be 워크플로우, 절감 공수 산정과 확산 Playbook까지 완성하는 플래그십 프로그램입니다.',
    keywords: ['AI Work Redesign', 'DOMAIN 6단계', '과업 4분류', '업무 재설계', '랩리워크'],
    heading: 'AI Work Redesign 파일럿 & 워크숍 (DOMAIN 6단계)',
    tagline: '개인의 툴 사용을 넘어 팀의 업무 흐름을 분해하고, 절감 공수와 핵심 업무 재배치 근거를 설계합니다.',
    summary: '개인에게 생성형 AI 계정을 배포해도 팀의 보고 체계와 검토 흐름이 그대로면 성과는 나오지 않습니다. DOMAIN 6단계 방법론으로 팀의 실제 업무를 과업 단위로 분해하고, 과업 4분류와 예외 책임 경계를 설정해 사내 환경에서 바로 작동하는 To-Be 워크플로우와 확산 Playbook을 완성합니다.',
    meta: [
      { label: '분류', value: '팀 단위 업무 재설계 컨설팅 · 워크숍' },
      { label: '대상', value: 'AX 추진 조직, 현업 팀장 및 실무진, HRD · 변화관리 담당자' },
      { label: '기간', value: '2일 집중 워크숍 (14H) 또는 8~10주 파일럿' }
    ],
    sections: [
      {
        heading: '커리큘럼 · 진행 단계',
        list: [
          'PHASE 01 · D·O (진단) — 업무 해체 및 숙련자 판단 기준 객관화: 팀 업무를 과업 단위로 분해하여 시간·빈도를 기록하고, 숙련자의 암묵적 판단 규칙을 카드 형태로 구조화합니다.',
          'PHASE 02 · M·A (재설계) — 과업 4분류 및 인간–AI 책임 경계 설정: 없앨 일·맡길 일·도울 일·남길 일을 구분하고, AI 결과를 반드시 인간이 재검토해야 하는 예외 조건을 정의합니다.',
          'PHASE 03 · I·N (적용·확산) — 현업 워크플로우 통합 및 효과 측정: 사내 AI 플랫폼 기반 프로토타입을 현업에 2~4주 시범 적용하고, 절감 시간과 핵심업무 전환율을 검증합니다.'
        ]
      },
      {
        heading: '기대 효과 · 달성 목표',
        list: [
          '개인 단위의 파편화된 AI 활용을 팀 단위 워크플로우 재설계로 전환한다.',
          '기계적 직무 분류가 아닌 현업 숙련자의 판단 기준을 토대로 과업 4분류를 직접 수행한다.',
          '단순 시간 절감에 그치지 않고 확보된 여력을 어떤 고부가가치 핵심 업무로 옮길지 실행 계획을 도출한다.'
        ]
      },
      {
        heading: '랩리워크 차별화 포인트',
        list: [
          'Domain First, AI Inside: 특정 툴 기능 설명이 아니라 고객사의 실제 업무와 판단 기준에서 출발합니다.',
          '현업 주도 4분류 설계: 같은 수치 확인 업무도 합계 검증(맡길 일)과 기준 선택(남길 일)을 현업이 직접 구분합니다.',
          '사내 복제 가능한 Playbook: 파일럿 종료 후 사내 퍼실리테이터가 타 부서로 확산할 수 있는 운영 가이드를 함께 남깁니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          '팀 업무 인벤토리 및 기준 공수(As-Is)',
          '과업 4분류표 (없앨·맡길·도울·남길 일)',
          'To-Be 워크플로우 및 예외 검토 기준',
          '절감 공수(FTE) 산정 및 전사 확산 Playbook'
        ]
      }
    ],
    relatedLinks: [
      ...programLinks.filter(p => p.path !== '/programs/work-redesign').map(p => ({ href: p.path, label: `다른 프로그램: ${p.label}` })),
      { href: '/services', label: '전체 서비스 소개 보기' },
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  },
  {
    path: '/programs/kpi-governance',
    eyebrow: 'FLAGSHIP · GOVERNANCE & KPI',
    domainSubModule: 'DOMAIN · 3-KPI 통합 성과관리',
    title: '02. 구성원–AI 통합 성과관리 & 인력 운영 자문 (3-KPI) | 랩리워크',
    description: '구성원 KPI·AI KPI·상호작용 KPI 분리 설계와 단일 부서 시범 시연을 통해 합리적 인력 운영 기준을 수립하는 자문 프로그램입니다.',
    keywords: ['3-KPI', '통합 성과관리', '인력 운영 자문', 'DOMAIN', '랩리워크'],
    heading: '구성원–AI 통합 성과관리 & 인력 운영 자문 (3대 KPI)',
    tagline: 'AI가 만든 성과와 이를 가능하게 한 인간의 기여를 분리 평가해, 합리적 인력 운영과 Shadow AI 해소를 동시에 해결합니다.',
    summary: 'AI로 업무 시간을 단축한 직원이 오히려 평가 불이익이나 역할 축소를 우려하는 ‘기여로 인한 자기 대체’ 역설을 방치하면 조직 혁신은 멈춥니다. 기존 ERP·인사평가 논리를 출발점으로 구성원 KPI, AI KPI, 상호작용(DOMAIN) KPI를 분리 설계하고 팀 내 역할 보완성을 고려한 인력 운영 기준을 수립합니다.',
    meta: [
      { label: '분류', value: '임원 · HR · 경영기획 자문' },
      { label: '대상', value: '경영진(CEO·CHO), 인사기획 · 평가보상 · HRD · 조직개발 리더' },
      { label: '기간', value: '4~12주 자문 및 단일 부서 시범 시연(PoC)' }
    ],
    sections: [
      {
        heading: '커리큘럼 · 진행 단계',
        list: [
          'STEP 01 · 현황 분석 — 기존 KPI · 조직 구조 · AI 활용 현황 진단: 현행 인사평가 지표와 부서별 산출물, 사내 AI 에이전트 활용·유지보수 실태를 분석합니다.',
          'STEP 02 · 기준 설계 — 3대 KPI 분리 및 DOMAIN 기여도 척도화: 구성원·AI 직접 성과와 함께 문제 정의·기준 객관화·에이전트 개발/유지보수 기여(DOMAIN)를 평가하는 산식을 설계합니다.',
          'STEP 03 · 시범 시연 & 가이드 — 대표 부서 시범 적용 및 인력 운영 로직 검증: 실제 부서 사례를 기반으로 통합 평가와 역할 보완성 시나리오를 시연하고, 오남용·보안 쟁점 대응안을 확정합니다.'
        ]
      },
      {
        heading: '기대 효과 · 달성 목표',
        list: [
          '기존 인사평가 시스템의 큰 개조 없이 AI 시대 성과관리 확장 프레임워크를 수립한다.',
          '구성원의 AI 제작·검증·유지보수 기여를 공식 성과로 인정해 Shadow AI를 자발적으로 양지화한다.',
          '개인 서열화가 아닌 팀 내 역할 충족도와 역량 보완성 관점의 인력 재배치 판단 근거를 확보한다.'
        ]
      },
      {
        heading: '랩리워크 차별화 포인트',
        list: [
          '기여로 인한 자기 대체 방지: AI 에이전트를 만들고 고도화한 구성원의 암묵지 기여를 별도 KPI로 보호합니다.',
          '보유 ERP·HRM 존중: 무거운 신규 시스템 구축을 강요하지 않고 현행 평가 논리 위에서 확장 가능한 판단 로직을 설계합니다.',
          '직급·경력 공정성 반영: 커리어 패스별 기준 차이와 성과 귀속·이중 집계 방지 원칙을 함께 설계합니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          '구성원–AI 통합 성과관리 개념 구조(EA)',
          '3대 KPI 평가 척도 및 부서별 DOMAIN 기준표',
          '단일 부서 시범 적용(Mini PoC) 시연 리포트',
          '인력 운영 의사결정 가이드 및 거버넌스 쟁점 보고서'
        ]
      }
    ],
    relatedLinks: [
      ...programLinks.filter(p => p.path !== '/programs/kpi-governance').map(p => ({ href: p.path, label: `다른 프로그램: ${p.label}` })),
      { href: '/services', label: '전체 서비스 소개 보기' },
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  },
  {
    path: '/programs/domain-agent-d3',
    eyebrow: 'FLAGSHIP · AGENT & D3',
    domainSubModule: 'DOMAIN · AX 역량·업무 재설계 (에이전트·D3)',
    title: '03. 도메인 AI 에이전트 워크플로우 & D3 실전 과정 | 랩리워크',
    description: '숙련자 판단 기준을 반영한 업무 에이전트 구축과 D3 데이터 기반 1-Page 의사결정 리포트를 완성하는 실전 트랙입니다.',
    keywords: ['도메인 AI 에이전트', 'D3', 'Data-Driven Decision', '2줄 파이썬', '랩리워크'],
    heading: '도메인 AI 에이전트 워크플로우 & D3 실전 과정',
    tagline: '사내 도메인 맥락을 녹인 업무 에이전트 구축과 데이터 기반 1-Page 의사결정(D3) 역량을 한 번에 완성합니다.',
    summary: '비개발자 실무자가 복잡한 코딩 문법 대신 숙련자의 판단 기준(Objectify)과 데이터 흐름(Map)을 구조화해 실제 업무 에이전트 MVP를 설계합니다. 함께 결합된 D3(Data-Driven Decision Design) 모듈에서는 2줄 마스터 코드와 생성형 AI 협업으로 통계·공공/사내 데이터에서 1-Page 의사결정 리포트를 완성합니다.',
    meta: [
      { label: '분류', value: '실무자 · 기획자 · 분석가 실전 트랙' },
      { label: '대상', value: '현업 실무자, 사업·서비스 기획자, 데이터 기반 보고·의사결정 담당자' },
      { label: '기간', value: '14~16시간 (2일 집중 또는 PBL 코호트)' }
    ],
    sections: [
      {
        heading: '커리큘럼 · 진행 단계',
        list: [
          'TRACK A · AGENT WORKFLOW — 도메인 맥락 기반 에이전트 설계 및 사내 도구 구축: 업무 사슬(Task Chaining) 구간을 발굴해 프롬프트·사내 플랫폼·노코드 기반의 실무 에이전트를 직접 제작하고 검증합니다.',
          'TRACK B · D3 DECISION DESIGN — 통계 직관 · 2줄 파이썬 · AI 협업 리포팅: 종속/독립변수 문제 정의(D1) → 2줄 마스터 코드 실행 및 p-value·R² 해석(D2) → So-What 래더링 기반 1-Page 리포트(D3)를 완성합니다.',
          'TRACK C · QUALITY & AUDIT — AI 환각 검증과 비판적 의사결정 훈련: 생성형 AI의 분석 결과를 그대로 수용하지 않고 원천 데이터와 예외 조건으로 교차 검증하는 실무 습관을 내재화합니다.'
        ]
      },
      {
        heading: '기대 효과 · 달성 목표',
        list: [
          '단발성 질의응답을 넘어 연속된 업무 과업을 처리하는 도메인 에이전트 워크플로우를 구축한다.',
          '비전공자도 데이터의 인과구조와 기초 통계량을 실무 언어로 번역해 의사결정 근거로 제시한다.',
          '교육 종료 즉시 현업 보고서와 업무 파이프라인에 투입 가능한 산출물을 손에 쥔다.'
        ]
      },
      {
        heading: '랩리워크 차별화 포인트',
        list: [
          '사내 보안 환경 맞춤 설계: 코파일럿·사내 LLM·Google Colab 등 조직의 허용 환경에 맞춰 실습 스택을 유연하게 구성합니다.',
          '문법 대신 문제 정의와 해석: 코딩 진입장벽은 마스터 템플릿으로 낮추고, 현업 가설 수립과 결과 검증에 집중합니다.',
          '즉시 활용 산출물 중심: 수료가 목표가 아닌 실제 작동하는 에이전트 MVP와 1-Page 리포트 시연으로 마무리합니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          '내 업무 맞춤형 AI 에이전트 / 자동화 워크플로우 MVP',
          '인간 최종 검토·예외 처리 체크리스트',
          'D3 (Data-Driven Decision) 1-Page 인사이트 리포트'
        ]
      }
    ],
    relatedLinks: [
      ...programLinks.filter(p => p.path !== '/programs/domain-agent-d3').map(p => ({ href: p.path, label: `다른 프로그램: ${p.label}` })),
      { href: '/services', label: '전체 서비스 소개 보기' },
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  },
  {
    path: '/programs/ax-leadership',
    eyebrow: 'FLAGSHIP · LEADERSHIP & CULTURE',
    domainSubModule: 'DOMAIN · AX 역량·업무 재설계 (리더십·변화관리)',
    title: '04. AX 리더십 · 조직문화 변화관리 & 직무재설계 | 랩리워크',
    description: 'AI 전환기 심리적 안전감과 Desire 프리즘 기반 잡 크래프팅, 리더 1on1 코칭 가이드를 설계하는 변화관리 솔루션입니다.',
    keywords: ['AX 리더십', '조직문화 변화관리', '잡 크래프팅', 'Desire 프리즘', '1on1 코칭'],
    heading: 'AX 리더십 · 조직문화 변화관리 & 직무재설계',
    tagline: 'AI 도입기 구성원의 불안을 심리적 안전감과 자발적 직무 몰입(Job Crafting)으로 전환하는 리더십 솔루션입니다.',
    summary: 'AI 전환의 성패는 기술 스펙이 아니라 구성원의 심리적 안전감과 리더의 학습 지향 행동에서 갈립니다. 자체 개발 동기 진단 도구(Desire 프리즘)와 잡 크래프팅 프레임워크를 기반으로 구성원이 AI를 위협이 아닌 성장 파트너로 재정의하게 돕고, 리더에게는 AI 시대 1on1 코칭 및 역할 재조정 실행 가이드를 제공합니다.',
    meta: [
      { label: '분류', value: '임원 · 리더 · 조직문화 변화관리' },
      { label: '대상', value: '임원, 팀장·중간관리자, 조직문화 · HRD · 사내 변화관리자(CA)' },
      { label: '기간', value: '1일 집중 (6~8시간) 또는 리더십 코칭 모듈형' }
    ],
    sections: [
      {
        heading: '커리큘럼 · 진행 단계',
        list: [
          'MODULE 01 · 심리적 안전감과 동기 진단 — Desire 프리즘 & AI 전환기 저항 관리: 6가지 핵심 직무 욕구(Design, Environment, Safety, Recognition, Identity, Enjoy)를 진단하고 AI 도입 불안을 효능감으로 전환합니다.',
          'MODULE 02 · 리더의 역할 재설계 — AI 시대 잡 크래프팅과 팀 업무 재편 리더십: 과업·관계·인지의 3요소를 재해석해 팀원의 고부가가치 업무 집중을 지원하는 리더의 의사결정·위임 기준을 설계합니다.',
          'MODULE 03 · 1on1 & 조직문화 정착 — AI 페르소나 시뮬레이션 기반 1on1 코칭: 저성과자·핵심인재·역할 변화 대상자 등 상황별 코칭 대화를 설계하고 AI 시대 팀 협업 규범을 수립합니다.'
        ]
      },
      {
        heading: '기대 효과 · 달성 목표',
        list: [
          'AI 도입 및 인력 재편 과정에서 나타나는 구성원의 방어적 저항과 번아웃 신호를 조기에 관리한다.',
          '자체 개발 Desire 프리즘 진단을 통해 구성원별 동기 요인에 맞춘 직무재설계(Job Crafting) 전략을 세운다.',
          '리더가 AI 결과물의 단순 검수자가 아닌 학습 분위기 설계자·코치로 역할 모델을 확립한다.'
        ]
      },
      {
        heading: '랩리워크 차별화 포인트',
        list: [
          '학술 연구 기반 변화관리: 구현과학·심리적 안전감·학습 지향 리더십 실증 연구를 현업 워크숍 언어로 번역했습니다.',
          '15년+ 비즈니스 코칭 노하우 결합: 대기업 임원·팀장 1on1 및 갈등관리 전문 코치진이 퍼실리테이션에 직접 참여합니다.',
          '실천형 결과물: 추상적 다짐 대신 현장에서 바로 쓰는 팀 협업 원칙과 리더 1on1 가이드북을 제작합니다.'
        ]
      },
      {
        heading: '핵심 산출물',
        list: [
          'Desire 프리즘 기반 개인·팀 동기 진단 리포트',
          '팀 맞춤형 AI 협업 그라운드룰 · 컬처 덱 초안',
          '리더용 AI 커넥티드 1on1 가이드북'
        ]
      }
    ],
    relatedLinks: [
      ...programLinks.filter(p => p.path !== '/programs/ax-leadership').map(p => ({ href: p.path, label: `다른 프로그램: ${p.label}` })),
      { href: '/services', label: '전체 서비스 소개 보기' },
      { href: '/blog', label: 'AX 연구 · 현장 인사이트 보기' }
    ]
  }
];

function serviceBody(route) {
  const eyebrow = route.eyebrow || 'Lab Re:work · DOMAIN Solution';
  const subModule = route.domainSubModule ? `<p style="color:#475569;font-size:14px">${escapeHtml(route.domainSubModule)}</p>` : '';
  const tagline = route.tagline ? `<p><strong>${escapeHtml(route.tagline)}</strong></p>` : '';
  const summary = route.summary ? `<p>${escapeHtml(route.summary)}</p>` : `<p><strong>${escapeHtml(route.description)}</strong></p>`;
  const metaList = route.meta?.length
    ? `<section><h2>기본 안내</h2><ul>${route.meta.map(m => `<li><strong>${escapeHtml(m.label)}:</strong> ${escapeHtml(m.value)}</li>`).join('\n')}</ul></section>`
    : '';
  const sections = (route.sections || []).map(section => `
    <section>
      <h2>${escapeHtml(section.heading)}</h2>
      ${section.list ? `<ul>${section.list.map(item => `<li>${escapeHtml(item)}</li>`).join('\n')}</ul>` : ''}
      ${section.items ? `<ul>${section.items.map(item => `<li><a href="${item.href}"><strong>${escapeHtml(item.title)}</strong></a>: ${escapeHtml(item.text)}</li>`).join('\n')}</ul>` : ''}
    </section>`).join('\n');
  const related = route.relatedLinks?.length
    ? `<section><h2>함께 보기</h2><ul>${route.relatedLinks.map(link => `<li><a href="${link.href}">${escapeHtml(link.label)}</a></li>`).join('\n')}</ul></section>`
    : '';

  return layout(`
    <article>
      <p style="color:#1d4ed8;font-weight:700">${escapeHtml(eyebrow)}</p>
      ${subModule}
      <h1>${escapeHtml(route.heading)}</h1>
      ${tagline}
      ${summary}
      ${metaList}
      ${sections}
      ${related}
      <section>
        <h2>도입 · 교육 문의</h2>
        <p><a href="/services">전체 서비스 보기</a> · <a href="mailto:${site.email}">도입 문의 (${site.email})</a></p>
      </section>
    </article>`);
}

function homeBody() {
  const allEntries = [...posts, ...fieldNotePosts]
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
    .slice(0, 10);

  return layout(`
    <section>
      <p style="color:#1d4ed8;font-weight:700">기업의 AI 전환, 지금 가장 막막한 과제</p>
      <h1>AI로 달라진 업무 환경, 일의 재구성과 인력 재배치는 어떻게 해야 할까요?</h1>
      <p>랩리워크는 자체 방법론 <strong>DOMAIN</strong>으로 팀의 업무 재구성부터 성과 기준까지 설계합니다. Domain First, AI Inside.</p>
      <ul>
        ${heroMetrics.map(m => `<li><strong>${escapeHtml(m.value)}</strong> ${escapeHtml(m.label)}</li>`).join('\n')}
      </ul>
    </section>
    <section>
      <h2>왜 지금 일의 재구성이 필요한가</h2>
      ${marketShifts.map(s => `
        <article>
          <h3>${escapeHtml(s.number)}. ${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.summary)}</p>
          <p><strong>전환 방향:</strong> ${escapeHtml(s.implication)}</p>
        </article>`).join('\n')}
    </section>
    <section>
      <h2>DOMAIN 6단계 방법론</h2>
      <ol>
        ${domainSteps.map(s => `<li><strong>${escapeHtml(s.letter)}. ${escapeHtml(s.name)} (${escapeHtml(s.title)} · ${escapeHtml(s.phase)})</strong>: ${escapeHtml(s.description)} [산출물: ${escapeHtml(s.deliverable)}]</li>`).join('\n')}
      </ol>
      <h3>과업 4분류 기준</h3>
      <ul>
        ${taskQuadrant.map(q => `<li><strong>${escapeHtml(q.label)}</strong>: ${escapeHtml(q.criterion)} → ${escapeHtml(q.action)}</li>`).join('\n')}
      </ul>
      <h3>구성원–AI 3대 KPI 통합 성과관리</h3>
      <ul>
        ${threeKpiRows.map(k => `<li><strong>${escapeHtml(k.name)}</strong> (${escapeHtml(k.target)}): ${escapeHtml(k.purpose)} — ${escapeHtml(k.examples)}</li>`).join('\n')}
      </ul>
    </section>
    <section>
      <h2>핵심 프로그램 4종</h2>
      <ul>
        ${programLinks.map(p => `<li><a href="${p.path}"><strong>${escapeHtml(p.label)}</strong></a></li>`).join('\n')}
      </ul>
    </section>
    <section>
      <h2>핵심 서비스 영역</h2>
      <ul>
        ${serviceCards.map(s => `<li><a href="${s.href}"><strong>${escapeHtml(s.title)}</strong></a> (${escapeHtml(s.domainSubModule)}): ${escapeHtml(s.description)}</li>`).join('\n')}
      </ul>
      <p><a href="/services">서비스 전체 보기</a></p>
    </section>
    <section>
      <h2>랩리워크 전문가 그룹</h2>
      <ul>
        ${expertsSummary.map(e => `<li><strong>${escapeHtml(e.name)}</strong> — ${escapeHtml(e.title)}: ${escapeHtml(e.summary)}</li>`).join('\n')}
      </ul>
    </section>
    <section>
      <h2>최신 AX 연구 · 현장 인사이트</h2>
      <ul>
        ${allEntries.map(entry => `<li><a href="${entry.path}">${escapeHtml(entry.title)}</a> (${escapeHtml(entry.category)} · ${escapeHtml(entry.datePublished)})</li>`).join('\n')}
      </ul>
      <p><a href="/blog">전체 인사이트 보기</a></p>
    </section>
    <section>
      <h2>자주 묻는 질문</h2>
      ${homeFaqs.map(faq => `<article><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></article>`).join('\n')}
    </section>
    <section>
      <h2>도입 · 교육 문의</h2>
      <p>이메일: <a href="mailto:${site.email}">${site.email}</a></p>
    </section>`);
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function toRfc822(dateStr) {
  const date = new Date(`${dateStr}T09:00:00+09:00`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid datePublished for RSS feed: ${dateStr}`);
  }
  return date.toUTCString();
}

function buildRssXml(entries) {
  const lastBuildDate = entries.length ? toRfc822(entries[0].datePublished) : new Date().toUTCString();
  const items = entries.map(entry => {
    const link = `${site.url}${entry.path}`;
    const bodyText = [
      entry.description,
      ...entry.sections.flatMap(section => section.paragraphs)
    ].join('\n\n');
    return `  <item>
    <title>${escapeXml(entry.title)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="true">${escapeXml(link)}</guid>
    <pubDate>${toRfc822(entry.datePublished)}</pubDate>
    <category>${escapeXml(entry.category)}</category>
    <author>${escapeXml(`${site.email} (${site.name})`)}</author>
    <description>${escapeXml(bodyText)}</description>
  </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${escapeXml('랩리워크 (Lab Re:work) — AX 연구 · 현장 인사이트')}</title>
  <link>${escapeXml(`${site.url}/blog`)}</link>
  <description>${escapeXml(blogPage.description)}</description>
  <language>ko</language>
  <lastBuildDate>${lastBuildDate}</lastBuildDate>
  <atom:link href="${escapeXml(`${site.url}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>
`;
}

function serviceSchema(route) {
  return {
    '@context': 'https://schema.org',
    '@type': route.path === '/services' ? 'CollectionPage' : 'Service',
    name: route.heading,
    description: route.description,
    url: `${site.url}${route.path}`,
    provider: {
      '@type': 'Organization',
      name: site.name,
      alternateName: site.alternateName,
      url: site.url,
      email: site.email
    }
  };
}

await writeRoute('/', shell.replace('<div id="root"></div>', `<div id="root">${homeBody()}</div>`));

for (const route of serviceRoutes) {
  const parentName = route.path.startsWith('/programs/') ? '핵심 프로그램' : '서비스';
  const parentUrl = route.path.startsWith('/programs/') ? `${site.url}/#programs` : `${site.url}/services`;
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: '홈', item: site.url },
    ...(route.path === '/services'
      ? [{ '@type': 'ListItem', position: 2, name: '서비스', item: `${site.url}/services` }]
      : [
          { '@type': 'ListItem', position: 2, name: parentName, item: parentUrl },
          { '@type': 'ListItem', position: 3, name: route.heading, item: `${site.url}${route.path}` }
        ])
  ];
  await writeRoute(route.path, injectMeta(shell, route, [
    jsonScript(serviceSchema(route)),
    jsonScript({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs
    })
  ], serviceBody(route)));
}

await writeRoute('/blog', injectMeta(shell, blogPage, [
  jsonScript(blogSchema()),
  jsonScript(breadcrumbSchema(blogPage, '인사이트'))
], blogBody()));

for (const post of fieldNotePosts) {
  const schemas = [
    jsonScript(fieldNotePostSchema(post)),
    jsonScript({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: site.url },
        { '@type': 'ListItem', position: 2, name: '인사이트', item: `${site.url}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${site.url}${post.path}` }
      ]
    })
  ];
  if (post.faqs?.length) {
    schemas.push(jsonScript({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    }));
  }
  await writeRoute(post.path, injectMeta(shell, post, schemas, fieldNotePostBody(post)));
}

for (const post of posts) {
  const schemas = [
    jsonScript(articleSchema(post)),
    jsonScript(breadcrumbSchema(post, post.title))
  ];
  if (post.faqs?.length) {
    schemas.push(jsonScript({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    }));
  }
  await writeRoute(post.path, injectMeta(shell, post, schemas, articleBody(post)));
}

const allRssEntries = [...posts, ...fieldNotePosts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
await writeFile(join(dist, 'rss.xml'), buildRssXml(allRssEntries), 'utf8');

console.log(`Prerendered SEO routes: / (home), ${serviceRoutes.map(r => r.path).join(', ')}, /blog, ${fieldNotePosts.map(post => post.path).join(', ')}, ${posts.map(post => post.path).join(', ')}`);
console.log(`Generated RSS feed: /rss.xml (${allRssEntries.length} items)`);
