import React, { useState, useEffect } from 'react';
import { ArrowUpRight, X, Check, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES, ServiceId, ServiceItem } from '../data/sikkimFluxData';
import { SpotlightCard } from './SpotlightCard';

interface ServicesSectionProps {
  onEnquireForService: (serviceId: ServiceId) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onEnquireForService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    if (selectedService) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  return (
    <section id="services" className="py-14 sm:py-20 md:py-28 px-4 sm:px-5 md:px-8 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14"
        >
          <div>
            <p className="text-xs font-medium text-[#F9DC28] mb-3">Our Services</p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,1.2rem+2.5vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-white">
              Eight integrated pillars under one roof
            </h2>
          </div>
          <p className="text-sm text-[#9a9a9a] max-w-[44ch]">
            Select any capability to review proposed deliverables, engagement steps, and commercial
            notes. Tailored quotations are prepared for every brief.
          </p>
        </motion.div>

        {/* Asymmetric bento grid of all 8 services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => {
            const isWide = service.id === 'content' || service.id === 'marketing';
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.045, 0.22),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={isWide ? 'lg:col-span-2' : 'lg:col-span-1'}
              >
                <SpotlightCard
                  as="button"
                  onClick={() => setSelectedService(service)}
                  className="group h-full w-full text-left p-5 sm:p-6 md:p-7 rounded-xl bg-[#161616] hover:bg-[#1a1a1a] border border-white/10 hover:border-[#F9DC28]/55 transition-colors duration-200 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
                      <span className="font-mono text-xs text-[#F9DC28] tabular-nums">
                        {service.index}. {service.shortTitle}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className="text-[#9a9a9a] group-hover:text-[#F9DC28] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl text-white tracking-tight mb-2.5 sm:mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#b8b8b8] max-w-[60ch]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#9a9a9a]">
                    <span>{service.deliverables.length} key deliverables</span>
                    <span className="group-hover:text-white transition-colors">View scope</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Commercial approach note from Blueprint p.4 */}
        <p className="mt-8 text-xs text-[#9a9a9a]">
          Commercial note: We prepare tailored quotations at launch. Paid media spend, travel,
          venues, and third-party production costs are separated transparently from agency fees.
        </p>
      </div>

      {/* Service Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-xl h-dvh bg-[#121212] border-l border-white/10 overflow-y-auto px-5 sm:px-6 md:px-10 pt-[max(1.25rem,env(safe-area-inset-top,0px))] pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-white/10">
                  <span className="font-mono text-[11px] sm:text-xs text-[#F9DC28] tabular-nums min-w-0 break-all">
                    Service {selectedService.index} · /services/{selectedService.slug}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="w-10 h-10 shrink-0 rounded-md border border-white/15 flex items-center justify-center text-white hover:border-[#F9DC28] hover:text-[#F9DC28] transition-colors cursor-pointer"
                    aria-label="Close service details"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </div>

                <h3
                  id="service-drawer-title"
                  className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight mt-7 mb-3"
                >
                  {selectedService.title}
                </h3>
                <p className="text-base text-[#F9DC28] mb-4">{selectedService.tagline}</p>
                <p className="text-sm leading-relaxed text-[#b8b8b8] mb-8">
                  {selectedService.problemSolved}
                </p>

                <div className="mb-8">
                  <h4 className="font-display font-bold text-sm text-white mb-4">
                    Proposed deliverables
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#d4d4d4]">
                        <Check size={15} className="text-[#F9DC28] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8 pt-6 border-t border-white/10">
                  <h4 className="font-display font-bold text-sm text-white mb-4">
                    Engagement process
                  </h4>
                  <ol className="space-y-3">
                    {selectedService.engagementSteps.map((step, i) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-[#b8b8b8]">
                        <span className="font-mono text-xs text-[#F9DC28] tabular-nums mt-0.5">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {selectedService.faqs.length > 0 && (
                  <div className="pt-6 border-t border-white/10 space-y-4">
                    <h4 className="font-display font-bold text-sm text-white">
                      Frequently asked questions
                    </h4>
                    {selectedService.faqs.map((faq) => (
                      <div key={faq.q} className="space-y-1">
                        <p className="text-sm font-semibold text-white">{faq.q}</p>
                        <p className="text-sm text-[#9a9a9a] leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedService.id;
                    setSelectedService(null);
                    onEnquireForService(id);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-bold text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors cursor-pointer"
                >
                  <span>Start a {selectedService.shortTitle} project</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
