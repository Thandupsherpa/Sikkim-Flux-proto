import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  onStartProject: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Blueprint', href: '#blueprint' },
];

export const Navbar: React.FC<NavbarProps> = ({ onStartProject }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const mq = window.matchMedia('(min-width: 768px)');
    const onResize = () => {
      if (mq.matches) setMobileOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    mq.addEventListener('change', onResize);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      mq.removeEventListener('change', onResize);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 pt-[env(safe-area-inset-top,0px)] ${
          scrolled || mobileOpen
            ? 'bg-[#101010]/95 backdrop-blur-md border-b border-white/10'
            : 'bg-[#101010]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto pl-[max(1rem,env(safe-area-inset-left,0px))] pr-[max(1rem,env(safe-area-inset-right,0px))] sm:px-5 md:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6 md:gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <a
            href="#top"
            onClick={handleNavClick}
            className="font-display font-extrabold text-base sm:text-[17px] tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-1 py-2"
            aria-label="SIKKIM FLUX Home"
          >
            <span>SIKKIM</span>
            <span className="text-[#F9DC28]">FLUX</span>
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#b8b8b8]"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#F9DC28] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartProject}
              className="hidden sm:inline-flex items-center justify-center px-4 md:px-5 py-2.5 text-xs font-bold tracking-wide text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start a project
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-1.5 rounded-md text-white hover:text-[#F9DC28] hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-30 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top,0px))] max-h-[calc(100dvh-4rem-env(safe-area-inset-top,0px))] overflow-y-auto bg-[#101010] border-b border-white/15 pl-[max(1.25rem,env(safe-area-inset-left,0px))] pr-[max(1.25rem,env(safe-area-inset-right,0px))] pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]"
            >
              <nav className="flex flex-col divide-y divide-white/10" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex items-center min-h-[48px] text-base font-medium text-white/90 hover:text-[#F9DC28] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartProject();
                }}
                className="mt-5 w-full min-h-[48px] py-3 px-5 text-sm font-bold text-[#101010] bg-[#F9DC28] hover:bg-[#f2d10e] rounded-md transition-colors cursor-pointer"
              >
                Start a project
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
