import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Mail, Users } from 'lucide-react';
import PageShell, { NotFoundPage } from '../components/PageShell';
import {
  CONTACT_EMAIL,
  CORE_PROGRAMS,
  SERVICE_PAGE_CONTENT,
  SERVICES
} from '../data/siteContent';

export function ServicesPage() {
  return (
    <PageShell>
      <section className="pt-36 pb-20 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-blue-400">
            DOMAIN SOLUTION · SERVICES
          </p>
          <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            AI로 달라진 업무 환경,<br />
            <span className="text-blue-400">DOMAIN 솔루션</span>으로 해결합니다
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
            개인 단위의 툴 사용법 강의를 넘어, 자체 방법론 DOMAIN 아래 AX 역량·업무 재설계, 과업 4분류, 3-KPI 통합 성과관리를 연결해 일과 조직을 함께 재구성합니다.
          </p>

          {/* Problem -> DOMAIN -> 3 Sub-modules Bridge Strip */}
          <div className="mt-10 bg-[#1E293B] border border-[#334155] rounded-2xl p-5 sm:p-6 grid lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-4 bg-[#0F172A] border border-slate-700 rounded-xl p-4">
              <span className="font-mono-tabular text-[11px] font-bold text-amber-400 uppercase">PAIN POINT</span>
              <p className="mt-1 text-sm font-bold text-white">업무 재구성 · 인력 재배치 · 성과 기준 부재</p>
            </div>
            <div className="lg:col-span-1 flex justify-center text-blue-400">
              <ArrowRight size={20} className="rotate-90 lg:rotate-0" aria-hidden="true" />
            </div>
            <div className="lg:col-span-7 bg-[#1D4ED8]/15 border border-blue-500/40 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="font-mono-tabular text-[11px] font-bold text-blue-300 uppercase">자체 방법론 · DOMAIN</span>
                <span className="text-xs text-slate-300">도메인 업무에서 출발하는 3대 하위 체계</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-2 text-xs font-bold">
                <a href="/service/org-training" className="bg-[#0F172A] hover:border-blue-400 border border-slate-700 rounded-lg px-3 py-2.5 text-white transition-colors">
                  01. AX 역량·업무 재설계
                </a>
                <a href="/service/job-crafting" className="bg-[#0F172A] hover:border-blue-400 border border-slate-700 rounded-lg px-3 py-2.5 text-white transition-colors">
                  02. 과업 4분류
                </a>
                <a href="/service/ax-transformation" className="bg-[#0F172A] hover:border-blue-400 border border-slate-700 rounded-lg px-3 py-2.5 text-white transition-colors">
                  03. 3-KPI 통합 성과
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">3 CORE SERVICE LINES</p>
          <h2 className="mt-2 text-2xl md:text-4xl font-extrabold text-[#0F172A]">DOMAIN 기반 서비스 영역</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map(service => (
            <a
              key={service.href}
              href={service.href}
              className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#1D4ED8] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded bg-[#EFF6FF] text-[#1D4ED8]">
                  {service.domainSubModule}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm md:text-base text-[#334155] leading-relaxed">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {service.keywords.map(kw => (
                    <span key={kw} className="text-xs font-medium bg-slate-100 text-[#334155] px-2.5 py-1 rounded">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
                상세 설계안 보기 <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-16 bg-white border border-slate-200 rounded-2xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">4 FLAGSHIP PROGRAMS</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-[#0F172A]">연계 플래그십 프로그램 바로가기</h2>
            </div>
            <a href="/#programs" className="text-sm font-bold text-[#1D4ED8] hover:underline inline-flex items-center gap-1.5">
              <span>메인 섹션에서 보기</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {CORE_PROGRAMS.map(program => (
              <a
                key={program.id}
                href={`/programs/${program.slug}`}
                className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#1D4ED8] transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8]">{program.domainLink}</span>
                    <span className="font-mono-tabular text-xs font-bold text-[#64748B]">{program.number}</span>
                  </div>
                  <h3 className="mt-2 font-extrabold text-lg text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#334155] leading-relaxed">{program.tagline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                  커리큘럼 · 산출물 상세 보기 <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export function ServiceDetailPage({ path }: { path: string }) {
  const content = SERVICE_PAGE_CONTENT[path];

  if (!content) return <NotFoundPage />;

  const relatedProgram = CORE_PROGRAMS.find(p => p.id === content.relatedProgramId);
  const otherServices = SERVICES.filter(s => s.href !== path);

  return (
    <PageShell>
      <section className="pt-36 pb-16 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-6">
            <a href="/" className="hover:text-white transition-colors">홈</a>
            <span>/</span>
            <a href="/services" className="hover:text-white transition-colors">서비스</a>
            <span>/</span>
            <span className="text-blue-300 font-semibold">{content.heading}</span>
          </div>

          <span className="inline-block font-mono-tabular text-xs font-bold px-3 py-1 rounded bg-[#1D4ED8]/25 border border-blue-500/40 text-blue-300">
            {content.domainSubModule}
          </span>
          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">{content.heading}</h1>
          <p className="mt-5 text-lg md:text-xl text-slate-300 leading-relaxed">{content.summary}</p>

          <div className="mt-7 grid sm:grid-cols-2 gap-4 bg-[#1E293B] border border-[#334155] rounded-xl p-5 text-sm">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <Users size={14} aria-hidden="true" /> 권장 대상
              </span>
              <p className="mt-1 font-semibold text-white">{content.recommendedTarget}</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <Clock size={14} aria-hidden="true" /> 운영 형태 · 기간
              </span>
              <p className="mt-1 font-semibold text-white">{content.recommendedDuration}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {content.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-[#1E293B] border border-[#334155] text-slate-200 px-3 py-1.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 max-w-5xl mx-auto space-y-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <h2 className="text-xl md:text-2xl font-extrabold text-[#0F172A]">이런 과제를 겪는 조직에 필요합니다</h2>
          <ul className="mt-5 space-y-3">
            {content.challenges.map(ch => (
              <li key={ch} className="flex items-start gap-3 text-[#334155] text-sm md:text-base leading-relaxed">
                <CheckCircle2 size={18} className="text-[#1D4ED8] shrink-0 mt-1" aria-hidden="true" />
                <span>{ch}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-[#0F172A] mb-5">DOMAIN 기반 3단계 실행 프로세스</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {content.approach.map(step => (
              <article key={step.title} className="bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="font-bold text-lg text-[#0F172A]">{step.title}</h3>
                <p className="mt-3 text-sm text-[#334155] leading-relaxed">{step.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-7">
            <h2 className="text-lg font-extrabold text-[#0F172A]">핵심 산출물</h2>
            <ul className="mt-4 space-y-2.5">
              {content.deliverables.map(item => (
                <li key={item} className="bg-[#EFF6FF] border border-blue-100 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#0F172A]">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {relatedProgram && (
            <div className="bg-[#0F172A] text-white rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono-tabular text-xs font-bold text-blue-400">LINKED PROGRAM · {relatedProgram.number}</span>
                <h2 className="mt-2 text-xl font-extrabold">{relatedProgram.title}</h2>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">{relatedProgram.tagline}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`/programs/${content.relatedProgramSlug}`}
                  className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold px-5 py-3 rounded-lg min-h-[44px] transition-colors"
                >
                  <span>상세 커리큘럼 보기</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(relatedProgram.inquirySubject)}`}
                  className="inline-flex items-center gap-2 bg-[#1E293B] hover:bg-slate-700 text-slate-200 text-sm font-semibold px-4 py-3 rounded-lg min-h-[44px] transition-colors"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>맞춤 설계 문의</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Other Services */}
        <div className="pt-8 border-t border-slate-200">
          <h2 className="text-lg font-extrabold text-[#0F172A] mb-4">다른 DOMAIN 서비스 영역</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {otherServices.map(s => (
              <a
                key={s.href}
                href={s.href}
                className="bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-xl p-5 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <span className="block text-[11px] font-bold text-[#1D4ED8]">{s.domainSubModule}</span>
                  <span className="mt-1 block font-bold text-[#0F172A]">{s.title}</span>
                </div>
                <ArrowRight size={18} className="text-[#1D4ED8] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
