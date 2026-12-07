import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ElcivisLogo } from './ElcivisLogo';
import { NAV_LINKS, PRACTICE_INFO } from '../data/elcivisData';

interface NavbarProps {
  onOpenBookingModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBookingModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#183F43]/10'
          : 'bg-[#FBF8F3]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand lockup */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183F43] rounded-lg"
          aria-label="ELCIVIS Child Development & Learning Support — Home"
        >
          <ElcivisLogo className="w-10 h-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="flex flex-col">
            <span className="font-serif font-semibold text-xl tracking-[0.04em] text-[#183F43] leading-none whitespace-nowrap">
              {PRACTICE_INFO.brandName}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-[#3A5E62] tracking-[0.01em] mt-1 whitespace-nowrap">
              Child Development &amp; Learning Support
            </span>
          </div>
        </a>

        {/* Zone 2: Center navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#183F43]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#183F43] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#6FA995] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183F43] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBookingModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] active:scale-[0.99] text-white text-sm font-semibold tracking-[0.01em] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#183F43]/15 text-[#183F43] hover:bg-[#F3EDE2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#FBF8F3] border-b border-[#183F43]/12 px-5 pt-3 pb-6"
        >
          <p className="text-xs font-medium text-[#3A5E62] pb-3 border-b border-[#183F43]/10">
            Child Development &amp; Learning Support
          </p>
          <nav aria-label="Mobile navigation" className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 text-base font-medium text-[#183F43] hover:text-[#9E4F39] transition-colors border-b border-[#183F43]/6 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingModal();
              }}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
