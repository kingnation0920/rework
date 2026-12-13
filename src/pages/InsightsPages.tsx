import React, { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import PageShell, { NotFoundPage } from '../components/PageShell';
import {
  BLOG_POSTS,
  BlogPost,
  CONTACT_EMAIL,
  CORE_PROGRAMS,
  FIELD_NOTE_CATEGORIES,
  FIELD_NOTE_POSTS,
  getBlogPost,
  getFieldNotePost
} from '../data/siteContent';

const BLOG_FILTERS = ['전체', 'AI HRD', '조직문화', '워크 리디자인', '성과·리더십'] as const;
type BlogFilter = (typeof BLOG_FILTERS)[number];

function matchesBlogFilter(post: BlogPost, filter: BlogFilter) {
  if (filter === '전체') return true;
  if (filter === 'AI HRD') return post.category === 'AI HRD';
  if (filter === '조직문화') return post.category === '조직문화' || post.tags.includes('조직문화');
  if (filter === '워크 리디자인') {
    return (
      post.category === '워크 리디자인' ||
      post.tags.some(t => ['워크 리디자인', '직무재설계', '업무 재설계', '업무재설계', '워크플로우'].includes(t))
    );
  }
  if (filter === '성과·리더십') {
    return (
      post.category === '성과·리더십' ||
      post.tags.some(t => ['성과관리', '인사평가', '리더십', 'AI 시대 인재평가'].includes(t))
    );
  }
  return true;
}

function isStandaloneSubheading(paragraph: string) {
  const trimmed = paragraph.trim();
  if (trimmed.length === 0 || trimmed.length > 65) return false;
  if (trimmed.endsWith('.') || trimmed.endsWith('다.') || trimmed.endsWith('요.')) return false;
  return true;
}

function getRecommendedProgramForBlog(slug: string) {
  if (slug === 'scientific-experimentation-d3-data-driven-decision') {
    return CORE_PROGRAMS.find(p => p.slug === 'domain-agent-d3') || CORE_PROGRAMS[2];
  }
  if (slug === 'ai-era-talent-evaluation-criteria') {
    return CORE_PROGRAMS.find(p => p.slug === 'kpi-governance') || CORE_PROGRAMS[1];
  }
  if (
    slug === 'organizational-culture-change-covid-genai' ||
    slug === 'ai-leadership-employee-trust-work-change' ||
    slug === 'why-smart-organizations-resist-ai-four-frictions' ||
    slug === 'breaking-false-alignment-true-agreement-ai-culture'
  ) {
    return CORE_PROGRAMS.find(p => p.slug === 'ax-leadership') || CORE_PROGRAMS[3];
  }
  return CORE_PROGRAMS.find(p => p.slug === 'work-redesign') || CORE_PROGRAMS[0];
}

export function BlogPage() {
  const [activeFilter, setActiveFilter] = useState<BlogFilter>('전체');
  const filteredPosts = BLOG_POSTS.filter(post => matchesBlogFilter(post, activeFilter));

  return (
    <PageShell>
      <section className="pt-36 pb-16 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-blue-400">INSIGHTS · BLOG</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight text-white">연구 기반 AX · 조직문화 인사이트</h1>
          <p className="mt-5 text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
            워크 리디자인, 인재 평가 기준, 조직문화, 잡 크래프팅에 관한 학술 연구와 현장 사례 해설을 정리했습니다.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="블로그 주제 필터">
            {BLOG_FILTERS.map(filter => {
              const selected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold min-h-[44px] border transition-colors ${
                    selected
                      ? 'bg-[#1D4ED8] border-blue-400 text-white'
                      : 'bg-[#1E293B] border-[#334155] text-slate-300 hover:text-white hover:border-slate-500'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid gap-7 md:grid-cols-2">
          {filteredPosts.map(post => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-[#1D4ED8] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                  <span className="font-bold text-[#1D4ED8] uppercase">{post.category}</span>
                  <span className="font-mono-tabular">{post.date}</span>
                  <span>{post.readTime} 읽기</span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#0F172A] leading-snug group-hover:text-[#1D4ED8] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm md:text-base text-[#334155] leading-relaxed">{post.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] px-2.5 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
                글 읽기 <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export function BlogPostPage({ path }: { path: string }) {
  const post = getBlogPost(path);

  if (!post) return <NotFoundPage />;

  const recommendedProgram = getRecommendedProgramForBlog(post.slug);

  return (
    <PageShell>
      <section className="pt-36 pb-14 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-3xl mx-auto">
          <a href="/blog" className="inline-flex items-center gap-2 text-sm text-blue-300 hover:text-white font-semibold mb-7">
            ← 블로그 목록으로
          </a>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="font-bold text-blue-300 uppercase">{post.category}</span>
            <span className="font-mono-tabular">{post.date}</span>
            <span>{post.readTime} 읽기</span>
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {post.title}
          </h1>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">{post.description}</p>

          <div className="mt-7 flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-[#1E293B] border border-[#334155] text-slate-200 px-3 py-1.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <article className="py-14 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-6 text-base md:text-lg text-[#334155] leading-8">
            {post.paragraphs.map((paragraph, index) => {
              const image = post.images?.find(item => item.afterParagraph === index + 1);
              const imageClassName =
                image?.fit === 'contain'
                  ? 'max-h-[720px] w-full object-contain bg-slate-50'
                  : 'aspect-[16/9] w-full object-cover';

              const asSubheading = isStandaloneSubheading(paragraph);

              return (
                <React.Fragment key={paragraph}>
                  {asSubheading ? (
                    <h2 className="pt-4 text-xl md:text-2xl font-extrabold text-[#0F172A] leading-snug">
                      {paragraph}
                    </h2>
                  ) : (
                    <p>{paragraph}</p>
                  )}
                  {image && (
                    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                      <img src={image.src} alt={image.alt} className={imageClassName} />
                      <figcaption className="px-5 py-3.5 text-xs text-[#64748B]">{image.caption}</figcaption>
                    </figure>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <section className="mt-12 rounded-2xl bg-[#0F172A] text-white p-8">
            <h2 className="text-xl font-bold">핵심 정리</h2>
            <ul className="mt-5 space-y-3.5">
              {post.takeaways.map(takeaway => (
                <li key={takeaway} className="flex gap-3 text-slate-200 text-sm md:text-base leading-relaxed">
                  <span className="mt-2 h-2 w-2 rounded-full bg-blue-400 shrink-0" aria-hidden="true" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </section>

          {post.sources && (
            <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="text-lg font-bold text-[#0F172A]">출처 및 참고문헌</h2>
              <ol className="mt-4 space-y-3 list-decimal list-inside text-xs md:text-sm text-[#334155] leading-relaxed">
                {post.sources.map(source => (
                  <li key={source}>{source}</li>
                ))}
              </ol>
            </section>
          )}

          {/* Contextual Recommended DOMAIN Program */}
          <div className="mt-10 rounded-2xl border border-blue-200 bg-[#EFF6FF] p-8">
            <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8] uppercase">
              RELATED DOMAIN SOLUTION · {recommendedProgram.domainLink}
            </span>
            <h2 className="mt-2 text-xl md:text-2xl font-extrabold text-[#0F172A]">{recommendedProgram.title}</h2>
            <p className="mt-3 text-sm md:text-base text-[#334155] leading-relaxed">
              {recommendedProgram.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`/programs/${recommendedProgram.slug}`}
                className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#1E40AF] min-h-[44px] transition-colors"
              >
                <span>연관 프로그램 상세 보기</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(recommendedProgram.inquirySubject)}`}
                className="inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-[#0F172A] px-5 py-3 rounded-lg font-bold hover:border-[#1D4ED8] min-h-[44px] transition-colors"
              >
                <Mail size={16} aria-hidden="true" />
                <span>맞춤 상담 문의</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}

export function FieldNotesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const filterOptions = ['전체', ...FIELD_NOTE_CATEGORIES.map(c => c.name)];
  const filteredNotes =
    selectedCategory === '전체'
      ? FIELD_NOTE_POSTS
      : FIELD_NOTE_POSTS.filter(post => post.category === selectedCategory);

  return (
    <PageShell>
      <section className="pt-36 pb-16 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-[0.16em] text-blue-400">FIELD NOTES</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight text-white">강의 · 기업 워크숍 현장 기록</h1>
          <p className="mt-5 text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed">
            강의 현장, 기업 워크숍, 학회·논문 발표, 교육 운영 사례를 통해 랩리워크가 현장에서 어떻게 변화를 설계하는지 기록합니다.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="현장 기록 카테고리 필터">
            {filterOptions.map(option => {
              const selected = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCategory(option)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold min-h-[44px] border transition-colors ${
                    selected
                      ? 'bg-[#1D4ED8] border-blue-400 text-white'
                      : 'bg-[#1E293B] border-[#334155] text-slate-300 hover:text-white hover:border-slate-500'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        {filteredNotes.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2">
            {filteredNotes.map(post => (
              <a
                key={post.slug}
                href={`/field-notes/${post.slug}`}
                className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-[#1D4ED8] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                    <span className="font-bold text-[#1D4ED8]">{post.category}</span>
                    <span className="font-mono-tabular">{post.date}</span>
                    <span>{post.location}</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold text-[#0F172A] leading-snug group-hover:text-[#1D4ED8] transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm md:text-base text-[#334155] leading-relaxed">{post.description}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] px-2.5 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
                  현장 기록 보기 <ArrowRight size={16} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="text-base font-bold text-[#0F172A]">‘{selectedCategory}’ 카테고리의 공개 현장 기록을 정리 중입니다.</p>
            <p className="mt-2 text-sm text-[#64748B]">전체 보기를 선택하시면 공개된 모든 현장 기록을 확인하실 수 있습니다.</p>
            <button
              type="button"
              onClick={() => setSelectedCategory('전체')}
              className="mt-5 inline-flex items-center justify-center bg-[#1D4ED8] text-white text-sm font-bold px-5 py-2.5 rounded-lg min-h-[44px] hover:bg-[#1E40AF] transition-colors"
            >
              전체 현장 기록 보기
            </button>
          </div>
        )}

        <div className="mt-14 rounded-2xl border border-blue-200 bg-[#EFF6FF] p-8 md:p-10">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">맞춤형 워크숍 및 강연 문의</h2>
          <p className="mt-3 text-[#334155] leading-relaxed max-w-3xl">
            기관과 기업의 현장 맥락에 맞춘 AI 직무 재설계, D3 데이터 의사결정, 리더십 변화관리 교육 문의를 받고 있습니다.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 inline-flex items-center justify-center gap-2 bg-[#1D4ED8] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#1E40AF] min-h-[44px] transition-colors"
          >
            <Mail size={18} aria-hidden="true" />
            <span>현장 교육 문의하기</span>
          </a>
        </div>
      </section>
    </PageShell>
  );
}

export function FieldNotePostPage({ path }: { path: string }) {
  const post = getFieldNotePost(path);

  if (!post) return <NotFoundPage />;

  const relatedProgram =
    post.slug === 'dongbu-women-ax-data-planner-course'
      ? CORE_PROGRAMS.find(p => p.slug === 'domain-agent-d3') || CORE_PROGRAMS[2]
      : CORE_PROGRAMS.find(p => p.slug === 'work-redesign') || CORE_PROGRAMS[0];

  return (
    <PageShell>
      <section className="pt-36 pb-14 px-6 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-4xl mx-auto">
          <a href="/field-notes" className="inline-flex items-center gap-2 text-sm text-blue-300 hover:text-white font-semibold mb-7">
            ← 현장 인사이트 목록으로
          </a>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="font-bold text-blue-300">{post.category}</span>
            <span className="font-mono-tabular">{post.date}</span>
            <span>{post.location}</span>
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {post.title}
          </h1>
          <p className="mt-5 text-lg md:text-xl text-slate-300 leading-relaxed">{post.description}</p>

          <div className="mt-7 flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-[#1E293B] border border-[#334155] text-slate-200 px-3 py-1.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <article className="py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {post.sections.map(section => (
              <section key={section.heading} className="space-y-5">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A]">{section.heading}</h2>
                <div className="space-y-5 text-base md:text-lg text-[#334155] leading-8">
                  {section.paragraphs.map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.image && (
                  <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <img src={section.image.src} alt={section.image.alt} className="w-full aspect-[16/9] object-cover" />
                    <figcaption className="px-5 py-3.5 text-xs text-[#64748B]">{section.image.caption}</figcaption>
                  </figure>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="text-xl font-extrabold text-[#0F172A]">과정 신청 및 상세 안내</h2>
            <p className="mt-3 text-sm md:text-base text-[#334155] leading-relaxed">
              {post.applicationGuide || '교육 일정, 장소, 신청 방법은 한국생산성본부 과정 상세 페이지에서 확인하실 수 있습니다.'}
            </p>
            {post.link && (
              <a
                href={post.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 bg-[#1D4ED8] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#1E40AF] min-h-[44px] transition-colors"
              >
                <span>{post.link.label}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>

          {post.poster && (
            <figure className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img src={post.poster.src} alt={post.poster.alt} className="w-full object-contain bg-slate-50" />
              <figcaption className="px-5 py-3.5 text-xs text-[#64748B]">{post.poster.caption}</figcaption>
            </figure>
          )}

          <div className="mt-10 rounded-2xl border border-blue-200 bg-[#EFF6FF] p-8">
            <span className="font-mono-tabular text-xs font-bold text-[#1D4ED8] uppercase">
              RELATED DOMAIN PROGRAM · {relatedProgram.domainLink}
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-[#0F172A]">{relatedProgram.title}</h2>
            <p className="mt-3 text-sm md:text-base text-[#334155] leading-relaxed">{relatedProgram.tagline}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`/programs/${relatedProgram.slug}`}
                className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] text-white px-5 py-3 rounded-lg font-bold hover:bg-[#1E40AF] min-h-[44px] transition-colors"
              >
                <span>프로그램 상세 보기</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
