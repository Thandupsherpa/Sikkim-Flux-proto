import React, { useState, useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { INSTAGRAM_URL } from '../data/sikkimFluxData';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    if (legalModal) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [legalModal]);

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-12 sm:pt-14 pb-[max(3rem,env(safe-area-inset-bottom,0px))] px-4 sm:px-5 md:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
          <div className="sm:col-span-2 md:col-span-5 space-y-3">
            <a
              href="#top"
              className="font-display font-extrabold text-xl tracking-tight text-white inline-flex items-center gap-1"
            >
              <span>SIKKIM</span>
              <span className="text-[#F9DC28]">FLUX</span>
            </a>
            <p className="text-sm text-[#9a9a9a] max-w-[38ch] leading-relaxed">
              360° Media, Marketing, Management &amp; Digital Solutions. Built in Sikkim. Created
              for impact.
            </p>
            <p className="text-xs text-[#F9DC28] font-medium">Let&apos;s Grow Together.</p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-xs text-white">Navigation</h3>
            <ul className="space-y-2 text-sm text-[#9a9a9a]">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#work" className="hover:text-white transition-colors">Work &amp; Highlights</a></li>
              <li><a href="#initiatives" className="hover:text-white transition-colors">SIKKIMOVA</a></li>
              <li><a href="#blueprint" className="hover:text-white transition-colors">Website Blueprint</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-xs text-white">Connect &amp; Legal</h3>
            <ul className="space-y-2 text-sm text-[#9a9a9a]">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F9DC28] transition-colors"
                >
                  <span>Instagram · @sikkimflux</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Website terms
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8a8a8a]">
          <p>© 2026 SIKKIM FLUX. Proposed website design concept.</p>
          <p>Creativity · Strategy · Management · Innovation · Growth</p>
        </div>
      </div>

      <AnimatePresence>
        {legalModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setLegalModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-xl bg-[#161616] border border-white/15 p-5 sm:p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                <h3 id="legal-modal-title" className="font-display font-bold text-lg text-white">
                  {legalModal === 'privacy' ? 'Privacy notice (Draft)' : 'Website terms (Draft)'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="w-10 h-10 shrink-0 rounded border border-white/15 flex items-center justify-center text-white hover:border-[#F9DC28] cursor-pointer"
                  aria-label="Close legal notice"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="pt-5 space-y-3 text-sm leading-relaxed text-[#b8b8b8]">
                {legalModal === 'privacy' ? (
                  <>
                    <p>
                      This website concept collects enquiry form details locally in your browser
                      only so you can preview the confirmation workflow and copy your project brief.
                    </p>
                    <p>
                      Prior to live publication, SIKKIM FLUX will confirm final data retention
                      policies, official contact inbox details, and applicable privacy notices.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      All proposed service scopes, visual concepts, and SIKKIMOVA descriptions are
                      presented as draft website content pending final confirmation by SIKKIM FLUX
                      leadership.
                    </p>
                    <p>
                      Additional service offerings, official contact numbers, client logos, and
                      verified metrics require written approval prior to public release.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
};
