import React from 'react';
import { NAV_LINKS, PRACTICE_INFO } from '../data/elcivisData';
import { ElcivisLogo } from './ElcivisLogo';

interface FooterProps {
  onOpenSpecialistPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSpecialistPortal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#183F43] text-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#FBF8F3]/14">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBF8F3] rounded-lg"
            >
              <ElcivisLogo inverted className="w-11 h-11 shrink-0" />
              <div>
                <span className="block font-serif font-semibold text-xl tracking-[0.04em] text-[#FBF8F3] leading-none">
                  {PRACTICE_INFO.brandName}
                </span>
                <span className="block text-xs text-[#FBF8F3]/80 tracking-[0.01em] mt-1">
                  Child Development &amp; Learning Support
                </span>
              </div>
            </a>

            <p className="mt-5 font-serif text-lg text-[#FBF8F3] tracking-[0.01em]">
              {PRACTICE_INFO.tagline}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#FBF8F3]/75 max-w-sm">
              Individualized special education, Autism, ADHD, and intellectual disability learning support grounded in empathy and structure.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#FBF8F3] tracking-[0.01em]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FBF8F3]/80 hover:text-[#FBF8F3] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-[#FBF8F3] tracking-[0.01em]">
              Contact &amp; Practice Location
            </h3>
            <address className="not-italic mt-4 space-y-2.5 text-sm text-[#FBF8F3]/80 leading-relaxed">
              <p>{PRACTICE_INFO.address}</p>
              <p className="tabular-nums">
                Phone / WhatsApp:{' '}
                <a
                  href={`tel:${PRACTICE_INFO.phoneTel}`}
                  className="text-[#FBF8F3] hover:text-[#E5B973] transition-colors font-medium"
                >
                  {PRACTICE_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${PRACTICE_INFO.email}`}
                  className="text-[#FBF8F3] hover:text-[#E5B973] transition-colors font-medium"
                >
                  {PRACTICE_INFO.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom legal & registration bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#FBF8F3]/75 tracking-[0.01em]">
          <p>
            © {currentYear} {PRACTICE_INFO.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="tabular-nums">
              Registered Business Name: {PRACTICE_INFO.registration} • Ibadan, Oyo State, Nigeria
            </p>
            <span aria-hidden="true" className="hidden sm:inline text-[#FBF8F3]/35">
              |
            </span>
            <button
              type="button"
              onClick={onOpenSpecialistPortal}
              className="text-[#FBF8F3]/80 hover:text-[#E5B973] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Specialist Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
