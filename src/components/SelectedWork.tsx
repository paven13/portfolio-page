import React, { useState } from "react";
import { CONTENT } from "../data/content";
import type { ProjectEntry } from "../data/content";

export const SelectedWork: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<string | null>("01");

  const toggleRow = (index: string) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getCodeSnippet = (index: string) => {
    switch (index) {
      case "01":
        return `// MedBox RBAC: Caregiver Mutation Blocker
if (session.user.role === 'CAREGIVER') {
  return Response.json(
    { error: 'Caregiver mode is strictly read-only' },
    { status: 403 }
  );
}`;
      case "02":
        return `// WeatherGPT: Grounded Forecast Fetch
const coords = truncateToFourDecimals(lat, lon);
const forecast = await fetchMetNorway(coords, {
  cacheHours: 3,
  userAgent: 'WeatherGPT/1.0 (github.com/keshikaks)'
});`;
      case "03":
        return `# JOCKY DSL: Digital Forensics Script
the evidence = "syslog.bin"
system.info()
process.list()
file.hash(evidence)`;
      case "04":
        return `# MP3 Compressor: Verified Bitrate Benchmarks
bitrates = [96, 128, 192, 256, 320] # kbps
# Measured space savings: 128kbps -> ~58.4% saved
# ffmpeg -i input.mp3 -codec:a libmp3lame -b:a 128k`;
      case "05":
        return `// Concept Work: Spec Client Prototypes
// Labeled honestly: spec exploratory builds
// Target: Small businesses & independent agencies
// [TODO: Link live spec deployments when ready]`;
      default:
        return null;
    }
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
            const snippet = getCodeSnippet(project.index);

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
                  <div className="px-4 sm:px-12 pb-10 pt-4 bg-[#F2F6FA] border-t border-[#05070A]/10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                      {/* Left: Summary & Engineering Hardship */}
                      <div className="lg:col-span-7 space-y-6">
                        <div>
                          <span className="font-mono text-xs uppercase tracking-widest text-[#05070A]/50 block mb-1">
                            System Purpose
                          </span>
                          <p className="text-sm sm:text-base font-sans text-[#05070A] leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs uppercase tracking-widest text-[#05070A]/50 block mb-1">
                            Engineering Hardship
                          </span>
                          <p className="text-xs sm:text-sm font-sans text-[#05070A] leading-relaxed bg-[#05070A]/5 p-4 border-l-2 border-[#05070A]">
                            {project.challenge}
                          </p>
                        </div>

                        {/* Stack tags */}
                        <div>
                          <span className="font-mono text-xs uppercase tracking-widest text-[#05070A]/50 block mb-2">
                            Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech, idx) => (
                              <span
                                key={idx}
                                className="font-mono text-[11px] px-2.5 py-1 border border-[#05070A]/20 bg-white"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right: Actual Code / Logic Proof Block */}
                      <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                        {snippet && (
                          <div className="bg-[#05070A] text-[#F2F6FA] p-4 font-mono text-[11px] leading-relaxed overflow-x-auto border border-[#05070A]">
                            <div className="text-[#9AA7B4] text-[10px] pb-2 border-b border-[#F2F6FA]/15 uppercase tracking-widest flex justify-between">
                              <span>Source Snippet</span>
                              <span>{project.stack[0]}</span>
                            </div>
                            <pre className="pt-3 text-[#B6FF00]">
                              <code>{snippet}</code>
                            </pre>
                          </div>
                        )}

                        <div className="pt-2">
                          {project.isConcept ? (
                            <div className="p-3 bg-white border border-[#05070A]/20 font-mono text-xs text-[#05070A]">
                              <strong>Concept Project Notice:</strong> Exploratory spec design for upcoming client practices. Labeled transparently as concept work.
                            </div>
                          ) : (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#05070A] underline hover:bg-[#B6FF00] hover:no-underline p-1.5 transition-colors"
                            >
                              <span>Inspect Repository on GitHub</span>
                              <span>→</span>
                            </a>
                          )}
                        </div>
                      </div>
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
