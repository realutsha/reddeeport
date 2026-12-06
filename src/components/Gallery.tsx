import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import {
  ARCHIVE_ENTRIES,
  type GalleryCategory,
  type ArchiveEntry,
} from '../data/portfolioData';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Photography',
  'Art & Painting',
  'Travel',
  'Architecture & Inspiration',
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<ArchiveEntry | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? ARCHIVE_ENTRIES
      : ARCHIVE_ENTRIES.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 md:py-32 px-5 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#1C1B19]/15">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#C85A32] mb-3">
              Creative Archive
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#1C1B19]">
              PERSONAL GALLERY
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[44px] px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors duration-200 border ${
                    isActive
                      ? 'bg-[#1C1B19] text-[#F6F3EC] border-[#1C1B19]'
                      : 'bg-transparent text-[#6B665E] border-[#1C1B19]/15 hover:border-[#1C1B19]/40 hover:text-[#1C1B19]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure Typographic & Geometric Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setSelectedItem(item)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.3 }}
                className="group text-left border border-[#1C1B19]/15 bg-[#ECE6DA]/45 p-6 sm:p-8 flex flex-col justify-between min-h-[220px] hover:border-[#C85A32] transition-colors duration-300"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-xs text-[#C85A32] tracking-[0.18em]">
                    NO. {item.index}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-[#1C1B19]/15 flex items-center justify-center text-[#1C1B19] group-hover:bg-[#1C1B19] group-hover:text-[#F6F3EC] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="my-6">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1B19] group-hover:text-[#C85A32] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A3B32] leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1C1B19]/10 flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B665E]">
                  <span>{item.category}</span>
                  <span>{item.year}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#1C1B19]/85 flex items-center justify-center p-5 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-[#F6F3EC] text-[#1C1B19] border border-[#1C1B19]/20 p-6 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close entry preview"
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#1C1B19] hover:text-[#C85A32] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C85A32]">
                {selectedItem.category} · {selectedItem.year}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#1C1B19] mt-2">
                {selectedItem.title}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B665E] mt-2">
                Medium: {selectedItem.medium}
              </p>
              <div className="w-12 h-[1px] bg-[#C85A32] my-6" />
              <p className="text-base text-[#4A3B32] leading-relaxed">
                {selectedItem.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
