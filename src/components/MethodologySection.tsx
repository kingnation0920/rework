import React, { useState } from 'react';
import { Layers, Grid2X2, BarChart3, AlertTriangle, ArrowRight, ArrowDown, CheckCircle2 } from 'lucide-react';
import {
  DOMAIN_STEPS,
  TASK_QUADRANT,
  TASK_DECOMP_EXAMPLES,
  EXCEPTION_CONDITIONS,
  THREE_KPI_ROWS
} from '../data/siteContent';

export type MethodologyTabKey = 'domain' | 'quadrant' | 'kpi';

type MethodologySectionProps = {
  activeTab?: MethodologyTabKey;
  onTabChange?: (tab: MethodologyTabKey) => void;
};

const TABS: { key: MethodologyTabKey; label: string; sub: string; icon: React.ReactNode }[] = [
  { key: 'domain', label: '01. AX 역량·업무 재설계', sub: 'DOMAIN 6단계 표준 프로세스', icon: <Layers size={18} /> },
  { key: 'quadrant', label: '02. 과업 4분류', sub: '없앨·맡길·도울·남길 일 재배치 기준', icon: <Grid2X2 size={18} /> },
  { key: 'kpi', label: '03. 3-KPI', sub: '구성원 · AI · 상호작용 통합 성과관리', icon: <BarChart3 size={18} /> }
];

const PHASE_STYLES: Record<'진단' | '재설계' | '적용·확산', string> = {
  '진단': 'bg-slate-100 text-[#334155] border-slate-200',
  '재설계': 'bg-[#EFF6FF] text-[#1D4ED8] border-blue-200',
  '적용·확산': 'bg-[#0F172A] text-white border-[#0F172A]'
};

const QUADRANT_CARD_STYLES: Record<string, string> = {
  muted: 'bg-slate-50 border-slate-200 text-[#0F172A]',
  cobalt: 'bg-[#EFF6FF] border-blue-200 text-[#0F172A]',
  slate: 'bg-white border-slate-300 text-[#0F172A]',
  navy: 'bg-[#0F172A] border-[#0F172A] text-white'
};

export default function MethodologySection({ activeTab: controlledTab, onTabChange }: MethodologySectionProps) {
  const [internalTab, setInternalTab] = useState<MethodologyTabKey>('domain');
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: MethodologyTabKey) => {
    if (onTabChange) onTabChange(tab);
    else setInternalTab(tab);
  };

  return (
    <section id="methodology" className="py-24 bg-[#F8FAFC] border-y border-slate-200 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              PROBLEM &amp; SOLUTION
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-[#0F172A] leading-tight">
              어떻게 해결할까요?<br />
              <span className="text-[#1D4ED8]">자체 방법론 DOMAIN</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#334155] leading-relaxed">
              현업 도메인에서 출발해 업무 재구성부터 인력 재배치·성과관리까지 하나의 체계로 연결합니다.
            </p>

            <ul className="mt-7 space-y-3 text-sm text-[#334155]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-[#0F172A]">도입 대비 성과 부재:</strong> 툴은 깔았지만 ROI와 인력 효율 기준이 없음</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-[#0F172A]">개인과 팀 업무의 단절:</strong> 프롬프트 교육만으로는 팀 워크플로우가 안 바뀜</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-[#0F172A]">기여 역설과 Shadow AI:</strong> AI로 일을 줄일수록 내 자리가 줄어드는 구조적 모순</span>
              </li>
            </ul>
          </div>

          {/* Moved Single Vertical Hierarchy Diagram */}
          <div className="lg:col-span-6 bg-[#0F172A] text-white border border-slate-800 rounded-2xl p-6 sm:p-7 shadow-sm">
            <div className="p-4 rounded-xl bg-[#1E293B] border border-slate-700">
              <span className="font-mono-tabular text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                01 · 기업이 겪는 문제 (PAIN POINT)
              </span>
              <p className="mt-1.5 text-sm sm:text-base font-bold text-white leading-snug">
                AI는 도입했지만, 달라진 업무의 재구성 · 인력 재배치 · 성과 평가 기준이 없다
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 py-3 text-xs font-bold text-blue-300">
              <ArrowDown size={16} aria-hidden="true" />
              <span>어떻게 해결할까요?</span>
            </div>

            <div className="p-5 rounded-xl bg-[#1D4ED8]/20 border border-blue-500/50">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                  02 · 랩리워크 자체 솔루션
                </span>
                <span className="font-mono-tabular text-xs font-extrabold text-white bg-[#1D4ED8] px-2.5 py-0.5 rounded">
                  DOMAIN
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-white">
                도메인 업무에서 출발해 일과 성과를 재설계하는 독자 체계
              </p>

              <div className="mt-4 pl-3.5 border-l-2 border-blue-400/50 space-y-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('domain')}
                  className={`w-full text-left flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 border transition-colors min-h-[44px] ${
                    activeTab === 'domain'
                      ? 'bg-[#0F172A] border-blue-400'
                      : 'bg-[#0F172A]/75 border-slate-700 hover:border-blue-400'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono-tabular text-xs font-bold text-blue-400">01</span>
                    <span className="text-sm font-bold text-white">AX 역량·업무 재설계</span>
                  </span>
                  <span className="text-[11px] text-slate-300 shrink-0">6단계 프로세스</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('quadrant')}
                  className={`w-full text-left flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 border transition-colors min-h-[44px] ${
                    activeTab === 'quadrant'
                      ? 'bg-[#0F172A] border-blue-400'
                      : 'bg-[#0F172A]/75 border-slate-700 hover:border-blue-400'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono-tabular text-xs font-bold text-blue-400">02</span>
                    <span className="text-sm font-bold text-white">과업 4분류</span>
                  </span>
                  <span className="text-[11px] text-slate-300 shrink-0">없앨·맡길·도울·남길 일</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('kpi')}
                  className={`w-full text-left flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 border transition-colors min-h-[44px] ${
                    activeTab === 'kpi'
                      ? 'bg-[#0F172A] border-blue-400'
                      : 'bg-[#0F172A]/75 border-slate-700 hover:border-blue-400'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono-tabular text-xs font-bold text-blue-400">03</span>
                    <span className="text-sm font-bold text-white">3-KPI</span>
                  </span>
                  <span className="text-[11px] text-slate-300 shrink-0">구성원·AI 통합 성과</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white/80 border border-slate-200 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              DOMAIN 하위 실행 체계 (3대 핵심 모듈)
            </span>
          </div>
          <div
            role="tablist"
            aria-label="DOMAIN 하위 실행 체계 선택"
            className="grid md:grid-cols-3 gap-3"
          >
          {TABS.map(tab => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`tab-${tab.key}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                className={`text-left p-5 rounded-xl border transition-all min-h-[72px] flex items-start gap-3.5 ${
                  isSelected
                    ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                    : 'bg-white text-[#0F172A] border-slate-200 hover:border-slate-400'
                }`}
              >
                <span
                  className={`mt-0.5 p-2 rounded-lg shrink-0 ${
                    isSelected ? 'bg-[#1D4ED8] text-white' : 'bg-slate-100 text-[#1D4ED8]'
                  }`}
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                <span>
                  <span className="block font-bold text-base">{tab.label}</span>
                  <span className={`block text-xs mt-1 ${isSelected ? 'text-slate-300' : 'text-[#64748B]'}`}>
                    {tab.sub}
                  </span>
                </span>
              </button>
            );
          })}
          </div>
        </div>

        {/* Panel 1: DOMAIN 6단계 */}
        {activeTab === 'domain' && (
          <div
            role="tabpanel"
            id="panel-domain"
            aria-labelledby="tab-domain"
            className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0F172A]">DOMAIN 6단계 업무 재설계 프레임워크</h3>
                <p className="mt-2 text-sm md:text-base text-[#334155]">
                  각 단계는 워크숍과 자문 현장에서 팀이 직접 수행하는 활동이며, 매 단계가 검증 가능한 실무 산출물로 연결됩니다.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-bold shrink-0">
                <span className="px-3 py-1.5 rounded-md bg-slate-100 text-[#334155] border border-slate-200">1. 진단 (D·O)</span>
                <span className="px-3 py-1.5 rounded-md bg-[#EFF6FF] text-[#1D4ED8] border border-blue-200">2. 재설계 (M·A)</span>
                <span className="px-3 py-1.5 rounded-md bg-[#0F172A] text-white">3. 적용·확산 (I·N)</span>
              </div>
            </div>

            <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {DOMAIN_STEPS.map(step => (
                <article
                  key={step.letter}
                  className="border border-slate-200 rounded-xl p-6 bg-[#F8FAFC] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-3xl font-extrabold text-[#1D4ED8]">{step.letter}</span>
                        <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#64748B]">
                          {step.name}
                        </span>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded border ${PHASE_STYLES[step.phase]}`}>
                        {step.phase}
                      </span>
                    </div>
                    <h4 className="mt-4 text-lg font-bold text-[#0F172A]">{step.title}</h4>
                    <p className="mt-2 text-sm text-[#334155] leading-relaxed">{step.description}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200/80">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B]">핵심 산출물</span>
                    <span className="mt-1 block text-sm font-semibold text-[#0F172A]">{step.deliverable}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Panel 2: 과업 4분류 매트릭스 */}
        {activeTab === 'quadrant' && (
          <div
            role="tabpanel"
            id="panel-quadrant"
            aria-labelledby="tab-quadrant"
            className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm space-y-8"
          >
            <div className="pb-6 border-b border-slate-200">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">과업 4분류: 감이 아니라 기준으로 AI와 사람의 일을 나눕니다</h3>
              <p className="mt-2 text-sm md:text-base text-[#334155]">
                같은 ‘수치 확인’ 업무라도 합계 대조는 <strong className="text-[#0F172A]">맡길 일</strong>, 집계 기준 선택과 원인 해석은{' '}
                <strong className="text-[#0F172A]">남길 일</strong>입니다. 직급이나 직무명이 아닌 과업 단위로 4분류해야 절감 공수와 핵심업무 재배치 근거가 나옵니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {TASK_QUADRANT.map(item => {
                const isDark = item.tone === 'navy';
                return (
                  <article
                    key={item.id}
                    className={`rounded-xl border p-6 flex flex-col justify-between ${QUADRANT_CARD_STYLES[item.tone]}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xl font-extrabold">{item.label}</h4>
                        <span
                          className={`font-mono-tabular text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded ${
                            isDark ? 'bg-[#1D4ED8] text-white' : 'bg-white border border-slate-200 text-[#64748B]'
                          }`}
                        >
                          {item.labelEn}
                        </span>
                      </div>
                      <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-[#334155]'}`}>
                        <strong className={isDark ? 'text-white' : 'text-[#0F172A]'}>판단 기준:</strong> {item.criterion}
                      </p>
                      <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#334155]'}`}>
                        {item.action}
                      </p>
                    </div>
                    <div className={`mt-4 pt-3 border-t flex flex-wrap gap-2 ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                      {item.examples.map(ex => (
                        <span
                          key={ex}
                          className={`text-xs font-medium px-2.5 py-1 rounded ${
                            isDark ? 'bg-slate-800 text-slate-200' : 'bg-white/90 border border-slate-200 text-[#334155]'
                          }`}
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 pt-4">
              <div className="lg:col-span-2 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6">
                <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  WORK DECOMPOSITION CASE · 월간 실적·원가 보고 업무 해체 예시
                </p>
                <div className="mt-4 space-y-2.5">
                  {TASK_DECOMP_EXAMPLES.map(row => (
                    <div
                      key={row.step}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-xs font-bold text-[#64748B]">{row.step}</span>
                        <span className="font-semibold text-[#0F172A]">{row.task}</span>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#EFF6FF] text-[#1D4ED8]">
                          {row.category}
                        </span>
                        <ArrowRight size={14} className="text-slate-400 hidden sm:inline" aria-hidden="true" />
                        <span className="text-xs text-[#334155]">{row.roleShift}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFFBEB] border border-amber-200 rounded-xl p-6">
                <div className="flex items-center gap-2 text-[#B45309] font-bold text-sm">
                  <AlertTriangle size={18} aria-hidden="true" />
                  <span>사람에게 다시 넘어오는 예외 조건</span>
                </div>
                <p className="mt-2 text-xs text-[#334155] leading-relaxed">
                  Accountable(책임 설계) 단계에서 아래 조건이 발생하면 AI는 작업을 멈추고 사람에게 판단을 넘깁니다.
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#0F172A]">
                  {EXCEPTION_CONDITIONS.map(cond => (
                    <li key={cond} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Panel 3: 구성원-AI 3대 KPI */}
        {activeTab === 'kpi' && (
          <div
            role="tabpanel"
            id="panel-kpi"
            aria-labelledby="tab-kpi"
            className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm space-y-8"
          >
            <div className="pb-6 border-b border-slate-200">
              <h3 className="text-2xl font-extrabold text-[#0F172A]">구성원–AI 통합 성과관리 (3대 KPI 분리 모델)</h3>
              <p className="mt-2 text-sm md:text-base text-[#334155]">
                새로운 인사 시스템을 처음부터 개발하지 않고, 기존 ERP·HRM 평가 논리를 출발점으로 삼아{' '}
                <strong className="text-[#0F172A]">구성원 성과 · AI 성과 · 구성원의 AI 기여 성과</strong>를 분리 측정합니다.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <span className="font-mono-tabular text-xs font-bold uppercase text-[#64748B]">AS-IS · 기존 성과관리</span>
                <p className="mt-2 font-bold text-[#0F172A]">구성원 단독 평가 → AI 기여가 보이지 않는 구조</p>
                <p className="mt-1.5 text-sm text-[#334155]">
                  직원이 직접 만든 에이전트로 8시간 업무를 5시간으로 줄여도, 절감 시간의 공로와 유지보수 노력은 평가 지표에 잡히지 않습니다.
                </p>
              </div>
              <div className="p-5 rounded-xl border border-blue-200 bg-[#EFF6FF]">
                <span className="font-mono-tabular text-xs font-bold uppercase text-[#1D4ED8]">TO-BE · 3대 KPI 통합 성과관리</span>
                <p className="mt-2 font-bold text-[#0F172A]">구성원 + AI 에이전트 공동 가치 창출 평가</p>
                <p className="mt-1.5 text-sm text-[#334155]">
                  직접 성과는 동일 척도로 비교하되, 문제 정의·기준 객관화·에이전트 개발/유지보수 기여는 상호작용 KPI(DOMAIN)로 별도 인정합니다.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0F172A] text-white">
                    <th className="py-3.5 px-4 font-bold">구분</th>
                    <th className="py-3.5 px-4 font-bold">평가 대상</th>
                    <th className="py-3.5 px-4 font-bold">평가 목적</th>
                    <th className="py-3.5 px-4 font-bold">평가 기반</th>
                    <th className="py-3.5 px-4 font-bold">측정 예시</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {THREE_KPI_ROWS.map((row, idx) => (
                    <tr key={row.name} className={idx === 2 ? 'bg-[#EFF6FF]/60' : ''}>
                      <td className="py-4 px-4 font-bold text-[#0F172A] whitespace-nowrap">{row.name}</td>
                      <td className="py-4 px-4 font-semibold text-[#1D4ED8] whitespace-nowrap">{row.target}</td>
                      <td className="py-4 px-4 text-[#334155]">{row.purpose}</td>
                      <td className="py-4 px-4 text-[#334155] whitespace-nowrap">{row.basis}</td>
                      <td className="py-4 px-4 text-[#334155]">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-amber-300 bg-[#FFFBEB] p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h4 className="font-bold text-[#0F172A]">
                    핵심 리스크 해결: ‘기여로 인한 자기 대체(Contribution-induced Self-obsolescence)’ &amp; Shadow AI
                  </h4>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                    “내가 만든 AI로 업무 시간이 줄었는데, 결과적으로 내 자리가 없어지는 것 아닌가?”라는 불안이 해결되지 않으면 구성원은 AI를 사내 플랫폼에 등록하지 않고 몰래 쓰는 Shadow AI로 숨게 됩니다. 랩리워크는 상호작용 KPI와 팀 내 역할 보완성(총점 서열화가 아닌 빈 역할 보완)을 결합해, 인력 운영의 합리성과 구성원의 자발적 지식 공유를 동시에 지켜냅니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
