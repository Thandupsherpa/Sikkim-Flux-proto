import React from 'react';
import { motion } from 'framer-motion';
import { CORE_VALUES, PROCESS_STEPS } from '../data/sikkimFluxData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-20 md:py-28 px-4 sm:px-5 md:px-8 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto">
        {/* Intro split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-12 sm:pb-16 border-b border-white/10"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#F9DC28] mb-3">About SIKKIM FLUX</p>
            <h2 className="font-display font-bold text-[clamp(1.75rem,1.2rem+2.5vw,2.85rem)] leading-[1.08] tracking-[-0.025em] text-white">
              More than an agency. Your growth partner.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#b8b8b8]">
            <p>
              SIKKIM FLUX is an integrated media house, marketing hub, management, and digital
              solutions company based in Sikkim. Our approach goes beyond traditional marketing:
              we focus on understanding each client&apos;s business, identifying challenges,
              developing customized strategies, and managing projects from concept to execution.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/10">
              <div>
                <h3 className="font-display font-bold text-sm text-white mb-2">Our Vision</h3>
                <p className="text-sm leading-relaxed text-[#9a9a9a]">
                  To build a leading creative, marketing, management, and technology ecosystem
                  originating from Sikkim, connecting businesses, communities, talent, and
                  opportunities.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white mb-2">Our Mission</h3>
                <p className="text-sm leading-relaxed text-[#9a9a9a]">
                  To empower businesses through innovative ideas, strategic planning, professional
                  management, effective communication, and result-oriented digital solutions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Five-step Approach */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="py-12 sm:py-16 border-b border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#F9DC28] mb-2">Our Approach</p>
              <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white">
                Structured from concept to delivery
              </h3>
            </div>
            <p className="text-sm text-[#9a9a9a] max-w-[46ch]">
              Every business has a unique identity and growth objective. We customize strategy,
              execution, and review around your specific requirements.
            </p>
          </div>

          <div className="relative">
            {/* Animated connecting rail on desktop */}
            <div className="hidden lg:block absolute top-0 left-0 right-0 h-[1px] bg-white/15 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#F9DC28]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="pt-5 border-t border-white/15 lg:border-t-0 flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="font-mono text-xs text-[#F9DC28] tabular-nums">
                      {step.number}
                    </span>
                    <h4 className="font-display font-bold text-lg text-white mt-2 mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#9a9a9a]">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Leadership + Core Values */}
        <div className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 p-5 sm:p-6 md:p-8 rounded-xl bg-[#161616] border border-white/10 flex flex-col sm:flex-row gap-5 sm:gap-6 items-start sm:items-center"
          >
            {/* Editorial founder frame ready for approved portrait */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-[#0c0c0c] border border-white/15 shrink-0 flex flex-col items-center justify-center text-center">
              <span className="font-display font-extrabold text-3xl text-[#F9DC28] leading-none">
                R
              </span>
              <span className="text-[10px] font-mono text-[#9a9a9a] mt-1">Portrait slot</span>
            </div>
            <div>
              <p className="text-xs text-[#9a9a9a] mb-1">Leadership · Founder</p>
              <h3 className="font-display font-bold text-xl text-white mb-2">Reyazul</h3>
              <p className="text-sm leading-relaxed text-[#b8b8b8]">
                Leading SIKKIM FLUX&apos;s creative, strategic, and ecosystem vision from Sikkim.
                Full approved founder biography and team profiles are queued for final publication.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium text-[#F9DC28] mb-3">Core Values</p>
            <h3 className="font-display font-bold text-xl text-white mb-4">
              Creativity with purpose. Partnerships built on trust.
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-[#b8b8b8]">
              {CORE_VALUES.map((val, index) => (
                <React.Fragment key={val}>
                  <span className="text-white/90">{val}</span>
                  {index < CORE_VALUES.length - 1 && (
                    <span className="mx-2 text-[#F9DC28]/70" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
            <p className="text-xs text-[#9a9a9a] mt-5 pt-4 border-t border-white/10">
              Long-term goal: Establish SIKKIM FLUX as a leading integrated media, marketing,
              management, and technology company expanding beyond regional boundaries.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
