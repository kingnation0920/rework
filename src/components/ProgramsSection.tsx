import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CORE_PROGRAMS } from '../data/siteContent';

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-24 bg-[#0F172A] text-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-blue-400">
              FLAGSHIP CURRICULUM &amp; ADVISORY · 4 CORE TRACKS
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white leading-tight">
              현장이 예산을 쓰는<br />4가지 핵심 프로그램
            </h2>
          </div>
          <p className="text-slate-300 max-w-md text-sm md:text-base leading-relaxed">
            단발성 툴 체험 강의를 걷어내고, 기업이 실제로 직면한 업무 재설계·성과관리·도메인 에이전트·변화관리 과제에만 집중한 4대 플래그십 트랙입니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {CORE_PROGRAMS.map((program, idx) => (
            <motion.a
              key={program.id}
              href={`/programs/${program.slug}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="bg-[#1E293B] border border-[#334155] hover:border-blue-400 rounded-2xl p-8 flex flex-col justify-between transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded bg-[#1D4ED8]/20 text-blue-200 border border-blue-500/30">
                    {program.domainLink}
                  </span>
                  <span className="font-mono-tabular text-2xl font-bold text-slate-400 group-hover:text-blue-400 transition-colors">
                    {program.number}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold text-white leading-snug group-hover:text-blue-300 transition-colors">
                  {program.title}
                </h3>
                <p className="mt-3 text-slate-300 text-sm md:text-base leading-relaxed">
                  {program.tagline}
                </p>

                <p className="mt-5 text-xs text-slate-400 leading-relaxed">
                  <strong className="text-slate-200">{program.duration}</strong> · {program.target}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#334155] flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-blue-300 group-hover:text-white min-h-[44px] transition-colors">
                  <span>상세 커리큘럼 · 산출물 보기</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
