import React, { useState } from 'react';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BLUEPRINT_PHASES,
  BLUEPRINT_SITEMAP,
  COLOR_TOKENS,
  FOUNDER_CHECKLIST,
  BRAND_LOGO_SRC,
} from '../data/sikkimFluxData';

type ConceptTab = 'visual' | 'sitemap' | 'workflow' | 'launch';

const TABS: { id: ConceptTab; label: string }[] = [
  { id: 'visual', label: 'Visual System' },
  { id: 'sitemap', label: 'Sitemap & Routes' },
  { id: 'workflow', label: 'Lead Workflow' },
  { id: 'launch', label: 'Launch Plan' },
];

const FUNNEL_STEPS = [
  { step: '01', title: 'Select service', desc: 'Visitor picks a core pillar or 360° package' },
  { step: '02', title: 'Complete brief', desc: 'Name, email/phone, budget & project brief' },
  { step: '03', title: 'Validate & store', desc: 'Input validation, rate limiting & spam guard' },
  { step: '04', title: 'Inbox notification', desc: 'Routed to official business contact channel' },
  { step: '05', title: 'Owner follow-up', desc: 'Tracked from New → Meeting → Proposal → Won' },
];

export const BlueprintConceptSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ConceptTab>('visual');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section id="blueprint" className="py-14 sm:py-20 md:py-28 px-4 sm:px-5 md:px-8 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-medium text-[#F9DC28] mb-3">
              Website Design Concept · Master Blueprint
            </p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,1.2rem+2.5vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-white">
              Inside the brand &amp; architecture system
            </h2>
          </div>
          <p className="text-sm text-[#9a9a9a] max-w-[46ch]">
            Derived directly from the official SIKKIM FLUX logo and proposed website blueprint.
            Explore the color tokens, route architecture, enquiry funnel, and 4-week rollout plan.
          </p>
        </div>

        {/* Concept Tab Controls */}
        <div
          className="flex flex-wrap items-center gap-2 pb-4 mb-8 sm:mb-10 border-b border-white/10"
          role="tablist"
          aria-label="Website blueprint sections"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-0 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#101010]'
                    : 'text-[#b8b8b8] hover:text-white bg-white/[0.03] hover:bg-white/[0.08]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blueprintTabActiveBg"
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

        <AnimatePresence mode="wait">
          {activeTab === 'visual' && (
            <motion.div
              key="visual"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-10"
            >
              {/* Color Tokens derived from logo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {COLOR_TOKENS.map((token) => (
                  <button
                    key={token.hex}
                    type="button"
                    onClick={() => handleCopyHex(token.hex)}
                    className="group text-left rounded-xl overflow-hidden border border-white/10 hover:border-[#F9DC28]/60 transition-colors bg-[#161616] cursor-pointer"
                    aria-label={`Copy ${token.name} hex color ${token.hex}`}
                  >
                    <div
                      className="h-28 p-4 flex flex-col justify-between"
                      style={{ backgroundColor: token.hex, color: token.textOn }}
                    >
                      <span className="font-mono text-xs font-medium flex items-center justify-between">
                        <span>{token.hex}</span>
                        {copiedHex === token.hex ? (
                          <span className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold">
                            <Check size={13} /> Copied
                          </span>
                        ) : (
                          <Copy size={13} className="opacity-60 group-hover:opacity-100" />
                        )}
                      </span>
                      <span className="font-display font-bold text-lg">{token.name}</span>
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#a8a8a8]">{token.role}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Typography & Logo Usage Spec */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 md:p-8 rounded-xl bg-[#161616] border border-white/10 space-y-6">
                  <p className="text-xs text-[#F9DC28]">Typography &amp; Grid Hierarchy</p>
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-white/10">
                      <p className="text-xs text-[#9a9a9a] mb-1">Display · Archivo Bold/ExtraBold</p>
                      <p className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight">
                        Built in Sikkim.
                      </p>
                    </div>
                    <div className="pb-4 border-b border-white/10">
                      <p className="text-xs text-[#9a9a9a] mb-1">Body · Manrope Regular/SemiBold</p>
                      <p className="text-base text-[#b8b8b8] leading-relaxed">
                        Clear, balanced editorial copy tuned for optical comfort on dark Power
                        Black surfaces with WCAG 2.2 AA contrast.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-6 text-xs text-[#9a9a9a] font-mono tabular-nums">
                      <span>Desktop: 12 cols / 1200px</span>
                      <span>Tablet: 8 cols</span>
                      <span>Mobile: 4 cols</span>
                      <span>Motion: Reduced-motion safe</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 md:p-8 rounded-xl bg-[#070707] border border-white/10 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs text-[#F9DC28] mb-2">Primary Logo Placement</p>
                    <p className="text-xs text-[#9a9a9a]">
                      Original supplied artwork preserved on jet-black field; no substitute marks.
                    </p>
                  </div>
                  <div className="aspect-[16/9] w-full flex items-center justify-center overflow-hidden">
                    <img
                      src={BRAND_LOGO_SRC}
                      alt="SIKKIM FLUX brand mark lockup"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain sm:scale-110"
                    />
                  </div>
                  <p className="text-xs text-[#9a9a9a]">
                    Recommended rule: 60% Power Black · 30% Carbon &amp; White · 10% Flux Yellow.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'sitemap' && (
            <motion.div
              key="sitemap"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-[#161616] border border-white/10 overflow-hidden"
            >
              <div
                className="overflow-x-auto"
                role="region"
                aria-label="Sitemap and routes"
                tabIndex={0}
              >
                <table className="w-full text-left border-collapse">
                  <thead className="hidden sm:table-header-group">
                    <tr className="border-b border-white/10 text-xs text-[#9a9a9a]">
                      <th className="py-4 px-6 font-medium">Route</th>
                      <th className="py-4 px-6 font-medium">Purpose &amp; primary action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm">
                    {BLUEPRINT_SITEMAP.map((row) => (
                      <tr
                        key={row.route}
                        className="flex flex-col sm:table-row gap-1 py-3.5 px-4 sm:p-0 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="sm:py-3.5 sm:px-6 font-mono text-xs text-[#F9DC28] break-words sm:whitespace-nowrap">
                          {row.route}
                        </td>
                        <td className="sm:py-3.5 sm:px-6 text-xs sm:text-sm text-[#d4d4d4]">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'workflow' && (
            <motion.div
              key="workflow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {FUNNEL_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    className="relative p-5 rounded-xl bg-[#161616] border border-white/10 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#F9DC28] tabular-nums">
                        {item.step}
                      </span>
                      {idx < FUNNEL_STEPS.length - 1 && (
                        <ArrowRight size={14} className="text-white/25 hidden lg:block" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#9a9a9a]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 md:p-8 rounded-xl bg-[#161616] border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <h4 className="font-display font-bold text-white mb-2">Validation &amp; Spam Guard</h4>
                  <p className="text-[#9a9a9a] leading-relaxed text-xs">
                    Server-side validation, rate limiting, strict contact-method verification, and
                    zero exposed credentials prior to production deployment.
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-white mb-2">Lead Lifecycle Tracking</h4>
                  <p className="text-[#9a9a9a] leading-relaxed text-xs">
                    Every enquiry captures service, timestamp, source/UTM tag, and pipeline status:
                    New, Contacted, Meeting, Proposal, Won, or Lost.
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-white mb-2">Performance Targets</h4>
                  <p className="text-[#9a9a9a] font-mono leading-relaxed text-xs tabular-nums">
                    LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 across mobile devices and regional
                    networks.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'launch' && (
            <motion.div
              key="launch"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BLUEPRINT_PHASES.map((item) => (
                  <div
                    key={item.week}
                    className="p-6 rounded-xl bg-[#161616] border border-white/10 space-y-2"
                  >
                    <span className="font-mono text-xs text-[#F9DC28] tabular-nums">
                      {item.week}
                    </span>
                    <h3 className="font-display font-bold text-lg text-white">{item.phase}</h3>
                    <p className="text-sm text-[#9a9a9a] leading-relaxed">{item.deliverable}</p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5 p-6 md:p-8 rounded-xl bg-[#161616] border border-white/10">
                <p className="text-xs text-[#F9DC28] mb-2">Founder Approval Checklist</p>
                <h3 className="font-display font-bold text-lg text-white mb-4">
                  Required before publication
                </h3>
                <ul className="space-y-2.5">
                  {FOUNDER_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#b8b8b8]">
                      <Check size={14} className="text-[#F9DC28] mt-1 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
