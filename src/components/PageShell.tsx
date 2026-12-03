import React, { useState } from 'react';
import Navbar from './Navbar';
import InquiryFooter from './InquiryFooter';

export default function PageShell({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] min-h-screen flex flex-col selection:bg-blue-200 selection:text-[#0F172A]">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main className="flex-1">{children}</main>
      <InquiryFooter />
    </div>
  );
}

export function NotFoundPage() {
  return (
    <PageShell>
      <section className="pt-40 pb-24 px-6 text-center max-w-2xl mx-auto">
        <p className="font-mono-tabular text-xs font-bold text-[#1D4ED8] uppercase tracking-widest">404 NOT FOUND</p>
        <h1 className="mt-3 text-3xl md:text-5xl font-extrabold text-[#0F172A]">페이지를 찾을 수 없습니다</h1>
        <p className="mt-4 text-base md:text-lg text-[#334155]">요청하신 주소가 변경되었거나 준비되지 않았습니다.</p>
        <a
          href="/"
          className="mt-8 inline-flex items-center justify-center gap-2 bg-[#1D4ED8] text-white px-7 py-3.5 rounded-lg font-bold hover:bg-[#1E40AF] min-h-[44px] transition-colors"
        >
          홈으로 돌아가기
        </a>
      </section>
    </PageShell>
  );
}
