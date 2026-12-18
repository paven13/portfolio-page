import React from "react";
import { CONTENT } from "../data/content";

export const Hero: React.FC = () => {
  return (
    <section className="bg-[#05070A] text-[#F2F6FA] pt-16 pb-20 sm:pt-24 sm:pb-32 border-b border-[#F2F6FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Massive Typographic Signature */}
        <div className="overflow-hidden pb-4 sm:pb-6">
          <div className="reveal-text">
            <span className="font-mono text-xs uppercase tracking-widest text-[#B6FF00] block mb-2">
              PORTFOLIO / 2026
            </span>
            <h1 className="font-display font-black text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[10vw] tracking-tighter leading-[0.88] uppercase text-[#F2F6FA]">
              KESHIKA <span className="text-[#9AA7B4]">K S</span>
            </h1>
          </div>
        </div>

        {/* 12-Column Asymmetric Layout for Positioning and CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 sm:pt-12 border-t border-[#F2F6FA]/15">
          {/* Main Statement (Columns 1-7) */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display font-black text-2xl sm:text-4xl md:text-5xl tracking-tight leading-[1.08] text-[#F2F6FA]">
              <span className="bg-[#B6FF00] text-[#05070A] px-2 py-0.5 inline-block mr-2">
                WEBSITES
              </span>
              that work as hard as you do.
            </h2>
            <p className="text-base sm:text-lg text-[#9AA7B4] leading-relaxed max-w-xl font-sans">
              {CONTENT.hero.subline}
            </p>
          </div>

          {/* Action CTAs (Columns 8-12, Left-Aligned on Grid) */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start justify-end gap-4 sm:gap-6 lg:pl-12">
            <a
              href={CONTENT.hero.ctaPrimary.href}
              className="inline-flex items-center justify-center px-8 py-4 bg-[#B6FF00] text-[#05070A] font-display font-black text-sm uppercase tracking-wider hover:bg-[#9de000] transition-colors"
            >
              {CONTENT.hero.ctaPrimary.label}
            </a>

            <a
              href={CONTENT.hero.ctaSecondary.href}
              className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-[#F2F6FA] hover:text-[#B6FF00] py-2 transition-colors underline underline-offset-4"
            >
              {CONTENT.hero.ctaSecondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
