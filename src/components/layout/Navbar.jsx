import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { LuMenu, LuX } from 'react-icons/lu';
import { navLinks, profile } from '../../data/site';
import useActiveSection from '../../hooks/useActiveSection';
import useScrollLock from '../../hooks/useScrollLock';
import { EASE } from '../../lib/motion';
import cn from '../../lib/cn';
import ThemeToggle from '../ui/ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => ['home', ...navLinks.map((link) => link.id)], []);
  const activeSection = useActiveSection(sectionIds);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 12;
    setScrolled((current) => (current === next ? current : next));
  });

  useScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const onChange = (event) => event.matches && setMenuOpen(false);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const handleNavClick = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-nav w-full transition-colors duration-200',
          scrolled
            ? 'border-b border-line bg-canvas/90 backdrop-blur-md'
            : 'border-b border-transparent bg-canvas/80 backdrop-blur-sm'
        )}
      >
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <a
            href="#home"
            onClick={handleNavClick}
            className="font-display text-base font-bold tracking-tight text-content-strong transition-opacity hover:opacity-75"
          >
            {profile.name}
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            <ul className="hidden items-center gap-6 md:flex">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'text-sm font-medium transition-colors duration-200',
                        isActive ? 'text-content-strong' : 'text-content-muted hover:text-content-strong'
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <ThemeToggle size="sm" />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="icon-btn h-9 w-9 md:hidden"
            >
              {menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-overlay cursor-default bg-black/40 backdrop-blur-sm md:hidden"
            />

            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.28, ease: EASE }}
              className="fixed inset-y-0 right-0 z-overlay flex w-72 max-w-[85%] flex-col border-l border-line bg-canvas md:hidden"
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-6">
                <a
                  href="#home"
                  onClick={handleNavClick}
                  className="font-display text-base font-bold tracking-tight text-content-strong"
                >
                  {profile.name}
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="icon-btn h-9 w-9"
                >
                  <LuX aria-hidden="true" />
                </button>
              </div>

              <ul className="flex flex-1 flex-col gap-1 px-4 py-6">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={handleNavClick}
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'block rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200',
                          isActive
                            ? 'bg-card text-content-strong'
                            : 'text-content-muted hover:bg-card hover:text-content-strong'
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
