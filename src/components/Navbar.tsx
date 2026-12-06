import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'interests', label: 'Interests', href: '#interests' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F6F3EC]/95 border-b border-[#1C1B19]/10 py-3'
            : 'bg-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between">
          <a
            href="#home"
            className="inline-flex items-center min-h-[44px] font-serif text-2xl md:text-3xl font-semibold tracking-[0.06em] text-[#1C1B19] hover:text-[#C85A32] transition-colors"
          >
            {PERSONAL_INFO.name}
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative inline-flex items-center min-h-[44px] text-xs uppercase tracking-[0.2em] font-medium transition-colors ${
                    isActive
                      ? 'text-[#C85A32]'
                      : 'text-[#1C1B19]/75 hover:text-[#1C1B19]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-2 left-0 h-[1.5px] bg-[#C85A32] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#1C1B19] hover:text-[#C85A32] transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#1C1B19] text-[#F6F3EC] flex flex-col justify-between p-6 sm:p-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-2xl tracking-[0.06em]">{PERSONAL_INFO.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-[#F6F3EC] hover:text-[#C85A32] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[52px] font-serif text-3xl sm:text-4xl tracking-tight hover:text-[#C85A32] transition-colors flex items-baseline gap-4 py-1"
                >
                  <span className="font-mono text-xs text-[#C85A32]">0{idx + 1}</span>
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="border-t border-[#F6F3EC]/15 pt-5 flex items-center justify-between text-xs text-[#F6F3EC]/60 font-mono">
              <span>{PERSONAL_INFO.origin}</span>
              <span>{PERSONAL_INFO.coordinates}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
