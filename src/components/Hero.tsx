import { motion } from 'framer-motion';
import { ArrowDown, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 px-5 sm:px-8 md:px-12 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid opacity-55"
      />

      <div className="relative max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7 z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 mb-6 sm:mb-8"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#1C1B19]/15 bg-[#ECE6DA] text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#1C1B19]">
              <MapPin className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
              <span>{PERSONAL_INFO.origin} · {PERSONAL_INFO.coordinates}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#6B665E]">
              <span className="w-2 h-2 rounded-full bg-[#C85A32]" />
              <span>{PERSONAL_INFO.status}</span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-[#C85A32] mb-2 sm:mb-3"
          >
            {PERSONAL_INFO.heroEyebrow}
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[3.5rem] sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-[-0.03em] leading-[0.9] text-[#1C1B19]"
            >
              {PERSONAL_INFO.heroTitle}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-8 max-w-xl text-base sm:text-xl md:text-2xl font-light leading-relaxed text-[#4A3B32]"
          >
            {PERSONAL_INFO.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <a
              href="#about"
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 bg-[#1C1B19] text-[#F6F3EC] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C85A32] transition-colors duration-300"
            >
              Explore My World
            </a>
            <a
              href="#future"
              className="inline-flex items-center min-h-[44px] text-xs uppercase tracking-[0.2em] font-medium text-[#1C1B19] border-b border-[#1C1B19]/30 hover:border-[#C85A32] hover:text-[#C85A32] transition-colors"
            >
              Architectural Vision
            </a>
          </motion.div>
        </div>

        {/* Right: Pure Typographic & Geometric Editorial Monolith */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] border border-[#1C1B19]/15 bg-[#ECE6DA] p-6 sm:p-8 flex flex-col justify-between">
            {/* Architectural corner ticks */}
            <div aria-hidden="true" className="absolute -top-3 -right-3 w-full h-full border border-[#C85A32]/45 pointer-events-none" />

            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B665E]">
              <span>ISSUE 01</span>
              <span>PORTFOLIO JOURNAL</span>
            </div>

            {/* Geometric Sun & Arch Motif */}
            <div className="my-auto flex flex-col items-center justify-center py-6">
              <div className="relative w-36 h-44 sm:w-44 sm:h-52 border border-[#1C1B19]/25 rounded-t-full flex items-center justify-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#C85A32]/90" />
                <div className="absolute bottom-4 inset-x-6 h-[1px] bg-[#1C1B19]/30" />
              </div>
              <span className="mt-5 font-serif italic text-xl sm:text-2xl text-[#1C1B19]">
                Art · Structure · Motion
              </span>
            </div>

            <div className="pt-4 border-t border-[#1C1B19]/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A3B32]">
              <span>{PERSONAL_INFO.origin}</span>
              <span>EST. {PERSONAL_INFO.birthday}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll-down indicator */}
      <div className="relative max-w-7xl mx-auto w-full pt-6 mt-8 flex items-center justify-between border-t border-[#1C1B19]/10">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B665E]">
          Personal Portfolio &amp; Creative Journal
        </span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 min-h-[44px] font-mono text-[11px] uppercase tracking-[0.18em] text-[#1C1B19] hover:text-[#C85A32] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
