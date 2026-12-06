import { motion } from 'framer-motion';
import { Box, Gamepad2 } from 'lucide-react';

export function GamingUniverse() {
  return (
    <section
      id="gaming"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#2B241E] text-[#F6F3EC] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#F6F3EC]/15"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
              Digital Playgrounds
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
              GAMING UNIVERSE
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#F6F3EC]/65 leading-relaxed">
            Two contrasting worlds—one built on split-second competitive strategy, the other on
            limitless creative construction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* eFootball */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="relative p-8 sm:p-10 border border-[#F6F3EC]/15 bg-[#1F1A16] hover:border-[#C85A32]/60 transition-colors duration-300"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32]">
                Competitive Pitch
              </span>
              <Gamepad2 className="w-5 h-5 text-[#C85A32]" />
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">eFootball</h3>
            <p className="text-[#F6F3EC]/75 leading-relaxed mb-6">
              Fast-paced tactical battles, fluid passing, and the pure adrenaline of competitive
              football. Every match is a test of anticipation, composure, and strategy.
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F6F3EC]/70">
              <span className="px-3 py-1 border border-[#F6F3EC]/15">Strategy</span>
              <span className="px-3 py-1 border border-[#F6F3EC]/15">Competition</span>
              <span className="px-3 py-1 border border-[#F6F3EC]/15">Precision</span>
            </div>
          </motion.div>

          {/* Minecraft */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative p-8 sm:p-10 border border-[#F6F3EC]/15 bg-[#1F1A16] hover:border-[#C85A32]/60 transition-colors duration-300 overflow-hidden"
          >
            {/* Subtle voxel/blocky geometric accent */}
            <div
              aria-hidden="true"
              className="absolute top-6 right-6 grid grid-cols-3 gap-1 opacity-15"
            >
              <div className="w-3 h-3 bg-[#C85A32]" />
              <div className="w-3 h-3 bg-[#F6F3EC]" />
              <div className="w-3 h-3 bg-transparent" />
              <div className="w-3 h-3 bg-[#F6F3EC]" />
              <div className="w-3 h-3 bg-[#C85A32]" />
              <div className="w-3 h-3 bg-[#F6F3EC]" />
            </div>

            <div className="flex items-center justify-between mb-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C85A32]">
                Infinite Sandbox
              </span>
              <Box className="w-5 h-5 text-[#C85A32]" />
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">Minecraft</h3>
            <p className="text-[#F6F3EC]/75 leading-relaxed mb-6">
              A boundless canvas for architectural experimentation, exploration, and imagination.
              Block by block, it turns raw ideas into worlds with limitless possibilities.
            </p>
            <div className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F6F3EC]/70">
              <span className="px-3 py-1 border border-[#F6F3EC]/15">Creativity</span>
              <span className="px-3 py-1 border border-[#F6F3EC]/15">Construction</span>
              <span className="px-3 py-1 border border-[#F6F3EC]/15">Exploration</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
