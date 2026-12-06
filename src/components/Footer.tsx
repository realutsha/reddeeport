import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="py-10 px-6 md:px-12 bg-[#1C1B19] text-[#F6F3EC]/70">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.18em]">
        <span className="text-[#F6F3EC] font-serif text-lg normal-case tracking-wide">
          {PERSONAL_INFO.name}
        </span>
        <span>Crafted with curiosity · {PERSONAL_INFO.origin}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
