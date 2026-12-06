import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="py-28 md:py-40 px-6 md:px-12 bg-[#ECE6DA]/50 border-b border-[#1C1B19]/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C85A32] mb-8">
          Personal Philosophy
        </p>

        <blockquote className="font-serif italic text-3xl sm:text-5xl md:text-6xl text-[#1C1B19] leading-[1.15] tracking-tight">
          “{PERSONAL_INFO.philosophyPlaceholder}”
        </blockquote>

        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="w-8 h-[1px] bg-[#1C1B19]/30" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B665E]">
            Editable Placeholder · {PERSONAL_INFO.name}
          </span>
          <span className="w-8 h-[1px] bg-[#1C1B19]/30" />
        </div>
      </motion.div>
    </section>
  );
}
