import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL, CORE_PROGRAMS } from '../data/siteContent';

export default function InquiryFooter() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(CORE_PROGRAMS[0].id);
  const [copied, setCopied] = useState(false);

  const selectedTrack = CORE_PROGRAMS.find(p => p.id === selectedTrackId) || CORE_PROGRAMS[0];
  const mailBody = [
    `[문의 트랙] ${selectedTrack.title}`,
    '- 회사 / 기관명:',
    '- 교육·자문 대상 및 규모:',
    '- 희망 일정 / 형태(워크숍·자문·파일럿):',
    '- 현재 고민 및 요청 내용:'
  ].join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(selectedTrack.inquirySubject)}&body=${encodeURIComponent(mailBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#0F172A] text-white border-t border-slate-800 px-6 pt-24 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start pb-16 border-b border-slate-800">
          <div className="lg:col-span-6">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-blue-400">
              START A PROJECT · ADVISORY &amp; TRAINING
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold text-white leading-tight">
              다음 AI 강의가 아니라,<br />팀의 일하는 구조를 설계하세요
            </h2>
            <p className="mt-5 text-slate-300 text-base md:text-lg leading-relaxed max-w-xl">
              관심 트랙을 선택해 문의하시면 조직 상황과 사내 AI 환경에 맞춘 파일럿·자문·워크숍 설계안을 제안드립니다.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#1E293B] border border-[#334155] rounded-2xl p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
              관심 트랙 선택 (문의 메일 자동 구성)
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {CORE_PROGRAMS.map(program => {
                const active = program.id === selectedTrackId;
                return (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => setSelectedTrackId(program.id)}
                    className={`text-left p-3.5 rounded-xl border text-xs font-semibold transition-all min-h-[56px] ${
                      active
                        ? 'bg-[#1D4ED8] border-blue-400 text-white'
                        : 'bg-[#0F172A] border-[#334155] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <span className="font-mono-tabular block text-[11px] opacity-80">{program.number}</span>
                    <span className="mt-0.5 block leading-snug">{program.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoHref}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#0F172A] hover:bg-slate-100 font-bold px-5 py-3.5 rounded-lg min-h-[48px] transition-colors"
              >
                <Mail size={18} aria-hidden="true" />
                <span>메일 앱으로 문의 보내기</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-900 border border-[#334155] text-slate-200 font-semibold px-4 py-3.5 rounded-lg min-h-[48px] transition-colors"
              >
                {copied ? <Check size={17} className="text-emerald-400" aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                <span>{copied ? '주소 복사됨' : CONTACT_EMAIL}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2.5 text-white font-display font-bold">
            <span className="inline-block w-2 h-2 bg-[#1D4ED8]" aria-hidden="true" />
            <span>Lab Re:work</span>
            <span className="text-slate-500 font-normal">| Domain First, AI Inside</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/services" className="hover:text-white transition-colors py-1">서비스</a>
            <a href="/blog" className="hover:text-white transition-colors py-1">블로그</a>
            <a href="/field-notes" className="hover:text-white transition-colors py-1">현장 인사이트</a>
            <span>© {new Date().getFullYear()} Lab Re:work. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
