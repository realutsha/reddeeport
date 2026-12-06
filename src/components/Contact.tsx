import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 md:py-32 px-5 sm:px-8 md:px-12 bg-[#ECE6DA]/60 border-t border-[#1C1B19]/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
              Get In Touch
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#1C1B19] leading-[0.95]">
              LET&apos;S CONNECT.
            </h2>
            <p className="mt-6 max-w-xl text-base sm:text-lg text-[#4A3B32] leading-relaxed">
              Whether it&apos;s about art, architecture, music, Formula 1, or simply sharing a
              thoughtful conversation—I&apos;m always glad to connect with curious minds.
            </p>

            <div className="mt-8 sm:mt-10">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="group inline-flex items-center gap-3 min-h-[44px] text-lg sm:text-2xl font-serif text-[#1C1B19] border-b border-[#1C1B19]/30 pb-2 hover:border-[#C85A32] hover:text-[#C85A32] transition-colors break-all"
              >
                <Mail className="w-5 h-5 text-[#C85A32] shrink-0" />
                <span>{PERSONAL_INFO.contact.email}</span>
                <ArrowUpRight className="w-5 h-5 opacity-60 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B665E]">
                Configurable Email Placeholder
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B665E] mb-4">
              Social Channels (Placeholders)
            </p>
            <div className="divide-y divide-[#1C1B19]/15 border-y border-[#1C1B19]/15">
              {PERSONAL_INFO.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group min-h-[56px] py-3.5 flex items-center justify-between text-[#1C1B19] hover:text-[#C85A32] transition-colors"
                >
                  <div>
                    <span className="font-serif text-2xl block">{social.label}</span>
                    <span className="font-mono text-xs text-[#6B665E]">{social.handle}</span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#6B665E] group-hover:text-[#C85A32] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#6B665E]">
              <MapPin className="w-4 h-4 text-[#C85A32]" />
              <span>Based in {PERSONAL_INFO.contact.location}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
