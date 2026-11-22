import React from "react";
import { CONTENT } from "../data/content";
import type { ProcessRow } from "../data/content";

export const Process: React.FC = () => {
  return (
    <section id="process" className="bg-[#F2F6FA] text-[#05070A] py-20 sm:py-28 border-b border-[#05070A]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 pb-6 border-b-2 border-[#05070A]">
          <span className="font-mono text-xs tracking-widest uppercase block text-[#05070A]/60 mb-2">
            METHODOLOGY / SCHEDULE
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            BUILD{" "}
            <span className="bg-[#B6FF00] text-[#05070A] px-2 py-0.5 inline-block">
              TIMELINE
            </span>
          </h2>
        </div>

        {/* Plain Text Numbered Timeline Rows */}
        <div className="border-t border-[#05070A]/20">
          {CONTENT.process.rows.map((row: ProcessRow) => (
            <div
              key={row.number}
              className="py-8 sm:py-10 border-b border-[#05070A]/20 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline px-2 sm:px-4 hover:bg-[#05070A]/5 transition-colors"
            >
              {/* Large Numeral */}
              <div className="lg:col-span-2 font-display font-black text-4xl sm:text-5xl text-[#05070A]/40">
                {row.number}
              </div>

              {/* Phase Name */}
              <div className="lg:col-span-3 font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#05070A]">
                {row.phase}
              </div>

              {/* Timeline duration */}
              <div className="lg:col-span-2 font-mono text-xs uppercase tracking-wider text-[#05070A]/70">
                [{row.timeline}]
              </div>

              {/* Concrete Deliverable text */}
              <div className="lg:col-span-5 text-sm sm:text-base font-sans text-[#05070A] leading-relaxed">
                {row.deliverable}
              </div>
            </div>
          ))}
        </div>

        {/* Milestone Note */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-[#05070A]/70">
          <p>
            Staging preview deployed at every stage. Complete repository and asset handover upon launch.
          </p>
          <span className="font-bold text-[#05070A]">
            No surprise revisions · Direct developer updates
          </span>
        </div>
      </div>
    </section>
  );
};
