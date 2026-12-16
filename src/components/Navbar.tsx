import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CLUB_INFO} from '../data/bodyvilla';

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Facilities', href: '#facilities'},
  {label: 'Fitness Programs', href: '#programs'},
  {label: 'Trainers', href: '#trainers'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Membership', href: '#membership'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          mobileOpen
            ? 'bg-[#0A0B0F] border-b border-[#D48C46]/25'
            : scrolled
              ? 'bg-[#0A0B0F]/92 backdrop-blur-md border-b border-[#D48C46]/20 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
              : 'bg-gradient-to-b from-[#0A0B0F]/88 via-[#0A0B0F]/55 to-transparent border-b border-white/5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark + Original BV Emblem */}
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-[#D48C46] focus-visible:outline-offset-4 rounded-sm"
            aria-label="BODYVILLA GYM & SPA Home"
          >
            <img
              src={CLUB_INFO.logoPath}
              alt="BODYVILLA BV original emblem"
              className="w-11 h-11 rounded-full object-cover ring-1 ring-[#D48C46]/45 transition-transform duration-300 group-hover:scale-105 shrink-0"
            />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#F5F2EC] whitespace-nowrap">
              BODYVILLA
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 2xl:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-display text-[15px] font-medium tracking-[0.12em] uppercase text-[#E5DFD5] hover:text-[#E7B980] transition-colors duration-200 whitespace-nowrap shrink-0 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#D48C46] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#D48C46] focus-visible:outline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#membership"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#D48C46] hover:bg-[#E7B980] text-[#0A0B0F] font-display text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F5F2EC] focus-visible:outline-offset-2"
            >
              JOIN NOW
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-[#D48C46]/35 text-[#F5F2EC] hover:border-[#D48C46] hover:text-[#E7B980] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Drawer rendered outside header backdrop-filter */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-20 bottom-0 bg-[#0A0B0F] border-t border-[#D48C46]/20 z-50 overflow-y-auto px-6 py-8 flex flex-col justify-between">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 font-display text-xl tracking-[0.16em] uppercase text-[#F5F2EC] hover:text-[#E7B980] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 border-t border-[#D48C46]/25 space-y-4">
            <a
              href="#membership"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#D48C46] text-[#0A0B0F] font-display text-sm font-semibold tracking-[0.2em] uppercase"
            >
              JOIN NOW
            </a>
            <p className="font-body text-sm text-[#A8A298] text-center">
              {CLUB_INFO.hours} · {CLUB_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
