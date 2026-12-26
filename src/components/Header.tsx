import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#board-section', label: 'Skill board' },
  { href: '#process', label: 'Process' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#credentials', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#cfc2b5] bg-[#f4efe6]/95 backdrop-blur-sm">
      <div className="editorial-wrap flex min-h-[72px] items-center justify-between gap-5">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-serif text-[1.42rem] font-semibold tracking-[-0.045em] text-[#251b1c] no-underline transition-colors hover:text-[#772d3e]"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#351d29] font-serif text-[1.28rem] leading-none text-[#fff2dd]"
          >
            ♞
          </span>
          <span>{PROFILE.name}</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 text-[0.9rem] md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#251b1c] no-underline transition-colors hover:text-[#772d3e] hover:underline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#resume"
            className="border border-[#772d3e] bg-transparent px-3.5 py-1.5 text-[0.84rem] font-semibold text-[#772d3e] no-underline transition-colors hover:bg-[#772d3e] hover:text-[#fff2dd]"
          >
            Résumé
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#cfc2b5] text-[#251b1c] transition-colors hover:border-[#772d3e] hover:text-[#772d3e] md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      {/* Accessible mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#cfc2b5] bg-[#f4efe6] md:hidden"
          >
            <div className="editorial-wrap flex flex-col py-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[#cfc2b5]/60 py-3 text-[0.95rem] font-medium text-[#251b1c] no-underline transition-colors hover:text-[#772d3e]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#resume"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center bg-[#772d3e] px-4 py-2.5 text-[0.9rem] font-semibold text-[#fff2dd] no-underline transition-colors hover:bg-[#5a2030]"
              >
                Résumé
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
