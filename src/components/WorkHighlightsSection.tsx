import React, { useState, useEffect } from 'react';
import { ArrowUpRight, X, Check, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  WORK_HIGHLIGHTS,
  WorkCategory,
  WorkHighlight,
  ServiceId,
} from '../data/sikkimFluxData';
import { HighlightArtwork } from './HighlightArtwork';

interface WorkHighlightsSectionProps {
  onEnquireForService: (serviceId: ServiceId) => void;
}

const FILTER_TABS: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All Highlights' },
  { id: 'media', label: 'Media & Reels' },
  { id: 'brand', label: 'Brand & Ads' },
  { id: 'events', label: 'Events' },
  { id: 'web', label: 'Web & Digital' },
  { id: 'pr', label: 'PR & Strategy' },
];

export const WorkHighlightsSection: React.FC<WorkHighlightsSectionProps> = ({
  onEnquireForService,
}) => {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('all');
  const [selectedWork, setSelectedWork] = useState<WorkHighlight | null>(null);

  const filteredWork =
    activeFilter === 'all'
      ? WORK_HIGHLIGHTS
      : WORK_HIGHLIGHTS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    if (selectedWork) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedWork]);

  return (
    <section id="work" className="py-14 sm:py-20 md:py-28 px-4 sm:px-5 md:px-8 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-medium text-[#F9DC28] mb-3">Selected Work &amp; Highlights</p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,1.2rem+2.5vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-white">
              Flagship capabilities in focus
            </h2>
          </div>
          <p className="text-sm text-[#9a9a9a] max-w-[46ch]">
            A curated showcase of SIKKIM FLUX&apos;s flagship initiative and signature production
            formats. Client case studies and verified metrics are published strictly with approval.
          </p>
        </div>

        {/* Functional interactive filter bar */}
        <div
          className="flex flex-wrap items-center gap-2 pb-4 mb-8 sm:mb-10 border-b border-white/10"
          role="tablist"
          aria-label="Filter highlights by discipline"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-0 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#101010]'
                    : 'text-[#b8b8b8] hover:text-white bg-white/[0.03] hover:bg-white/[0.07]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workFilterActiveBg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#F9DC28] rounded-md"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredWork.map((item) => {
              const spanWide = activeFilter === 'all' && item.id === 'sikkimova-ecosystem';
              const spanWideSecond = activeFilter === 'all' && item.id === 'himalayan-retreat-film';
              const colClass =
                spanWide
                  ? 'md:col-span-2 lg:col-span-2'
                  : spanWideSecond
                  ? 'lg:col-span-1'
                  : '';

              return (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedWork(item)}
                  className={`group text-left rounded-xl bg-[#161616] border border-white/10 hover:border-[#F9DC28]/55 overflow-hidden flex flex-col transition-colors duration-200 cursor-pointer ${colClass}`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      spanWide ? 'aspect-[16/9] md:aspect-[16/8.2]' : 'aspect-[16/10]'
                    }`}
                  >
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <HighlightArtwork variant={item.visualVariant} />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#9a9a9a] mb-2">
                        <span className="min-w-0">
                          {item.categoryLabel}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {item.statusLabel}
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-[#9a9a9a] group-hover:text-[#F9DC28] transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#b8b8b8]">{item.subtitle}</p>
                    </div>

                    <div className="pt-3 border-t border-white/10 text-xs text-[#9a9a9a]">
                      Industry: {item.industry}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen / Lightbox Highlight Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/82 backdrop-blur-sm"
              onClick={() => setSelectedWork(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-xl bg-[#121212] border border-white/15"
            >
              <div className="relative aspect-[16/9] sm:aspect-[16/8.5] w-full overflow-hidden border-b border-white/10">
                <HighlightArtwork variant={selectedWork.visualVariant} hideLabels />
                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-md bg-black/75 border border-white/25 text-white hover:border-[#F9DC28] hover:text-[#F9DC28] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close highlight details"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-6 md:p-10 space-y-6 sm:space-y-7">
                <div>
                  <p className="text-xs text-[#F9DC28] mb-2">
                    {selectedWork.categoryLabel}
                    <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                    {selectedWork.industry}
                    <span className="mx-2 text-white/30" aria-hidden="true">·</span>
                    {selectedWork.statusLabel}
                  </p>
                  <h3
                    id="work-modal-title"
                    className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight"
                  >
                    {selectedWork.title}
                  </h3>
                  <p className="text-base text-[#b8b8b8] mt-1">{selectedWork.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
                  <div>
                    <h4 className="font-display font-bold text-sm text-white mb-2">Project brief</h4>
                    <p className="text-sm leading-relaxed text-[#b8b8b8]">{selectedWork.brief}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white mb-2">
                      Creative approach
                    </h4>
                    <p className="text-sm leading-relaxed text-[#b8b8b8]">
                      {selectedWork.approach}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-display font-bold text-sm text-white mb-3">
                    Scope &amp; deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedWork.deliverables.map((del) => (
                      <div key={del} className="flex items-start gap-2.5 text-sm text-[#d4d4d4]">
                        <Check size={15} className="text-[#F9DC28] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#9a9a9a] max-w-[46ch]">{selectedWork.note}</p>
                  <button
                    type="button"
                    onClick={() => {
                      const serviceId = selectedWork.serviceId;
                      setSelectedWork(null);
                      onEnquireForService(serviceId);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request similar scope</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
