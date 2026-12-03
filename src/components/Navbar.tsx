import React from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

type NavbarProps = {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
};

const NAV_LINKS = [
  { label: 'DOMAIN 솔루션', href: '/#methodology' },
  { label: '핵심 프로그램', href: '/#programs' },
  { label: '전문가', href: '/#experts' },
  { label: '인사이트', href: '/blog' },
  { label: '현장 기록', href: '/field-notes' }
];

export default function Navbar({ isMenuOpen, setIsMenuOpen }: NavbarProps) {
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <nav aria-label="주 메뉴" className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
        <a
          href="/"
          className="flex items-center gap-2.5 text-[#0F172A] font-display font-extrabold text-xl tracking-tight min-h-[44px]"
        >
          <span className="inline-block w-2.5 h-2.5 bg-[#1D4ED8]" aria-hidden="true" />
          <span>Lab Re:work</span>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#334155]">
          {NAV_LINKS.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/services"
            className="text-sm font-semibold text-[#334155] hover:text-[#0F172A] px-3 py-2 min-h-[44px] inline-flex items-center transition-colors"
          >
            서비스 전체
          </a>
          <a
            href="/#contact"
            className="inline-flex items-center gap-1.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-bold px-5 py-2.5 rounded-lg min-h-[44px] transition-colors"
          >
            <span>도입·자문 문의</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-100 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(item => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="py-3 px-2 text-base font-semibold text-[#0F172A] hover:text-[#1D4ED8] border-b border-slate-100 min-h-[44px] flex items-center"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/services"
                onClick={closeMenu}
                className="py-3 px-2 text-base font-semibold text-[#334155] hover:text-[#1D4ED8] border-b border-slate-100 min-h-[44px] flex items-center"
              >
                서비스 전체 보기
              </a>
              <a
                href="/#contact"
                onClick={closeMenu}
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold px-5 py-3.5 rounded-lg min-h-[48px] transition-colors"
              >
                <span>도입·자문 문의</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
