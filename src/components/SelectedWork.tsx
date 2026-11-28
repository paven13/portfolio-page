import React, { useState } from "react";
import { CONTENT } from "../data/content";
import type { ProjectEntry } from "../data/content";

export const SelectedWork: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<string | null>("01");

  const toggleRow = (index: string) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="work" className="bg-[#F2F6FA] text-[#05070A] py-20 sm:py-28 border-b border-[#05070A]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 pb-6 border-b-2 border-[#05070A] gap-4">
          <div>
            <span className="font-mono text-xs tracking-widest uppercase block text-[#05070A]/60 mb-2">
              CATALOG / 2026
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
              SELECTED WORK{" "}
              <span className="bg-[#B6FF00] text-[#05070A] px-2 py-0.5 inline-block">
                INDEX
              </span>
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#05070A]/70">
            [Click row to expand engineering notes & source code]
          </span>
        </div>

        {/* Typographic Ledger Index Rows */}
        <div className="border-t border-[#05070A]/20">
          {CONTENT.work.rows.map((project: ProjectEntry) => {
            const isExpanded = expandedIndex === project.index;

            return (
              <div
                key={project.index}
                className="border-b border-[#05070A]/20 transition-colors"
              >
                {/* Clickable Header Row: Fills Lime on Hover */}
                <button
                  type="button"
                  onClick={() => toggleRow(project.index)}
                  className={`w-full text-left py-6 sm:py-8 px-3 sm:px-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 group transition-colors cursor-pointer ${
                    isExpanded ? "bg-[#05070A]/5" : "hover:bg-[#B6FF00]"
                  }`}
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="font-mono text-sm sm:text-base font-bold text-[#05070A]/60 group-hover:text-[#05070A]">
                      {project.index}
                    </span>
                    <h3 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl tracking-tight uppercase group-hover:text-[#05070A]">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 font-mono text-xs uppercase tracking-wider text-[#05070A]/70 group-hover:text-[#05070A]">
                    <span className="font-semibold">{project.category}</span>
                    <span className="hidden sm:inline">[{project.year}]</span>
                    <span className="font-mono font-bold text-sm">
                      {isExpanded ? "[-]" : "[+]"}
                    </span>
                  </div>
                </button>

                {/* Expanded Case Details Drawer */}
                {isExpanded && (
                  <div className="px-4 sm:px-12 pb-8 pt-6 bg-[#F2F6FA] border-t border-[#05070A]/10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                      <p className="text-sm sm:text-base font-sans text-[#05070A] leading-relaxed max-w-2xl">
                        {project.summary}
                      </p>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#05070A] underline hover:bg-[#B6FF00] hover:no-underline p-1.5 transition-colors shrink-0"
                      >
                        <span>Inspect Repository on GitHub</span>
                        <span>→</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
