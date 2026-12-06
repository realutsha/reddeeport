import { motion } from 'framer-motion';
import { Gauge, Trophy } from 'lucide-react';

export function Interests() {
  return (
    <section
      id="interests"
      className="py-24 md:py-36 px-6 md:px-12 bg-[#1C1B19] text-[#F6F3EC] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 md:mb-24"
        >
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
            Passion &amp; Adrenaline
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            THINGS THAT INSPIRE ME
          </h2>
          <p className="mt-4 max-w-2xl text-[#F6F3EC]/70 text-base md:text-lg leading-relaxed">
            The thrill of competition, the beauty of teamwork, the pursuit of speed, and the
            relentless dedication behind every achievement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Formula 1 Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group relative border border-[#F6F3EC]/15 bg-[#24221F] p-8 sm:p-12 overflow-hidden"
          >
            {/* Animated racing speed lines */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-20">
              <div className="absolute top-10 -left-10 w-64 h-[1px] bg-gradient-to-r from-transparent via-[#C85A32] to-transparent group-hover:translate-x-24 transition-transform duration-700" />
              <div className="absolute top-16 left-12 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#F6F3EC] to-transparent group-hover:translate-x-32 transition-transform duration-1000" />
              <div className="absolute bottom-14 right-0 w-72 h-[1px] bg-gradient-to-r from-transparent via-[#C85A32] to-transparent group-hover:-translate-x-20 transition-transform duration-700" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C85A32]">
                  01 / Motorsport
                </span>
                <Gauge className="w-6 h-6 text-[#C85A32]" />
              </div>

              <h3 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
                Formula 1
              </h3>
              <p className="text-[#F6F3EC]/75 text-base md:text-lg leading-relaxed mb-8">
                Where millimetres and milliseconds decide everything. Formula 1 captivates me with
                its aerodynamic precision, split-second strategy, and the fearless human focus
                inside every cockpit.
              </p>

              {/* Telemetry-style minimal bar */}
              <div className="pt-6 border-t border-[#F6F3EC]/10 grid grid-cols-3 gap-4 font-mono text-xs">
                <div>
                  <span className="block text-[#F6F3EC]/45 mb-1">FOCUS</span>
                  <span className="text-[#F6F3EC]">Aerodynamics</span>
                </div>
                <div>
                  <span className="block text-[#F6F3EC]/45 mb-1">ESSENCE</span>
                  <span className="text-[#F6F3EC]">Precision</span>
                </div>
                <div>
                  <span className="block text-[#F6F3EC]/45 mb-1">SPIRIT</span>
                  <span className="text-[#C85A32]">Full Throttle</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Football Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group relative border border-[#F6F3EC]/15 bg-[#24221F] p-8 sm:p-12 overflow-hidden"
          >
            {/* Subtle tactical pitch geometry */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="absolute -right-12 -bottom-12 w-64 h-64 text-[#F6F3EC]/[0.04] group-hover:text-[#C85A32]/10 transition-colors duration-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="100" cy="100" r="46" />
              <line x1="100" y1="0" x2="100" y2="200" />
              <rect x="10" y="10" width="180" height="180" />
            </svg>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C85A32]">
                  02 / The Beautiful Game
                </span>
                <Trophy className="w-6 h-6 text-[#C85A32]" />
              </div>

              <h3 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
                Football
              </h3>
              <p className="text-[#F6F3EC]/75 text-base md:text-lg leading-relaxed mb-8">
                More than a sport—it is rhythm, vision, and collective heart. Football inspires me
                through the beauty of teamwork, tactical intelligence, and the unyielding passion
                that unites millions.
              </p>

              <div className="pt-6 border-t border-[#F6F3EC]/10 grid grid-cols-3 gap-4 font-mono text-xs">
                <div>
                  <span className="block text-[#F6F3EC]/45 mb-1">VALUE</span>
                  <span className="text-[#F6F3EC]">Teamwork</span>
                </div>
                <div>
                  <span className="block text-[#F6F3EC]/45 mb-1">CRAFT</span>
                  <span className="text-[#F6F3EC]">Strategy</span>
                </div>
                <div>
                  <span className="block text-[#F6F3EC]/45 mb-1">HEART</span>
                  <span className="text-[#C85A32]">Dedication</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
