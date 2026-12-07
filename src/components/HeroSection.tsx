import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HERO_PRIMARY_IMAGE_URL,
  HERO_SECONDARY_IMAGE_URL,
  PRACTICE_INFO,
} from '../data/elcivisData';
import { ElcivisLogo } from './ElcivisLogo';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScheduleClick }) => {
  const [primaryImageError, setPrimaryImageError] = useState(false);
  const [secondaryImageError, setSecondaryImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Headline, subheadline, CTAs, trust line */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Trust marker */}
            <div className="mb-6">
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-4 py-1.5 rounded-full bg-[#F3EDE2] border border-[#183F43]/10 text-xs sm:text-[13px] font-medium text-[#183F43]">
                <span>Registered Practice</span>
                <span aria-hidden="true" className="text-[#6FA995]">•</span>
                <span className="tabular-nums">{PRACTICE_INFO.registration}</span>
                <span aria-hidden="true" className="text-[#6FA995]">•</span>
                <span>{PRACTICE_INFO.cityRegion}</span>
              </div>
            </div>

            <h1 className="font-serif font-semibold text-[#183F43] text-[clamp(2.35rem,4.3vw,3.75rem)] leading-[1.08] tracking-[-0.02em] max-w-xl">
              Every child. A pathway to progress.
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#3A5E62] max-w-xl">
              Individualized special education, developmental coaching, and learning support for children with Autism, ADHD, and intellectual disabilities—grounded in empathy, structure, and measurable growth.
            </p>

            {/* CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] active:scale-[0.99] text-white text-[15px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
              >
                <span>Schedule an Assessment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-2xl border-[1.5px] border-[#183F43] text-[#183F43] hover:bg-[#183F43] hover:text-[#FBF8F3] text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
              >
                Explore Our Services
              </a>
            </div>

            {/* Quiet clinical footing */}
            <div className="mt-10 pt-6 border-t border-[#183F43]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#3A5E62]">
              <span>1-on-1 Individualized Education Plans</span>
              <span aria-hidden="true" className="text-[#6FA995]">·</span>
              <span>Family &amp; School Partnerships</span>
              <span aria-hidden="true" className="text-[#6FA995]">·</span>
              <span>Led by a 15+ Year Specialist</span>
            </div>
          </div>

          {/* Right column: Warm Hero Card displaying both counseling & creative learning session photos */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-[24px] bg-[#F3EDE2] border border-[#183F43]/10 p-4 sm:p-5 flex flex-col justify-between">
              {/* Two-photo side-by-side editorial diptych */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 flex-1">
                {/* Primary photo: Family consultation & counseling room */}
                <figure className="relative rounded-[18px] overflow-hidden bg-[#EAE2D3] aspect-[3/4] flex flex-col">
                  {!primaryImageError ? (
                    <img
                      src={HERO_PRIMARY_IMAGE_URL}
                      alt="Special education specialist speaking warmly with a mother and her young son during a family consultation and developmental support session"
                      referrerPolicy="no-referrer"
                      onError={() => setPrimaryImageError(true)}
                      className="w-full h-full object-cover object-[50%_40%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 bg-gradient-to-br from-[#FBF8F3] via-[#F3EDE2] to-[#E6ECE8]">
                      <ElcivisLogo className="w-16 h-16 mb-3" />
                      <p className="font-serif text-sm text-[#183F43] text-center">
                        Family Counseling &amp; Assessment
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#183F43]/75 via-[#183F43]/30 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 text-[12px] sm:text-[13px] font-medium text-[#FBF8F3] tracking-[0.01em]">
                    Family Consultation
                  </figcaption>
                </figure>

                {/* Secondary photo: 1-on-1 creative & sensory learning session */}
                <figure className="relative rounded-[18px] overflow-hidden bg-[#EAE2D3] aspect-[3/4] flex flex-col">
                  {!secondaryImageError ? (
                    <img
                      src={HERO_SECONDARY_IMAGE_URL}
                      alt="Special education specialist guiding a smiling boy in a hands-on creative painting and inclusive learning activity"
                      referrerPolicy="no-referrer"
                      onError={() => setSecondaryImageError(true)}
                      className="w-full h-full object-cover object-[50%_42%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 bg-gradient-to-br from-[#FBF8F3] via-[#F3EDE2] to-[#E6ECE8]">
                      <ElcivisLogo className="w-16 h-16 mb-3" />
                      <p className="font-serif text-sm text-[#183F43] text-center">
                        Guided Learning &amp; Play
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#183F43]/75 via-[#183F43]/30 to-transparent"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 text-[12px] sm:text-[13px] font-medium text-[#FBF8F3] tracking-[0.01em]">
                    Guided Learning Support
                  </figcaption>
                </figure>
              </div>

              {/* Open-book & upward-pathway motif strip below image */}
              <div className="mt-4 pt-4 border-t border-[#183F43]/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#FBF8F3] border border-[#183F43]/8 flex items-center justify-center shrink-0">
                    <ElcivisLogo className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-serif text-[15px] font-medium text-[#183F43] leading-snug">
                      Empathy, structure, and measurable growth
                    </p>
                    <p className="text-xs text-[#3A5E62] mt-0.5">
                      Autism (ASD) · ADHD · Intellectual &amp; Learning Support
                    </p>
                  </div>
                </div>

                {/* Decorative upward-pathway arc SVG */}
                <svg
                  viewBox="0 0 72 36"
                  fill="none"
                  className="hidden sm:block w-16 h-8 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M6 30C18 28 24 20 36 16C48 12 56 10 66 5"
                    stroke="#6FA995"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 31C22 25 32 25 36 29C40 25 50 25 60 31"
                    stroke="#183F43"
                    strokeOpacity="0.35"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="36" cy="16" r="3.5" fill="#CF816A" />
                  <path
                    d="M31.5 10.2C33.8 8.2 38.2 8.2 40.5 10.2"
                    stroke="#E5B973"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
