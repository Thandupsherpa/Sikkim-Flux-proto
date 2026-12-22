import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ECOSYSTEM_NODES, INDUSTRIES } from '../data/sikkimFluxData';
import { HighlightArtwork } from './HighlightArtwork';

interface InitiativesAndIndustriesProps {
  onStartProject: () => void;
}

export const InitiativesAndIndustries: React.FC<InitiativesAndIndustriesProps> = ({
  onStartProject,
}) => {
  const [activeNodeId, setActiveNodeId] = useState(ECOSYSTEM_NODES[0].id);
  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === activeNodeId) || ECOSYSTEM_NODES[0];

  return (
    <>
      {/* Industries We Serve */}
      <section className="py-14 sm:py-20 md:py-24 px-4 sm:px-5 md:px-8 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium text-[#F9DC28] mb-2">Industries We Serve</p>
              <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white">
                Partnering across Sikkim&apos;s key sectors
              </h2>
            </div>
            <p className="text-sm text-[#9a9a9a] max-w-[42ch]">
              From hillside homestays and cafés to corporate teams, institutions, and independent
              artists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {INDUSTRIES.map((cluster) => (
              <div key={cluster.group} className="pt-5 border-t border-white/15">
                <h3 className="font-display font-bold text-base text-white mb-4">
                  {cluster.group}
                </h3>
                <ul className="space-y-2.5">
                  {cluster.items.map((item) => (
                    <li key={item} className="text-sm text-[#a8a8a8]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIKKIMOVA Initiative Spotlight */}
      <section
        id="initiatives"
        className="py-14 sm:py-20 md:py-28 px-4 sm:px-5 md:px-8 bg-[#0b0b0b] border-b border-white/10"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#F9DC28] mb-3">
                  Our Initiative · Developing Ecosystem
                </p>
                <h2 className="font-display font-extrabold text-[clamp(1.85rem,1.2rem+3vw,3.1rem)] leading-[1.06] tracking-[-0.025em] text-white mb-4 sm:mb-5">
                  SIKKIMOVA
                </h2>
                <p className="text-[15px] sm:text-base md:text-lg leading-relaxed text-[#b8b8b8] mb-6 sm:mb-8">
                  An emerging all-in-one digital platform initiated by SIKKIM FLUX to connect
                  tourists and local residents with hotels, homestays, taxis, travel agencies,
                  restaurants, local products, events, and tourism services.
                </p>

                {/* Interactive ecosystem node tabs */}
                <div
                  className="flex flex-wrap gap-2 mb-6"
                  role="tablist"
                  aria-label="SIKKIMOVA ecosystem connections"
                >
                  {ECOSYSTEM_NODES.map((node) => {
                    const isActive = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveNodeId(node.id)}
                        className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'text-[#101010]'
                            : 'bg-white/[0.04] text-[#b8b8b8] hover:text-white hover:bg-white/[0.09]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sikkimovaNodeActiveBg"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#F9DC28] rounded-md"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{node.title}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="p-6 rounded-xl bg-[#141414] border border-white/10"
                  >
                    <h3 className="font-display font-bold text-lg text-white mb-2">
                      {activeNode.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#b8b8b8] mb-4">
                      {activeNode.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
                      {activeNode.intendedConnections.map((conn) => (
                        <div key={conn} className="flex items-start gap-2 text-xs text-[#d4d4d4]">
                          <Check size={13} className="text-[#F9DC28] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{conn}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#9a9a9a] max-w-[40ch]">
                  SIKKIMOVA is a developing private initiative to support local entrepreneurs and
                  does not imply government approval or live permit integration.
                </p>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F9DC28] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Partner enquiry</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] rounded-xl overflow-hidden border border-white/10 bg-[#0b0b0b]">
                <HighlightArtwork variant="sikkimova" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
