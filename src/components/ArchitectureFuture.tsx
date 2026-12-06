import { motion } from 'framer-motion';
import { Compass, Layers, Ruler } from 'lucide-react';

export function ArchitectureFuture() {
  return (
    <section
      id="future"
      className="py-20 sm:py-28 md:py-32 px-5 sm:px-8 md:px-12 arch-grid relative overflow-hidden border-b border-[#1C1B19]/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
            My Future · Career Aspiration
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-[#1C1B19] leading-[0.98]">
            IMAGINING TODAY.
            <br />
            <span className="italic font-normal text-[#4A3B32]">BUILDING TOMORROW.</span>
          </h2>
        </motion.div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Pure Blueprint & Technical Elevation Canvas (No Images) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <div className="relative border border-[#1C1B19]/20 bg-[#F6F3EC] p-6 sm:p-10">
              {/* Blueprint corner crosshairs */}
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B665E] mb-6">
                <span>SHEET A-01 · ELEVATION STUDY</span>
                <span className="text-[#C85A32]">SCALE 1:100</span>
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 480 220"
                className="w-full h-auto text-[#1C1B19]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                {/* Ground datum */}
                <line x1="16" y1="190" x2="464" y2="190" strokeDasharray="4 4" />
                {/* Left wing */}
                <rect x="40" y="96" width="110" height="94" />
                <line x1="40" y1="126" x2="150" y2="126" strokeOpacity="0.35" />
                <line x1="40" y1="158" x2="150" y2="158" strokeOpacity="0.35" />
                {/* Central pavilion */}
                <rect x="150" y="46" width="160" height="144" />
                <line x1="190" y1="46" x2="190" y2="190" strokeOpacity="0.3" />
                <line x1="230" y1="46" x2="230" y2="190" strokeOpacity="0.3" />
                <line x1="270" y1="46" x2="270" y2="190" strokeOpacity="0.3" />
                {/* Cantilever roof */}
                <line x1="136" y1="46" x2="324" y2="46" stroke="#C85A32" strokeWidth="2.2" />
                {/* Right wing */}
                <rect x="310" y="112" width="126" height="78" />
                <circle cx="373" cy="151" r="18" stroke="#C85A32" strokeOpacity="0.8" />
                {/* Dimension line */}
                <line x1="40" y1="206" x2="436" y2="206" strokeOpacity="0.45" />
                <line x1="40" y1="201" x2="40" y2="211" strokeOpacity="0.45" />
                <line x1="436" y1="201" x2="436" y2="211" strokeOpacity="0.45" />
              </svg>

              <div className="mt-6 pt-4 border-t border-[#1C1B19]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B665E]">
                <span>ASPIRING ARCHITECTURAL ENGINEER</span>
                <span className="text-[#C85A32]">CONCEPT · STRUCTURE · PURPOSE</span>
              </div>
            </div>
          </motion.div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-lg sm:text-xl text-[#1C1B19] leading-relaxed font-light">
              My goal is to become a successful{' '}
              <span className="font-medium text-[#C85A32]">Architectural Engineer</span>—bridging
              artistic imagination with structural precision.
            </p>
            <p className="text-base text-[#4A3B32] leading-relaxed">
              I want to transform creative ideas into meaningful, resilient spaces that serve people
              and stand the test of time. Every sketch, every observation of light and shadow, and
              every curiosity about how things are built is a step toward that future.
            </p>

            <div className="pt-6 border-t border-[#1C1B19]/15 space-y-5">
              <div className="flex items-start gap-3.5">
                <Ruler className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#1C1B19]">Design Meets Engineering</h3>
                  <p className="text-sm text-[#6B665E]">
                    Balancing aesthetic form with structural integrity and sustainability.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Layers className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#1C1B19]">Meaningful Impact</h3>
                  <p className="text-sm text-[#6B665E]">
                    Building spaces that inspire communities and make a lasting difference.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Compass className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#1C1B19]">Continuous Learning</h3>
                  <p className="text-sm text-[#6B665E]">
                    Exploring geometry, materials, and modern architectural systems.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
