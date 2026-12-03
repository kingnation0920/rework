import React, { useEffect } from 'react';
import { ArrowRight, X, Briefcase, Award, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EXPERTS, Expert, CONTACT_EMAIL } from '../data/siteContent';

type ExpertsSectionProps = {
  selectedExpert: Expert | null;
  setSelectedExpert: (expert: Expert | null) => void;
};

export default function ExpertsSection({ selectedExpert, setSelectedExpert }: ExpertsSectionProps) {
  useEffect(() => {
    if (!selectedExpert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExpert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedExpert, setSelectedExpert]);

  return (
    <>
      <section id="experts" className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              OUR EXPERTS · 5 SPECIALISTS
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-[#0F172A]">
              경영·데이터·HRD·코칭을<br />한 팀으로 연결합니다
            </h2>
          </div>
          <p className="text-[#334155] max-w-md text-sm md:text-base leading-relaxed">
            카드를 클릭하시면 각 전문가의 상세 이력과 핵심 역량을 확인하실 수 있습니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERTS.map((expert, idx) => (
            <motion.article
              key={expert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              className="bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-2xl p-7 flex flex-col justify-between transition-all shadow-sm hover:shadow-md group"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={expert.image}
                      alt={`${expert.name} ${expert.title} 프로필 사진`}
                      className="w-16 h-16 rounded-full object-cover border border-slate-200 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="font-extrabold text-xl text-[#0F172A]">{expert.name}</h3>
                      <p className="text-xs font-medium text-[#64748B]">{expert.nameEn}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedExpert(expert)}
                    aria-label={`${expert.name} 상세 프로필 보기`}
                    className="w-11 h-11 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-5 text-sm font-bold text-[#1D4ED8] leading-snug">{expert.title}</p>
                <p className="mt-2.5 text-sm text-[#334155] italic line-clamp-2">{expert.quote}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {expert.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs font-medium bg-slate-100 text-[#334155] px-2.5 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                  {expert.tags.length > 3 && (
                    <span className="text-xs font-medium bg-slate-100 text-[#64748B] px-2.5 py-1 rounded">
                      +{expert.tags.length - 3}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedExpert(expert)}
                  className="text-xs font-bold text-[#0F172A] hover:text-[#1D4ED8] min-h-[44px] px-2 shrink-0 transition-colors"
                >
                  자세히
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedExpert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="expert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0F172A]/70 backdrop-blur-sm"
              onClick={() => setSelectedExpert(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 14 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col border border-slate-200"
            >
              <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200 p-6 flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedExpert.image}
                    alt={`${selectedExpert.name} ${selectedExpert.title} 프로필 사진`}
                    className="w-16 h-16 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 id="expert-modal-title" className="text-2xl font-extrabold text-[#0F172A]">{selectedExpert.name}</h3>
                    <p className="text-sm text-[#1D4ED8] font-semibold">{selectedExpert.title}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedExpert(null)}
                  aria-label="프로필 창 닫기"
                  className="w-11 h-11 bg-slate-100 hover:bg-slate-200 rounded-lg text-[#0F172A] flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-7">
                <div className="bg-[#EFF6FF] border border-blue-100 p-5 rounded-xl text-[#0F172A] italic font-medium text-base text-center">
                  {selectedExpert.quote}
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-lg font-extrabold mb-3 text-[#0F172A]">
                    <Briefcase className="text-[#1D4ED8]" size={18} aria-hidden="true" />
                    <span>Professional Summary</span>
                  </h4>
                  <p className="text-[#334155] text-sm md:text-base leading-relaxed whitespace-pre-line">
                    {selectedExpert.summary}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-lg font-extrabold mb-3 text-[#0F172A]">
                    <Award className="text-[#1D4ED8]" size={18} aria-hidden="true" />
                    <span>Core Competency</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedExpert.competencies.map((comp, i) => {
                      const [title, desc] = comp.split(': ');
                      return (
                        <li key={i} className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200">
                          <span className="font-bold text-[#0F172A] block mb-1 text-sm">{title}</span>
                          {desc && <span className="text-[#334155] text-sm leading-relaxed">{desc}</span>}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200">
                  {selectedExpert.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium bg-slate-100 text-[#334155] px-3 py-1.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#334155] hover:text-[#1D4ED8] min-h-[44px]">
                    <Mail size={16} aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
