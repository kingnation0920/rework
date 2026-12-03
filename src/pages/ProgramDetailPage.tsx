import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  Lightbulb,
  Mail,
  Target,
  Users
} from 'lucide-react';
import PageShell, { NotFoundPage } from '../components/PageShell';
import { CONTACT_EMAIL, CORE_PROGRAMS, getProgramBySlug } from '../data/siteContent';

export function ProgramDetailPage({ path }: { path: string }) {
  const program = getProgramBySlug(path);
  const [copied, setCopied] = useState(false);

  if (!program) return <NotFoundPage />;

  const otherPrograms = CORE_PROGRAMS.filter(p => p.id !== program.id);
  const mailBody = [
    `[문의 트랙] ${program.number}. ${program.title}`,
    '- 회사 / 기관명:',
    '- 교육·자문 대상 및 인원:',
    '- 희망 일정 / 운영 형태:',
    '- 현재 고민 및 요청 내용:'
  ].join('\n');

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageShell>
      {/* Header */}
      <section className="pt-36 pb-16 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-6">
            <a href="/" className="hover:text-white transition-colors">홈</a>
            <span>/</span>
            <a href="/#programs" className="hover:text-white transition-colors">핵심 프로그램</a>
            <span>/</span>
            <span className="text-blue-300 font-mono-tabular font-semibold">TRACK {program.number}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-block text-xs font-bold px-3 py-1 rounded bg-[#1D4ED8]/25 text-blue-200 border border-blue-500/40">
              {program.domainLink}
            </span>
            <span className="font-mono-tabular text-xs font-semibold text-slate-400">{program.category}</span>
          </div>

          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {program.title}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-slate-300 leading-relaxed">{program.tagline}</p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4 bg-[#1E293B] border border-[#334155] rounded-xl p-5 text-sm">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <Users size={14} aria-hidden="true" /> 주요 대상
              </span>
              <p className="mt-1 font-semibold text-white">{program.target}</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <Clock size={14} aria-hidden="true" /> 운영 기간
              </span>
              <p className="mt-1 font-semibold text-white">{program.duration}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(program.inquirySubject)}&body=${encodeURIComponent(mailBody)}`}
              className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold px-6 py-3.5 rounded-lg min-h-[48px] transition-colors"
            >
              <Mail size={18} aria-hidden="true" />
              <span>이 트랙으로 도입 문의하기</span>
            </a>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center justify-center gap-2 bg-[#1E293B] hover:bg-slate-700 border border-[#334155] text-slate-200 font-semibold px-5 py-3.5 rounded-lg min-h-[48px] transition-colors"
            >
              {copied ? <Check size={17} className="text-emerald-400" aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              <span>{copied ? '상세 링크 복사됨' : '이 페이지 링크 복사'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 px-6 max-w-5xl mx-auto space-y-12">
        {/* Overview & Objectives */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h2 className="text-xl md:text-2xl font-extrabold text-[#0F172A]">과정 개요 및 핵심 목표</h2>
          <p className="mt-4 text-base text-[#334155] leading-relaxed">{program.summary}</p>
          <ul className="mt-6 space-y-3 pt-6 border-t border-slate-100">
            {program.objectives.map((obj, idx) => (
              <li key={obj} className="flex items-start gap-3 text-sm md:text-base text-[#0F172A]">
                <span className="font-mono-tabular text-xs font-bold bg-[#EFF6FF] text-[#1D4ED8] w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Modules */}
        <div>
          <h2 className="flex items-center gap-2 text-xl md:text-2xl font-extrabold text-[#0F172A] mb-5">
            <Target className="text-[#1D4ED8]" size={22} aria-hidden="true" />
            <span>단계별 모듈 구성</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {program.modules.map(mod => (
              <article key={mod.step} className="bg-white border border-slate-200 rounded-2xl p-6">
                <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8] block">{mod.step}</span>
                <h3 className="mt-2 font-extrabold text-[#0F172A] text-lg leading-snug">{mod.title}</h3>
                <p className="mt-3 text-sm text-[#334155] leading-relaxed">{mod.detail}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Deliverables & Differentiators */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-7">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0F172A] mb-4">
              <FileCheck2 className="text-[#1D4ED8]" size={20} aria-hidden="true" />
              <span>최종 산출물</span>
            </h2>
            <ul className="space-y-2.5">
              {program.deliverables.map(item => (
                <li key={item} className="flex items-center gap-2.5 bg-[#EFF6FF] border border-blue-100 rounded-lg px-4 py-3 text-sm font-semibold text-[#0F172A]">
                  <CheckCircle2 size={16} className="text-[#1D4ED8] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-7">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0F172A] mb-4">
              <Lightbulb className="text-[#1D4ED8]" size={20} aria-hidden="true" />
              <span>랩리워크 차별화 포인트</span>
            </h2>
            <ul className="space-y-2.5">
              {program.points.map(point => (
                <li key={point} className="bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 text-sm text-[#334155] leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Other Tracks */}
        <div className="pt-8 border-t border-slate-200">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-extrabold text-[#0F172A]">다른 핵심 프로그램 둘러보기</h2>
            <a href="/services" className="text-sm font-bold text-[#1D4ED8] hover:underline">
              서비스 전체 보기 →
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {otherPrograms.map(other => (
              <a
                key={other.id}
                href={`/programs/${other.slug}`}
                className="bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-xl p-5 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8]">{other.number} · {other.domainLink}</span>
                  <h3 className="mt-2 font-bold text-[#0F172A] group-hover:text-[#1D4ED8] text-sm leading-snug transition-colors">
                    {other.title}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8]">
                  자세히 보기 <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
