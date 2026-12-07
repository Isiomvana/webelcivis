import React, { useState } from 'react';
import { FOUNDER_PORTRAIT_URL, FOUNDER_PROFILE } from '../data/elcivisData';

export const FounderSection: React.FC = () => {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="founder"
      className="py-16 sm:py-20 lg:py-24 bg-[#F5F0E6]/65 border-t border-[#183F43]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column: Portrait frame with warm #6FA995 / #CF816A architectural border accents */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[400px]">
              {/* Subtle warm sage & terracotta offset framing */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] border border-[#6FA995]/55 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-28 h-28 rounded-br-[28px] border-r-2 border-b-2 border-[#CF816A]/70 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -top-3 -left-3 w-24 h-24 rounded-tl-[28px] border-l-2 border-t-2 border-[#6FA995] pointer-events-none"
              />

              {/* Portrait container — replace FOUNDER_PORTRAIT_URL in src/data/elcivisData.ts to update photo */}
              <div className="relative rounded-[22px] overflow-hidden bg-[#EAE2D3] aspect-[3/4] border border-[#183F43]/10">
                {!portraitError ? (
                  <img
                    src={FOUNDER_PORTRAIT_URL}
                    alt="Portrait of Mrs. Elizabeth Elumelu, Founder and Lead Special Education Specialist at ELCIVIS Child Development & Learning Support"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#FBF8F3] to-[#EAE2D3]">
                    <div className="w-24 h-24 rounded-full bg-[#183F43] text-[#FBF8F3] font-serif text-3xl font-semibold flex items-center justify-center mb-4">
                      EE
                    </div>
                    <p className="font-serif text-lg font-semibold text-[#183F43]">
                      {FOUNDER_PROFILE.name}
                    </p>
                    <p className="text-xs text-[#3A5E62] mt-1">
                      Special Education Specialist · Ibadan
                    </p>
                  </div>
                )}

                {/* Subtle bottom gradient caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#183F43]/85 via-[#183F43]/45 to-transparent px-5 pt-12 pb-4 text-[#FBF8F3]">
                  <p className="font-serif font-medium text-base tracking-[0.01em]">
                    {FOUNDER_PROFILE.name}
                  </p>
                  <p className="text-xs text-[#FBF8F3]/85 mt-0.5">
                    Founder &amp; Lead Special Education Specialist
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Bio & credentials */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#3B7360] tracking-[0.02em]">
              About the Founder
            </p>
            <h2 className="mt-2.5 font-serif font-semibold text-3xl sm:text-[40px] leading-[1.14] tracking-[-0.015em] text-[#183F43]">
              {FOUNDER_PROFILE.heading}
            </h2>

            <p className="mt-5 font-serif text-lg sm:text-[19px] font-medium leading-snug text-[#183F43]">
              {FOUNDER_PROFILE.name} —{' '}
              <span className="text-[#3A5E62] font-normal">
                {FOUNDER_PROFILE.credentialsTitle}
              </span>
            </p>

            <p className="mt-6 text-base leading-[1.75] text-[#3A5E62]">
              {FOUNDER_PROFILE.bio}
            </p>

            {/* Highlight credentials */}
            <div className="mt-8 pt-7 border-t border-[#183F43]/12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {FOUNDER_PROFILE.highlights.map((highlight, idx) => (
                  <div
                    key={highlight}
                    className="rounded-2xl bg-[#FBF8F3] border border-[#183F43]/10 px-4 py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-[2.5px] w-7 rounded-full mb-2.5 ${
                        idx === 1 ? 'bg-[#CF816A]' : 'bg-[#6FA995]'
                      }`}
                    />
                    <p className="text-[13.5px] font-semibold text-[#183F43] leading-snug">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
