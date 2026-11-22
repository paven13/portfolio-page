import React from "react";
import { CONTENT } from "../data/content";
import type { ServiceRow } from "../data/content";

export const Services: React.FC = () => {
  return (
    <section id="services" className="bg-[#05070A] text-[#F2F6FA] py-20 sm:py-28 border-b border-[#F2F6FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 pb-6 border-b-2 border-[#F2F6FA]/20">
          <span className="font-mono text-xs tracking-widest uppercase block text-[#9AA7B4] mb-2">
            OFFERINGS / CAPABILITIES
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            SERVICES &{" "}
            <span className="bg-[#B6FF00] text-[#05070A] px-2 py-0.5 inline-block">
              DELIVERY
            </span>
          </h2>
        </div>

        {/* Numbered Rows List Separated by Hairlines */}
        <div className="border-t border-[#F2F6FA]/15">
          {CONTENT.services.rows.map((service: ServiceRow) => (
            <div
              key={service.index}
              className="py-8 sm:py-10 border-b border-[#F2F6FA]/15 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline group hover:bg-[#F2F6FA]/5 transition-colors px-2 sm:px-4"
            >
              {/* Index Number */}
              <div className="lg:col-span-1 font-mono text-sm font-bold text-[#B6FF00]">
                {service.index}
              </div>

              {/* Service Name */}
              <div className="lg:col-span-4 font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F2F6FA]">
                {service.name}
              </div>

              {/* Scope Tag */}
              <div className="lg:col-span-2 font-mono text-xs uppercase tracking-wider text-[#9AA7B4]">
                [{service.scope}]
              </div>

              {/* Concrete Sentence Description */}
              <div className="lg:col-span-5 text-sm sm:text-base font-sans text-[#F2F6FA]/90 leading-relaxed">
                {service.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Concrete Invoicing Note */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-[#9AA7B4]">
          <p>
            Fixed-scope projects. Clear timeline and written deliverables agreed upon before kickoff.
          </p>
          <a
            href="#contact"
            className="text-[#F2F6FA] underline hover:text-[#B6FF00] uppercase tracking-wider transition-colors shrink-0"
          >
            Inquire about availability →
          </a>
        </div>
      </div>
    </section>
  );
};
