import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SUPPORT_GUIDE_TRACKS,
  type AreaOfInterest,
  type SupportGuideTabId,
} from '../data/elcivisData';

interface SupportGuideSectionProps {
  onDiscussWithSpecialist: (topic: AreaOfInterest, prefillMessage: string) => void;
}

const TAB_ORDER: SupportGuideTabId[] = ['autism', 'adhd', 'intellectual'];

export const SupportGuideSection: React.FC<SupportGuideSectionProps> = ({
  onDiscussWithSpecialist,
}) => {
  const [activeTab, setActiveTab] = useState<SupportGuideTabId>('autism');
  const currentTrack = SUPPORT_GUIDE_TRACKS[activeTab];

  return (
    <section
      id="support-guide"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#183F43]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#3B7360] tracking-[0.02em]">
            Interactive Parent Resource
          </p>
          <h2 className="mt-2.5 font-serif font-semibold text-3xl sm:text-[38px] leading-[1.15] tracking-[-0.015em] text-[#183F43]">
            First-Step Support Guide
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#3A5E62]">
            Select the area that best reflects your child’s current needs for three practical, evidence-informed strategies you can try at home today—plus a clear starting pathway with our specialist.
          </p>
        </div>

        {/* Interactive segmented tab selector */}
        <div
          role="tablist"
          aria-label="Choose a child development focus area"
          className="mt-10 inline-flex flex-wrap sm:flex-nowrap items-center gap-2 p-1.5 rounded-[18px] bg-[#F3EDE2] border border-[#183F43]/10 w-full sm:w-auto"
        >
          {TAB_ORDER.map((tabId) => {
            const track = SUPPORT_GUIDE_TRACKS[tabId];
            const isActive = activeTab === tabId;

            return (
              <button
                key={tabId}
                id={`tab-${tabId}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${tabId}`}
                onClick={() => setActiveTab(tabId)}
                className={`flex-1 sm:flex-initial px-4 sm:px-5 py-3 rounded-[13px] text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43] ${
                  isActive
                    ? 'bg-[#183F43] text-[#FBF8F3]'
                    : 'text-[#183F43]/80 hover:text-[#183F43] hover:bg-[#FBF8F3]/70'
                }`}
              >
                {track.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic display card */}
        <div
          id={`panel-${currentTrack.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentTrack.id}`}
          className="mt-7 rounded-[24px] bg-[#FBF8F3] border border-[#183F43]/12 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 7 columns: 3 Practical Home Tips */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
              <div className="pb-6 border-b border-[#183F43]/10">
                <p className="text-xs font-semibold text-[#3B7360] tracking-[0.02em]">
                  Practical Home Strategies · {currentTrack.tabLabel}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#3A5E62]">
                  {currentTrack.summary}
                </p>
              </div>

              <ol className="mt-6 divide-y divide-[#183F43]/8">
                {currentTrack.tips.map((tip) => (
                  <li
                    key={tip.number}
                    className="py-5 first:pt-2 last:pb-0 flex items-start gap-4 sm:gap-5"
                  >
                    <span className="font-serif text-xl font-semibold text-[#9E4F39] tabular-nums shrink-0 leading-snug pt-0.5">
                      {tip.number}
                    </span>
                    <div>
                      <h3 className="font-serif font-semibold text-lg sm:text-[19px] text-[#183F43] leading-snug">
                        {tip.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-[1.65] text-[#3A5E62]">
                        {tip.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right 5 columns: Recommended ELCIVIS Starting Pathway */}
            <div className="lg:col-span-5 bg-[#F3EDE2]/75 border-t lg:border-t-0 lg:border-l border-[#183F43]/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#9E4F39] tracking-[0.02em]">
                  Recommended ELCIVIS Starting Pathway
                </p>
                <h3 className="mt-2.5 font-serif font-semibold text-2xl leading-snug text-[#183F43]">
                  {currentTrack.recommendedPathwayTitle}
                </h3>
                <p className="mt-3.5 text-[15px] leading-[1.68] text-[#3A5E62]">
                  {currentTrack.recommendedPathwaySummary}
                </p>

                <div className="mt-6 pt-6 border-t border-[#183F43]/10">
                  <p className="text-xs font-semibold text-[#183F43]">
                    What the first stage includes
                  </p>
                  <ul className="mt-3.5 space-y-3">
                    {currentTrack.firstSteps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm text-[#183F43]/90 leading-relaxed"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#6FA995]/20 text-[#2E6351] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#183F43]/10">
                <button
                  type="button"
                  onClick={() =>
                    onDiscussWithSpecialist(
                      currentTrack.contactTopic,
                      currentTrack.prefillMessage
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#CF816A] hover:bg-[#BA6D56] active:scale-[0.99] text-white text-[15px] font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183F43]"
                >
                  <span>Discuss This With Our Specialist</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <p className="mt-2.5 text-center text-xs text-[#3A5E62]">
                  Pre-fills “{currentTrack.contactTopic}” in the inquiry form below
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
