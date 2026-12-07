import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type AreaOfInterest } from '../data/elcivisData';

interface ServicesSectionProps {
  onSelectService: (area: AreaOfInterest, serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 bg-[#F5F0E6]/65 border-t border-[#183F43]/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#9E4F39] tracking-[0.02em]">
              Services &amp; Areas of Support
            </p>
            <h2 className="mt-2.5 font-serif font-semibold text-3xl sm:text-[38px] leading-[1.15] tracking-[-0.015em] text-[#183F43]">
              Structured Programs Tailored to Every Learner
            </h2>
          </div>
          <p className="text-[15px] leading-[1.68] text-[#3A5E62] max-w-md">
            Each program starts with an individualized baseline evaluation and evolves alongside your child’s goals at home and in school.
          </p>
        </div>

        {/* Clean 2x2 grid of service cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SERVICES.map((service) => {
            const isSage = service.accent === 'sage';
            return (
              <article
                key={service.number}
                className="group rounded-[22px] bg-[#FBF8F3] border border-[#183F43]/12 p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#183F43]/25"
              >
                <div>
                  {/* Editorial number + subtle accent line */}
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#183F43]/8">
                    <span
                      className={`font-serif text-2xl font-semibold tabular-nums ${
                        isSage ? 'text-[#3B7360]' : 'text-[#9E4F39]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[3px] w-12 rounded-full ${
                        isSage ? 'bg-[#6FA995]' : 'bg-[#CF816A]'
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 font-serif font-semibold text-2xl leading-snug text-[#183F43]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.68] text-[#3A5E62]">
                    {service.description}
                  </p>

                  {/* Practical inclusions */}
                  <ul className="mt-6 space-y-2.5 text-sm text-[#183F43]/90">
                    {service.focusPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isSage ? 'bg-[#6FA995]' : 'bg-[#CF816A]'
                          }`}
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#183F43]/8">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectService(service.areaOfInterest, service.title)
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183F43] hover:text-[#9E4F39] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183F43] rounded-sm"
                  >
                    <span>Discuss this program</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
