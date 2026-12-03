import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardList,
  Filter,
  GraduationCap,
  Lightbulb,
  MessageSquareText,
  PieChart,
  Search,
  Settings2,
  UserRound,
  Users,
} from 'lucide-react';

type TraineeStatus = 'active' | 'needs_attention' | 'completed' | 'dropped';
type SupportLevel = 'normal' | 'watch' | 'high';
type GoalType = 'employment' | 'startup' | 'freelance' | 'undecided';

type StaffAssignment = {
  role: string;
  names: string[];
};

type Activity = {
  date: string;
  text: string;
};

type Trainee = {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: TraineeStatus;
  supportLevel: SupportLevel;
  goal: GoalType;
  attendance: number;
  assignments: StaffAssignment[];
  memo: string;
  activities: Activity[];
};

const statusLabels: Record<TraineeStatus, string> = {
  active: '수강중',
  needs_attention: '개별 지원',
  completed: '수료',
  dropped: '중도 이탈',
};

const goalLabels: Record<GoalType, string> = {
  employment: '취업',
  startup: '창업',
  freelance: '프리랜서',
  undecided: '미정',
};

const staffPool = [
  '박서연',
  '한지민',
  '최현아',
  '이도윤',
  '정하늘',
  '김나래',
  '윤태호',
  '강민재',
  '서지우',
  '오하린',
  '문태경',
  '임도현',
];

const cohortAgeBands = [
  { label: '27-29세', count: 5, height: '71%' },
  { label: '30-32세', count: 5, height: '71%' },
  { label: '33-35세', count: 4, height: '57%' },
  { label: '36-38세', count: 7, height: '100%' },
];

const experienceDomains = [
  { label: '기획/운영/영업', count: 8, width: '100%', color: 'bg-indigo-600' },
  { label: '개발/디자인/기술', count: 7, width: '88%', color: 'bg-slate-500' },
  { label: '의료/서비스', count: 3, width: '38%', color: 'bg-teal-600' },
  { label: 'CX/CS', count: 3, width: '38%', color: 'bg-orange-600' },
];

const needClusters = [
  { label: 'AI/데이터 실무', count: 10, percent: 53, color: 'bg-teal-600' },
  { label: '정서적 불안/동기', count: 7, percent: 37, color: 'bg-orange-600' },
  { label: '학습 운영 방식', count: 7, percent: 37, color: 'bg-amber-600' },
  { label: '취업/창업 직결 지원', count: 5, percent: 26, color: 'bg-indigo-600' },
];

const actionInsights = [
  {
    title: '목표 미정자 우선 상담',
    body: '진로 목표가 아직 미정인 교육생은 프로젝트 선택 전에 방향성 상담을 먼저 붙이는 편이 좋습니다.',
    action: '상담 배정',
  },
  {
    title: '창업 트랙 멘토링 분리',
    body: '창업 목표자는 고객 검증, 사업계획서, 지원사업 준비가 필요하므로 취업 코칭과 다른 흐름으로 관리합니다.',
    action: '창업 멘토 배정',
  },
  {
    title: '실무형 PBL 강화',
    body: '학습 니즈가 이론보다 실무 적용에 몰려 있어 개인 포트폴리오와 팀 프로젝트 피드백 비중을 높이는 편이 맞습니다.',
    action: 'PBL 일정 추가',
  },
];

const trainees: Trainee[] = [
  {
    id: 'tr-001',
    name: '김민지',
    phone: '010-4217-1021',
    email: 'minji@example.com',
    status: 'active',
    supportLevel: 'normal',
    goal: 'employment',
    attendance: 96,
    assignments: [
      { role: '과정 담당자', names: ['박서연'] },
      { role: '진로 담당자', names: ['이도윤'] },
      { role: '최종 담당자', names: ['최현아'] },
      { role: '강사/멘토', names: ['윤태호', '강민재', '서지우'] },
    ],
    memo: '이력서 초안 완성. 면접 대비 단계로 이동 가능합니다.',
    activities: [
      { date: '06.04', text: '이력서 코칭 1차 완료' },
      { date: '06.02', text: '개인 프로젝트 발표 자료 피드백' },
      { date: '05.29', text: '출석 우수 그룹으로 표시' },
    ],
  },
  {
    id: 'tr-002',
    name: '이수진',
    phone: '010-7741-3280',
    email: 'sujin@example.com',
    status: 'needs_attention',
    supportLevel: 'watch',
    goal: 'startup',
    attendance: 82,
    assignments: [
      { role: '과정 담당자', names: ['박서연'] },
      { role: '진로 담당자', names: ['정하늘'] },
      { role: '최종 담당자', names: ['최현아'] },
      { role: '강사/멘토', names: ['강민재', '오하린', '문태경', '임도현'] },
    ],
    memo: '창업 아이템은 좋지만 고객 검증 계획 보완이 필요합니다.',
    activities: [
      { date: '06.05', text: '창업 방향 상담 예약' },
      { date: '06.01', text: '팀 프로젝트 역할 조정' },
      { date: '05.27', text: '사업계획서 초안 제출' },
    ],
  },
  {
    id: 'tr-003',
    name: '장유나',
    phone: '010-9055-6631',
    email: 'yuna@example.com',
    status: 'needs_attention',
    supportLevel: 'high',
    goal: 'undecided',
    attendance: 61,
    assignments: [
      { role: '과정 담당자', names: ['한지민'] },
      { role: '상담 담당자', names: ['김나래'] },
      { role: '최종 담당자', names: ['최현아'] },
      { role: '강사/멘토', names: ['윤태호', '서지우'] },
    ],
    memo: '결석이 누적되어 있고 진로 목표가 아직 미정이라 1:1 상담을 먼저 진행하는 편이 좋습니다.',
    activities: [
      { date: '06.04', text: '결석 누적으로 개별 지원 우선순위 상향' },
      { date: '06.01', text: '상담 담당자 배정' },
      { date: '05.30', text: '과제 미제출 알림' },
    ],
  },
  {
    id: 'tr-004',
    name: '오세은',
    phone: '010-2330-8842',
    email: 'seeun@example.com',
    status: 'completed',
    supportLevel: 'normal',
    goal: 'employment',
    attendance: 94,
    assignments: [
      { role: '과정 담당자', names: ['한지민'] },
      { role: '진로 담당자', names: ['이도윤'] },
      { role: '최종 담당자', names: ['최현아'] },
      { role: '강사/멘토', names: ['윤태호', '오하린', '임도현'] },
    ],
    memo: '수료 완료. 2차 면접 준비 중입니다.',
    activities: [
      { date: '06.03', text: '모의면접 피드백 완료' },
      { date: '05.31', text: '수료 요건 충족 확인' },
      { date: '05.28', text: '포트폴리오 링크 등록' },
    ],
  },
  {
    id: 'tr-005',
    name: '최하린',
    phone: '010-6810-4470',
    email: 'harin@example.com',
    status: 'active',
    supportLevel: 'normal',
    goal: 'startup',
    attendance: 91,
    assignments: [
      { role: '과정 담당자', names: ['박서연'] },
      { role: '진로 담당자', names: ['정하늘'] },
      { role: '강사/멘토', names: ['강민재', '서지우', '오하린', '문태경', '임도현', '윤태호'] },
    ],
    memo: '강사 6명 피드백이 붙는 창업 트랙 샘플입니다.',
    activities: [
      { date: '06.05', text: '고객 인터뷰 질문지 검토' },
      { date: '06.02', text: '멘토 6명 피드백 라운드 완료' },
      { date: '05.29', text: '창업 목표 확정' },
    ],
  },
];

function badgeClass(kind: TraineeStatus | GoalType) {
  const styles: Record<string, string> = {
    active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    needs_attention: 'bg-amber-50 text-amber-700 border-amber-200',
    completed: 'bg-blue-50 text-blue-700 border-blue-200',
    dropped: 'bg-slate-100 text-slate-600 border-slate-200',
    employment: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    startup: 'bg-teal-50 text-teal-700 border-teal-200',
    freelance: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    undecided: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  return `inline-flex h-7 items-center rounded-md border px-2.5 text-xs font-semibold ${styles[kind]}`;
}

function StatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="min-h-24 border border-slate-200 bg-white p-4">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-md ${tone}`}>{icon}</div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-950">{value}</p>
    </div>
  );
}

function HorizontalBar({
  label,
  count,
  width,
  color,
}: {
  label: string;
  count: number;
  width: string;
  color: string;
}) {
  return (
    <div className="grid grid-cols-[120px_1fr_44px] items-center gap-3 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <span className="h-5 rounded-md bg-slate-100">
        <span className={`block h-full rounded-md ${color}`} style={{ width }} />
      </span>
      <span className="text-right font-bold text-slate-900">{count}명</span>
    </div>
  );
}

function getAssignment(trainee: Trainee, role: string) {
  return trainee.assignments.find((assignment) => assignment.role === role)?.names ?? [];
}

export default function TraineeDemoPage() {
  const [activeTab, setActiveTab] = useState<'trainees' | 'analytics'>('trainees');
  const [selectedId, setSelectedId] = useState(trainees[0].id);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TraineeStatus>('all');
  const [goalFilter, setGoalFilter] = useState<'all' | GoalType>('all');

  const filteredTrainees = useMemo(() => {
    return trainees.filter((trainee) => {
      const matchesQuery = [trainee.name, trainee.phone, trainee.email, trainee.memo]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'all' || trainee.status === statusFilter;
      const matchesGoal = goalFilter === 'all' || trainee.goal === goalFilter;
      return matchesQuery && matchesStatus && matchesGoal;
    });
  }, [goalFilter, query, statusFilter]);

  const selectedTrainee = trainees.find((trainee) => trainee.id === selectedId) ?? trainees[0];

  const counts = {
    total: trainees.length,
    support: trainees.filter((trainee) => trainee.supportLevel !== 'normal').length,
    startup: trainees.filter((trainee) => trainee.goal === 'startup').length,
    employment: trainees.filter((trainee) => trainee.goal === 'employment').length,
  };

  const supportTrainees = trainees.filter(
    (trainee) => trainee.supportLevel !== 'normal' || trainee.goal === 'undecided',
  );

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">Lab Re:work LMS Prototype</p>
            <h1 className="mt-2 text-3xl font-bold tracking-normal text-slate-950">AI/AX 실무 취업·창업 과정 1기</h1>
            <p className="mt-2 text-sm text-slate-500">2026.03.02 - 2026.06.30 · 운영중 · Supervisor 최현아</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700">
              <Settings2 size={16} />
              역할 설정
            </button>
            <button className="inline-flex h-10 items-center gap-2 rounded-md bg-blue-700 px-3 text-sm font-semibold text-white">
              <UserRound size={16} />
              교육생 추가
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6">
        <nav className="mb-5 flex gap-2 border-b border-slate-200">
          {[
            ['trainees', '교육생', Users],
            ['analytics', '분석', BarChart3],
          ].map(([key, label, Icon]) => {
            const isActive = activeTab === key;
            const TabIcon = Icon as typeof Users;
            return (
              <button
                key={key as string}
                onClick={() => setActiveTab(key as 'trainees' | 'analytics')}
                className={`flex h-11 items-center gap-2 border-b-2 px-4 text-sm font-bold ${
                  isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <TabIcon size={16} />
                {label as string}
              </button>
            );
          })}
        </nav>

        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={<Users size={18} />} label="전체 교육생" value={`${counts.total}명`} tone="bg-blue-50 text-blue-700" />
          <StatCard icon={<AlertTriangle size={18} />} label="개별 지원 중" value={`${counts.support}명`} tone="bg-amber-50 text-amber-700" />
          <StatCard icon={<BriefcaseBusiness size={18} />} label="창업 목표" value={`${counts.startup}명`} tone="bg-teal-50 text-teal-700" />
          <StatCard icon={<Users size={18} />} label="취업 목표" value={`${counts.employment}명`} tone="bg-indigo-50 text-indigo-700" />
        </section>

        {activeTab === 'analytics' ? (
          <section className="mt-6 space-y-5">
            <div className="border border-slate-200 bg-white p-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-700">Cohort Analytics</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-950">기수 전체 분석</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                    합격자 프로필, 사전 니즈, 진로 목표를 함께 보고 운영자가 다음 액션을 바로 정하는 화면입니다.
                  </p>
                </div>
                <button className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700">
                  <ClipboardList size={16} />
                  출력용 리포트
                </button>
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
              <article className="border border-slate-200 bg-white p-5">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950">
                  <PieChart size={18} className="text-teal-700" />
                  기수 구성 분석
                </h3>
                <p className="mt-1 text-sm text-slate-500">연령, 경력, 기존 직무 배경을 운영 기준으로 요약</p>

                <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr]">
                  <div>
                    <p className="mb-3 text-sm font-bold text-slate-900">연령 분포</p>
                    <div className="flex h-36 items-end gap-3 border-b border-slate-200 px-1">
                      {cohortAgeBands.map((band) => (
                        <div key={band.label} className="flex h-full flex-1 flex-col justify-end">
                          <div className="relative mx-auto w-full max-w-12 rounded-t-md bg-teal-600" style={{ height: band.height }}>
                            <span className="absolute -top-6 left-0 right-0 text-center text-sm font-bold text-slate-900">{band.count}</span>
                          </div>
                          <span className="mt-2 text-center text-xs font-medium text-slate-500">{band.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-bold text-slate-900">경력 도메인</p>
                    <div className="space-y-3">
                      {experienceDomains.map((domain) => (
                        <div key={domain.label}>
                          <HorizontalBar label={domain.label} count={domain.count} width={domain.width} color={domain.color} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-md border-l-4 border-teal-700 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                  평균 32.8세, 평균 경력 3.9년. 단순 신입 교육보다 기존 직무 경험을 AI/AX 포트폴리오로 전환하는 설계가 더 잘 맞습니다.
                </div>
              </article>

              <article className="border border-slate-200 bg-white p-5">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950">
                  <MessageSquareText size={18} className="text-indigo-700" />
                  학습 니즈 분석
                </h3>
                <p className="mt-1 text-sm text-slate-500">사전 응답 텍스트를 운영 태그로 묶은 샘플</p>

                <div className="mt-5 space-y-4">
                  {needClusters.map((need) => (
                    <div key={need.label}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-bold text-slate-800">{need.label}</span>
                        <span className="font-semibold text-slate-500">
                          {need.count}명 · {need.percent}%
                        </span>
                      </div>
                      <div className="h-4 rounded-md bg-slate-100">
                        <div className={`h-full rounded-md ${need.color}`} style={{ width: `${need.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="border border-orange-200 bg-orange-50 p-4">
                    <p className="text-sm font-bold text-orange-800">정서 신호</p>
                    <p className="mt-2 text-sm leading-6 text-orange-900">불안, 자신감 부족, 따라갈 수 있을지 걱정하는 응답이 반복됩니다.</p>
                  </div>
                  <div className="border border-indigo-200 bg-indigo-50 p-4">
                    <p className="text-sm font-bold text-indigo-800">운영 공백</p>
                    <p className="mt-2 text-sm leading-6 text-indigo-900">학습자는 취업·창업 직결 지원을 적게 언급하므로 운영진이 먼저 끌어줘야 합니다.</p>
                  </div>
                </div>
              </article>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
              <article className="border border-slate-200 bg-white p-5">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950">
                  <Lightbulb size={18} className="text-amber-700" />
                  운영 액션 제안
                </h3>
                <div className="mt-4 grid gap-3">
                  {actionInsights.map((insight, index) => (
                    <div key={insight.title} className="grid gap-3 border border-slate-200 p-4 md:grid-cols-[36px_1fr_130px] md:items-start">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-950 text-sm font-bold text-white">{index + 1}</span>
                      <div>
                        <p className="font-bold text-slate-950">{insight.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">{insight.body}</p>
                      </div>
                      <button className="h-9 rounded-md bg-blue-700 px-3 text-sm font-bold text-white">{insight.action}</button>
                    </div>
                  ))}
                </div>
              </article>

              <aside className="border border-slate-200 bg-white p-5">
                <h3 className="text-lg font-bold text-slate-950">개별 지원이 필요한 교육생</h3>
                <p className="mt-1 text-sm text-slate-500">분석에서 바로 사람 목록으로 연결</p>
                <div className="mt-4 space-y-3">
                  {supportTrainees.map((trainee) => (
                    <button
                      key={trainee.id}
                      onClick={() => {
                        setSelectedId(trainee.id);
                        setActiveTab('trainees');
                      }}
                      className="w-full border border-slate-200 p-3 text-left hover:border-blue-300 hover:bg-blue-50"
                    >
                      <p className="font-bold text-slate-950">{trainee.name}</p>
                      <p className="mt-2 text-sm text-slate-600">{trainee.memo}</p>
                    </button>
                  ))}
                </div>
              </aside>
            </div>
          </section>
        ) : (
          <section className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
            <div className="min-w-0 border border-slate-200 bg-white">
              <div className="flex flex-col gap-3 border-b border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">교육생 명단</h2>
                  <p className="mt-1 text-sm text-slate-500">상태, 진로 목표, 담당자 배정을 한 화면에서 확인</p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label className="relative block">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="이름, 연락처, 메모 검색"
                      className="h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
                    />
                  </label>
                  <label className="relative block">
                    <Filter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <select
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value as 'all' | TraineeStatus)}
                      className="h-10 w-full rounded-md border border-slate-300 bg-white pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-36"
                    >
                      <option value="all">전체 상태</option>
                      <option value="active">수강중</option>
                      <option value="needs_attention">개별 지원</option>
                      <option value="completed">수료</option>
                      <option value="dropped">중도 이탈</option>
                    </select>
                  </label>
                  <select
                    value={goalFilter}
                    onChange={(event) => setGoalFilter(event.target.value as 'all' | GoalType)}
                    className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="all">전체 목표</option>
                    <option value="employment">취업</option>
                    <option value="startup">창업</option>
                    <option value="freelance">프리랜서</option>
                    <option value="undecided">미정</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">이름</th>
                      <th className="px-4 py-3">상태</th>
                      <th className="px-4 py-3">진로 목표</th>
                      <th className="px-4 py-3">출석률</th>
                      <th className="px-4 py-3">과정 담당자</th>
                      <th className="px-4 py-3">진로 담당자</th>
                      <th className="px-4 py-3">강사/멘토</th>
                      <th className="px-4 py-3">최근 메모</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrainees.map((trainee) => {
                      const mentors = getAssignment(trainee, '강사/멘토');
                      const careerManagers = getAssignment(trainee, '진로 담당자');
                      const courseManagers = getAssignment(trainee, '과정 담당자');
                      const isSelected = selectedTrainee.id === trainee.id;

                      return (
                        <tr
                          key={trainee.id}
                          onClick={() => setSelectedId(trainee.id)}
                          className={`cursor-pointer border-t border-slate-200 transition-colors hover:bg-blue-50/60 ${
                            isSelected ? 'bg-blue-50' : 'bg-white'
                          }`}
                        >
                          <td className="px-4 py-4">
                            <p className="font-bold text-slate-950">{trainee.name}</p>
                            <p className="mt-1 text-xs text-slate-500">{trainee.phone}</p>
                          </td>
                          <td className="px-4 py-4">
                            <span className={badgeClass(trainee.status)}>{statusLabels[trainee.status]}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={badgeClass(trainee.goal)}>{goalLabels[trainee.goal]}</span>
                          </td>
                          <td className="px-4 py-4 font-semibold text-slate-700">{trainee.attendance}%</td>
                          <td className="px-4 py-4 text-slate-700">{courseManagers.join(', ') || '미배정'}</td>
                          <td className="px-4 py-4 text-slate-700">{careerManagers.join(', ') || '미배정'}</td>
                          <td className="px-4 py-4 text-slate-700">
                            {mentors.length > 2 ? `${mentors.slice(0, 2).join(', ')} 외 ${mentors.length - 2}` : mentors.join(', ')}
                          </td>
                          <td className="max-w-52 px-4 py-4 text-slate-600">
                            <span className="line-clamp-2">{trainee.memo}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="border border-slate-200 bg-white xl:sticky xl:top-5 xl:self-start">
              <div className="border-b border-slate-200 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-blue-700">교육생 상세</p>
                    <h2 className="mt-1 text-2xl font-bold text-slate-950">{selectedTrainee.name}</h2>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className={badgeClass(selectedTrainee.status)}>{statusLabels[selectedTrainee.status]}</span>
                  <span className={badgeClass(selectedTrainee.goal)}>{goalLabels[selectedTrainee.goal]}</span>
                  <span className="inline-flex h-7 items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-600">
                    출석 {selectedTrainee.attendance}%
                  </span>
                </div>
              </div>

              <div className="space-y-6 p-5">
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950">
                    <UserRound size={16} className="text-slate-500" />
                    기본 정보
                  </h3>
                  <dl className="grid grid-cols-[80px_1fr] gap-y-2 text-sm">
                    <dt className="text-slate-500">전화</dt>
                    <dd className="font-medium text-slate-800">{selectedTrainee.phone}</dd>
                    <dt className="text-slate-500">이메일</dt>
                    <dd className="font-medium text-slate-800">{selectedTrainee.email}</dd>
                  </dl>
                </section>

                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950">
                    <GraduationCap size={16} className="text-slate-500" />
                    담당자 배정
                  </h3>
                  <div className="space-y-3">
                    {selectedTrainee.assignments.map((assignment) => (
                      <div key={assignment.role} className="border-l-2 border-slate-200 pl-3">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs font-bold text-slate-500">{assignment.role}</p>
                          <button className="text-xs font-semibold text-blue-700">변경</button>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-slate-900">{assignment.names.join(', ')}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950">
                    <ClipboardList size={16} className="text-slate-500" />
                    관리 메모
                  </h3>
                  <p className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-700">{selectedTrainee.memo}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button className="h-10 rounded-md border border-slate-300 bg-white text-sm font-semibold text-slate-700">상태 변경</button>
                    <button className="h-10 rounded-md bg-slate-950 text-sm font-semibold text-white">메모 추가</button>
                  </div>
                </section>

                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950">
                    <CheckCircle2 size={16} className="text-slate-500" />
                    최근 활동
                  </h3>
                  <ol className="space-y-3">
                    {selectedTrainee.activities.map((activity) => (
                      <li key={`${activity.date}-${activity.text}`} className="flex gap-3 text-sm">
                        <span className="w-10 shrink-0 font-bold text-slate-400">{activity.date}</span>
                        <span className="leading-5 text-slate-700">{activity.text}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>
            </aside>
          </section>
        )}

        {activeTab === 'trainees' && (
          <section className="mt-5 border border-slate-200 bg-white p-4">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-950">
              <Users size={16} className="text-slate-500" />
              기수 담당자 구성
            </h2>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {[
                ['과정 담당자', '박서연, 한지민'],
                ['진로 담당자', '이도윤, 정하늘'],
                ['Supervisor', '최현아'],
                ['강사/멘토', staffPool.slice(6).join(', ')],
              ].map(([role, names]) => (
                <div key={role} className="min-h-20 border border-slate-200 p-3">
                  <p className="text-xs font-bold text-slate-500">{role}</p>
                  <p className="mt-2 text-sm font-semibold leading-5 text-slate-900">{names}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
