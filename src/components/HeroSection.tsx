import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { HeroFlux3D } from './HeroFlux3D';

interface HeroSectionProps {
  onStartProject: () => void;
}

const REEL_FRAMES = [
  {
    id: 'brand',
    label: 'Brand Core',
    caption: 'Integrated media house, marketing hub & digital partner based in Sikkim.',
    meta: '360° Capabilities',
  },
  {
    id: 'media',
    label: 'Media & Reels',
    caption: 'Commercial ads, Reels, photography, documentaries & storytelling under one roof.',
    meta: 'Production Studio',
  },
  {
    id: 'growth',
    label: 'Ads & Web',
    caption: 'Targeted Meta & Google campaigns paired with responsive, high-speed web platforms.',
    meta: 'Digital Growth',
  },
  {
    id: 'sikkimova',
    label: 'SIKKIMOVA',
    caption: 'Emerging all-in-one digital ecosystem connecting tourism and local entrepreneurs.',
    meta: 'Developing Initiative',
  },
];

const HERO_PILLARS = [
  { title: 'Content & Media', desc: 'Films, Reels, Photography, Design' },
  { title: 'Advertising & PR', desc: 'Meta, Google, Outdoor & Press' },
  { title: 'Management & Events', desc: 'Brands, Artists & Festivals' },
  { title: 'Web & Strategy', desc: 'Platforms, SEO & Growth Plans' },
];

const lineVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: 0.08 + i * 0.09,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject }) => {
  const [activeFrame, setActiveFrame] = useState(0);
  const current = REEL_FRAMES[activeFrame];
  const sectionRef = useRef<HTMLElement | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setEnableParallax(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative pt-24 sm:pt-28 md:pt-36 pb-12 sm:pb-16 md:pb-24 px-4 sm:px-5 md:px-8 overflow-x-clip border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition with masked line choreography */}
          <motion.div
            style={enableParallax ? { y: copyY } : undefined}
            className="lg:col-span-6 flex flex-col justify-between py-1 sm:py-2"
          >
            <div>
              <motion.p
                custom={0}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
                className="text-xs md:text-sm font-medium text-[#b8b8b8] tracking-wide mb-4 sm:mb-5"
              >
                Sikkim&apos;s integrated media, marketing &amp; digital hub
              </motion.p>

              <h1 className="font-display font-extrabold text-[clamp(2rem,1.2rem+3.8vw,4rem)] leading-[1.04] tracking-[-0.03em] text-white mb-5 sm:mb-6">
                <span className="block overflow-hidden">
                  <motion.span
                    custom={1}
                    initial="hidden"
                    animate="visible"
                    variants={lineVariants}
                    className="block"
                  >
                    Built in Sikkim.
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    custom={2}
                    initial="hidden"
                    animate="visible"
                    variants={lineVariants}
                    className="block text-[#F9DC28]"
                  >
                    Created for impact.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                custom={3}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
                className="text-[15px] sm:text-base md:text-lg leading-relaxed text-[#b8b8b8] max-w-[54ch] mb-7 sm:mb-9"
              >
                We bring creativity, strategy, technology, and management together to help
                businesses, brands, institutions, and entrepreneurs build lasting presence and
                sustainable growth.
              </motion.p>

              <motion.div
                custom={4}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
                className="flex flex-wrap items-center gap-3.5 sm:gap-5"
              >
                <motion.button
                  type="button"
                  onClick={onStartProject}
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 min-h-[46px] text-sm font-bold text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Start a project</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </motion.button>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-white hover:text-[#F9DC28] transition-colors py-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore highlights</span>
                  <ArrowDownRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </div>

            <motion.div
              custom={5}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9a9a9a]"
            >
              <span>One Partner. Multiple Solutions.</span>
              <span aria-hidden="true">·</span>
              <span>Let&apos;s Grow Together.</span>
            </motion.div>
          </motion.div>

          {/* Right column: Interactive 3D Kinetic Flux Emblem Stage */}
          <motion.div
            style={enableParallax ? { y: stageY } : undefined}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] md:min-h-[450px] rounded-xl bg-[#070707] border border-white/10 overflow-hidden flex flex-col justify-between">
              {/* Isolated empty WebGL mount with unobstructed center */}
              <div className="absolute inset-0 z-0">
                <HeroFlux3D activeMode={activeFrame} />
              </div>

              {/* Subtle top metadata bar (solid translucent, zero backdrop-blur over WebGL) */}
              <div className="relative z-10 pointer-events-none flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 sm:px-5 pt-4 sm:pt-5 text-[10px] sm:text-[11px] font-mono text-[#a3a3a3]">
                <span>{current.meta}</span>
                <span>Drag to rotate · 0{activeFrame + 1}/04</span>
              </div>

              {/* Bottom caption + mode switcher (compact, zero center occlusion) */}
              <div className="relative z-10 px-3.5 sm:px-5 pb-4 sm:pb-5 pt-3 bg-gradient-to-t from-[#070707] via-[#070707]/85 to-transparent">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center text-xs md:text-sm text-[#c4c4c4] max-w-[44ch] mx-auto mb-3 sm:mb-3.5"
                  >
                    {current.caption}
                  </motion.p>
                </AnimatePresence>

                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-3 border-t border-white/10"
                  role="tablist"
                  aria-label="Agency focus areas"
                >
                  {REEL_FRAMES.map((frame, idx) => {
                    const isActive = idx === activeFrame;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFrame(idx)}
                        className={`relative px-2 sm:px-2.5 py-2.5 sm:py-2 min-h-[40px] sm:min-h-[36px] text-[11px] sm:text-xs font-semibold rounded transition-colors whitespace-nowrap truncate cursor-pointer ${
                          isActive
                            ? 'text-[#101010]'
                            : 'text-[#b8b8b8] hover:text-white bg-white/[0.04]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroModeActiveBg"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#F9DC28] rounded"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{frame.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column capability summary row */}
        <div className="mt-10 sm:mt-14 pt-7 sm:pt-8 border-t border-white/10 grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
          {HERO_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1"
            >
              <h2 className="font-display text-sm md:text-base font-bold text-white">
                {pillar.title}
              </h2>
              <p className="text-xs md:text-sm text-[#9a9a9a]">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
