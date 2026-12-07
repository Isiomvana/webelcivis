import React from 'react';
import { PHILOSOPHY_COMMITMENTS } from '../data/elcivisData';
import { PhilosophyMotif } from './ElcivisLogo';

export const PhilosophySection: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#183F43]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#3B7360] tracking-[0.02em]">
            Our Philosophy
          </p>
          <h2 className="mt-2.5 font-serif font-semibold text-3xl sm:text-[38px] leading-[1.15] tracking-[-0.015em] text-[#183F43]">
            The Meaning Behind Our Care
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#3A5E62]">
            Every element of the ELCIVIS emblem reflects a promise we keep with families—meeting your child with patience, structured expertise, and steady encouragement.
          </p>
        </div>

        {/* 4-column responsive commitment grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHILOSOPHY_COMMITMENTS.map((item) => (
            <article
              key={item.id}
              className="group rounded-[20px] bg-[#FBF8F3] border border-[#183F43]/12 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:bg-[#F6F1E7] hover:border-[#6FA995]/55"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#F3EDE2] flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
                    <PhilosophyMotif id={item.id} className="w-10 h-10" />
                  </div>
                  <span className="text-xs font-medium text-[#3A5E62]">
                    {item.symbolLabel}
                  </span>
                </div>

                <h3 className="font-serif font-semibold text-xl leading-snug text-[#183F43]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] text-[#3A5E62]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
