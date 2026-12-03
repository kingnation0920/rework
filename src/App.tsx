import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, BookOpen, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import TraineeDemoPage from './TraineeDemoPage';
import SheetGalleryDemoPage from './SheetGalleryDemoPage';
import GemsAssignmentPage from './GemsAssignmentPage';
import WorkApp from './work/WorkApp';
import { isWorkAppLocation } from './work/workData';
import Navbar from './components/Navbar';
import MethodologySection from './components/MethodologySection';
import ProgramsSection from './components/ProgramsSection';
import ExpertsSection from './components/ExpertsSection';
import InquiryFooter from './components/InquiryFooter';
import { NotFoundPage } from './components/PageShell';
import { ServicesPage, ServiceDetailPage } from './pages/ServicesPages';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { BlogPage, BlogPostPage, FieldNotesPage, FieldNotePostPage } from './pages/InsightsPages';
import {
  HERO_METRICS,
  TRACK_RECORD,
  Expert,
  ROUTE_META,
  FAQS,
  BLOG_POSTS,
  FIELD_NOTE_POSTS
} from './data/siteContent';

function getCurrentPath() {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path || '/';
}

function setMeta(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setPropertyMeta(property: string, content: string) {
  const tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (tag) tag.setAttribute('content', content);
}

function setCanonical(path: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', `https://www.labrework.com${path === '/' ? '/' : path}`);
}

function usePageMeta(path: string) {
  useEffect(() => {
    const meta = ROUTE_META[path] || ROUTE_META['/'];
    document.title = meta.title;
    setMeta('description', meta.description);
    setPropertyMeta('og:title', meta.title);
    setPropertyMeta('og:description', meta.description);
    setPropertyMeta('og:url', `https://www.labrework.com${path === '/' ? '/' : path}`);
    setMeta('twitter:title', meta.title);
    setMeta('twitter:description', meta.description);
    setCanonical(path);
  }, [path]);
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const path = getCurrentPath();

  usePageMeta(path);

  if (typeof window !== 'undefined' && isWorkAppLocation(window.location)) return <WorkApp />;
  if (path === '/services') return <ServicesPage />;
  if (path === '/blog') return <BlogPage />;
  if (path === '/field-notes') return <FieldNotesPage />;
  if (path.startsWith('/programs/')) return <ProgramDetailPage path={path} />;
  if (path.startsWith('/field-notes/')) return <FieldNotePostPage path={path} />;
  if (path.startsWith('/blog/')) return <BlogPostPage path={path} />;
  if (path.startsWith('/service/')) return <ServiceDetailPage path={path} />;
  if (path === '/admin/demo/trainees') return <TraineeDemoPage />;
  if (path === '/gallery-demo') return <SheetGalleryDemoPage />;
  if (path === '/gems') return <GemsAssignmentPage />;
  if (path !== '/') return <NotFoundPage />;

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] min-h-screen selection:bg-blue-200 selection:text-[#0F172A]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* 1. Hero Section (Single Focus: Pain Point Question + 1-Line Answer + 3 Metrics) */}
      <header id="about" className="pt-[72px] bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl"
          >
            <p className="inline-flex items-center font-mono-tabular text-xs font-bold uppercase tracking-[0.14em] text-blue-300 bg-[#1E293B] border border-[#334155] px-3.5 py-1.5 rounded-full">
              기업의 AI 전환, 지금 가장 막막한 과제
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.15] tracking-tight text-white">
              AI로 달라진 업무 환경,<br />
              <span className="text-blue-400">일의 재구성과 인력 재배치</span>는<br />
              어떻게 해야 할까요?
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed">
              랩리워크는 자체 방법론 <strong className="text-white">DOMAIN</strong>으로 팀의 업무 재구성부터 성과 기준까지 설계합니다.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold px-7 py-3.5 rounded-lg min-h-[48px] transition-colors"
              >
                <span>프로젝트 · 자문 문의하기</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#methodology"
                className="inline-flex items-center justify-center gap-2 bg-[#1E293B] hover:bg-slate-700 border border-[#334155] text-white font-semibold px-7 py-3.5 rounded-lg min-h-[48px] transition-colors"
              >
                <span>DOMAIN 솔루션 보기</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Proof Bar (3 Metrics) */}
        <div className="border-t border-slate-800 bg-[#0B1120]">
          <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {HERO_METRICS.map(metric => (
              <div key={metric.label} className="border-l-2 border-[#1D4ED8] pl-4">
                <p className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-white">{metric.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 2. Problem -> DOMAIN Solution -> 3 Sub-modules */}
      <MethodologySection />

      {/* 3. Core Programs (4 Flagship Tracks -> Dedicated Detail Pages) */}
      <ProgramsSection />

      {/* 4. Compact Track Record Strip + Experts (5 Specialists Preserved) */}
      <section className="bg-white border-b border-slate-200 px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
              TRACK RECORD · 주요 산업군별 수행 실적
            </p>
            <p className="text-xs text-[#64748B]">비밀유지 원칙에 따라 산업군으로 표기합니다.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {TRACK_RECORD.map(row => (
              <div key={row.sector + row.program} className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
                <span className="font-mono-tabular text-[11px] font-bold text-[#1D4ED8] block">{row.sector}</span>
                <p className="mt-1 text-xs font-bold text-[#0F172A] leading-snug">{row.program}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExpertsSection selectedExpert={selectedExpert} setSelectedExpert={setSelectedExpert} />

      {/* 5. Insights Preview (3 Cards: Blog 2 + Field Note 1) */}
      <section className="py-24 bg-[#F8FAFC] border-t border-slate-200 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">
                RESEARCH &amp; FIELD INSIGHTS
              </p>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-[#0F172A]">
                연구 칼럼 &amp; 현장 기록
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/blog"
                className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-[#1D4ED8] text-[#0F172A] text-sm font-bold px-4 py-2.5 rounded-lg min-h-[44px] transition-colors"
              >
                <BookOpen size={16} className="text-[#1D4ED8]" aria-hidden="true" />
                <span>블로그 전체 ({BLOG_POSTS.length})</span>
              </a>
              <a
                href="/field-notes"
                className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:border-[#1D4ED8] text-[#0F172A] text-sm font-bold px-4 py-2.5 rounded-lg min-h-[44px] transition-colors"
              >
                <Compass size={16} className="text-[#1D4ED8]" aria-hidden="true" />
                <span>현장 기록 ({FIELD_NOTE_POSTS.length})</span>
              </a>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 2).map(post => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-2xl p-7 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#64748B]">
                    <span className="font-bold text-[#1D4ED8]">BLOG · {post.category}</span>
                    <span className="font-mono-tabular">{post.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#334155] leading-relaxed line-clamp-2">{post.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1D4ED8]">
                  글 읽기 <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>
            ))}

            {FIELD_NOTE_POSTS.slice(0, 1).map(note => (
              <a
                key={note.slug}
                href={`/field-notes/${note.slug}`}
                className="bg-white border border-slate-200 hover:border-[#1D4ED8] rounded-2xl p-7 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#64748B]">
                    <span className="font-bold text-[#1D4ED8]">FIELD NOTE · {note.location}</span>
                    <span className="font-mono-tabular">{note.date}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors leading-snug">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#334155] leading-relaxed line-clamp-2">{note.description}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1D4ED8]">
                  현장 기록 보기 <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section (Collapsed by Default) */}
      <section id="faq" className="py-24 bg-white border-t border-slate-200 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-[#1D4ED8]">FAQ</p>
            <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-[#0F172A]">자주 묻는 질문</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <article key={faq.question} className="border border-slate-200 rounded-xl bg-[#F8FAFC] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 min-h-[56px] hover:bg-slate-100/60 transition-colors"
                  >
                    <span className="text-base md:text-lg font-bold text-[#0F172A]">Q. {faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`text-[#64748B] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#1D4ED8]' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm md:text-base text-[#334155] leading-relaxed border-t border-slate-200/70 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Inquiry Footer */}
      <InquiryFooter />
    </div>
  );
}
