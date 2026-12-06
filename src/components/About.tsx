import { motion } from 'framer-motion';
import { Calendar, Compass, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 md:py-32 px-5 sm:px-8 md:px-12 bg-[#ECE6DA]/50 border-y border-[#1C1B19]/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left: Typographic Identity Dossier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className="border border-[#1C1B19]/15 bg-[#F6F3EC] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B665E] pb-4 border-b border-[#1C1B19]/10">
              <span>01 / Identity Dossier</span>
              <span className="text-[#C85A32]">BD</span>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#6B665E] mb-1">
                  <Compass className="w-3.5 h-3.5 text-[#C85A32]" />
                  <span>Origin</span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">
                  {PERSONAL_INFO.origin}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#6B665E] mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#C85A32]" />
                  <span>Birthday</span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">
                  {PERSONAL_INFO.birthday}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#6B665E] mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                  <span>Aspiration</span>
                </div>
                <p className="font-serif text-2xl sm:text-3xl text-[#1C1B19]">
                  Architectural Engineer
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Personal Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
            Personal Journal
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#1C1B19] leading-[1.05]">
            A LITTLE ABOUT ME
          </h2>

          <p className="mt-6 sm:mt-8 text-xl sm:text-2xl font-serif italic text-[#4A3B32] leading-relaxed">
            “{PERSONAL_INFO.intro}”
          </p>

          <p className="mt-5 text-base md:text-lg text-[#4A3B32]/90 leading-relaxed max-w-2xl">
            Driven by curiosity and a deep appreciation for both art and structure, I see the world
            as a canvas waiting to be understood—whether through the brushstrokes of a painting,
            the chords of an acoustic guitar, or the lines of a future architectural blueprint.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
