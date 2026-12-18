import React from "react";
import { CONTENT } from "../data/content";
import type { ToolColumn } from "../data/content";

export const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#05070A] text-[#F2F6FA] py-20 sm:py-28 border-b border-[#F2F6FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 pb-6 border-b-2 border-[#F2F6FA]/20">
          <span className="font-mono text-xs tracking-widest uppercase block text-[#9AA7B4] mb-2">
            PROFILE / STANDARDS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            ABOUT THE{" "}
            <span className="bg-[#B6FF00] text-[#05070A] px-2 py-0.5 inline-block">
              MAKER
            </span>
          </h2>
        </div>

        {/* 12-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (Cols 1-4): Large Architectural Initials Plate & Academic Details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#F2F6FA]/20 p-8 sm:p-10 relative">
              <span className="font-display font-black text-7xl sm:text-8xl tracking-tighter text-[#F2F6FA] block leading-none">
                {CONTENT.personal.monogram}
              </span>
              <p className="font-mono text-xs uppercase tracking-widest text-[#B6FF00] mt-4">
                {CONTENT.personal.name}
              </p>
              <div className="mt-8 pt-6 border-t border-[#F2F6FA]/15 space-y-3 font-mono text-xs text-[#9AA7B4]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider block text-[#9AA7B4]/60">
                    Institution
                  </span>
                  <span className="text-[#F2F6FA] font-medium">
                    {CONTENT.personal.college}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider block text-[#9AA7B4]/60">
                    Status
                  </span>
                  <span className="text-[#F2F6FA] font-medium">
                    {CONTENT.personal.degree}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider block text-[#9AA7B4]/60">
                    Location
                  </span>
                  <span className="text-[#F2F6FA] font-medium">
                    {CONTENT.personal.location}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider block text-[#9AA7B4]/60">
                    Direct Contact
                  </span>
                  <a
                    href={`mailto:${CONTENT.personal.email}`}
                    className="text-[#F2F6FA] hover:text-[#B6FF00] underline block"
                  >
                    {CONTENT.personal.email}
                  </a>
                  <a
                    href={`tel:${CONTENT.personal.phoneRaw}`}
                    className="text-[#9AA7B4] hover:text-[#B6FF00] underline block mt-0.5"
                  >
                    {CONTENT.personal.phoneFormatted}
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Profiles Links */}
            <div className="flex gap-4 font-mono text-xs uppercase tracking-wider">
              <a
                href={CONTENT.personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#B6FF00] transition-colors"
              >
                GitHub →
              </a>
              <a
                href={CONTENT.personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#B6FF00] transition-colors"
              >
                LinkedIn →
              </a>
            </div>
          </div>

          {/* Right Column (Cols 5-12): Authentic Bio Paragraphs & Two-Column Tool List */}
          <div className="lg:col-span-8 space-y-12">
            {/* Bio Voice */}
            <div className="space-y-6 max-w-2xl">
              <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight text-[#F2F6FA]">
                {CONTENT.about.headline}
              </h3>
              {CONTENT.about.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="font-sans text-base sm:text-lg text-[#9AA7B4] leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Plain Two-Column List of Tools (No charts, no logo cloud) */}
            <div className="pt-8 border-t border-[#F2F6FA]/15">
              <span className="font-mono text-xs uppercase tracking-widest text-[#B6FF00] block mb-6">
                PRODUCTION TOOLING & TECHNOLOGIES
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {CONTENT.about.tools.map((col: ToolColumn, cIdx) => (
                  <div key={cIdx} className="space-y-3">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#F2F6FA] pb-2 border-b border-[#F2F6FA]/20">
                      {col.category}
                    </h4>
                    <ul className="space-y-1.5 font-mono text-xs text-[#9AA7B4]">
                      {col.items.map((item, iIdx) => (
                        <li key={iIdx} className="flex items-center gap-2">
                          <span className="text-[#B6FF00] font-bold">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
