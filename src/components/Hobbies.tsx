import { motion } from 'framer-motion';
import { HOBBIES } from '../data/portfolioData';

function HobbyMotif({ motif }: { motif: (typeof HOBBIES)[number]['motif'] }) {
  if (motif === 'palette') {
    return (
      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="w-8 h-8 rounded-full bg-[#C85A32]" />
        <span className="w-8 h-8 rounded-full bg-[#4A3B32]" />
        <span className="w-8 h-8 rounded-full border border-[#1C1B19]/30 bg-[#ECE6DA]" />
      </div>
    );
  }
  if (motif === 'horizon') {
    return (
      <div className="w-24 space-y-2" aria-hidden="true">
        <div className="h-[2px] w-full bg-[#C85A32]" />
        <div className="h-[1px] w-4/5 bg-[#1C1B19]/40" />
        <div className="h-[1px] w-3/5 bg-[#1C1B19]/25" />
      </div>
    );
  }
  if (motif === 'strings') {
    return (
      <div className="w-20 space-y-1.5" aria-hidden="true">
        {[0, 1, 2, 3].map((line) => (
          <div key={line} className="h-[1px] w-full bg-[#1C1B19]/35" />
        ))}
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className="w-10 h-10 rounded-full border border-[#1C1B19]/35 flex items-center justify-center"
    >
      <div className="w-4 h-4 rounded-full border border-[#C85A32]" />
    </div>
  );
}

export function Hobbies() {
  return (
    <section id="hobbies" className="py-20 sm:py-28 md:py-32 px-5 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20 pb-8 border-b border-[#1C1B19]/15"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
              Creative Pursuits
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#1C1B19]">
              BEYOND THE ORDINARY
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#6B665E] leading-relaxed">
            Four distinct creative outlets that shape how I observe light, emotion, rhythm, and space.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {HOBBIES.map((hobby, idx) => (
            <motion.article
              key={hobby.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="border border-[#1C1B19]/15 bg-[#ECE6DA]/40 p-6 sm:p-10 flex flex-col justify-between hover:border-[#C85A32]/60 transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-8">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#C85A32]">
                    CHAPTER {hobby.index}
                  </span>
                  <span className="px-3 py-1 border border-[#1C1B19]/15 bg-[#F6F3EC] text-[11px] font-mono uppercase tracking-[0.14em] text-[#1C1B19]">
                    {hobby.tag}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1B19] tracking-tight">
                  {hobby.title}
                </h3>
                <p className="mt-1.5 font-serif italic text-lg sm:text-xl text-[#6B665E]">
                  {hobby.subtitle}
                </p>
                <div className="w-10 h-[1px] bg-[#C85A32] my-5" />
                <p className="text-sm sm:text-base text-[#4A3B32] leading-relaxed">
                  {hobby.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#1C1B19]/10 flex items-center justify-between">
                <HobbyMotif motif={hobby.motif} />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B665E]">
                  0{idx + 1} / 04
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
