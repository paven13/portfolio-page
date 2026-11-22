import React from "react";
import { CONTENT } from "../data/content";
import type { SkillCategory } from "../data/content";
import { MapPin, GraduationCap, CheckCircle, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#B6FF00]" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#9AA7B4]">
              {CONTENT.about.sectionBadge}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2F6FA] tracking-tight mb-4">
            {CONTENT.about.sectionTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Monogram Avatar, Bio & Education */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            {/* Tasteful Initials Monogram Plate */}
            <div className="relative p-5 sm:p-8 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.12)] overflow-hidden">
              {/* Corner lime accents */}
              <div className="absolute top-0 left-0 w-12 h-1 bg-[#B6FF00]" />
              <div className="absolute top-0 left-0 w-1 h-12 bg-[#B6FF00]" />

              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#111821] border border-[rgba(242,246,250,0.12)] flex items-center justify-center shadow-[0_0_20px_rgba(182,255,0,0.15)] shrink-0">
                  <span className="font-heading font-bold text-2xl sm:text-3xl tracking-widest text-[#B6FF00]">
                    {CONTENT.personal.monogram}
                  </span>
                </div>

                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#111821] border border-[#B6FF00]/30 text-[10px] sm:text-[11px] font-mono text-[#B6FF00]">
                    Solo Freelancer
                  </span>
                  <p className="text-[10px] sm:text-[11px] font-mono text-[#9AA7B4] mt-1.5">
                    Est. 2026
                  </p>
                </div>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F2F6FA]">
                {CONTENT.personal.name}
              </h3>
              <p className="text-xs font-mono text-[#B6FF00] mb-5 sm:mb-6">
                {CONTENT.personal.role}
              </p>

              {/* Education & Location Verified Details */}
              <div className="space-y-3 pt-5 sm:pt-6 border-t border-[rgba(242,246,250,0.08)] text-xs font-mono text-[#9AA7B4]">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <GraduationCap className="w-4 h-4 text-[#B6FF00] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F2F6FA] font-medium">
                      {CONTENT.personal.educationDegree}
                    </p>
                    <p className="text-[11px] text-[#9AA7B4]">
                      {CONTENT.personal.college}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3">
                  <MapPin className="w-4 h-4 text-[#B6FF00] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F2F6FA] font-medium">
                      {CONTENT.personal.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social profile connections */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[rgba(242,246,250,0.08)] flex items-center gap-3">
                <a
                  href={CONTENT.personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#111821] hover:bg-[#17212D] text-[#F2F6FA] hover:text-[#B6FF00] rounded-xl border border-[rgba(242,246,250,0.08)] text-xs font-mono transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={CONTENT.personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#111821] hover:bg-[#17212D] text-[#F2F6FA] hover:text-[#B6FF00] rounded-xl border border-[rgba(242,246,250,0.08)] text-xs font-mono transition-colors"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Values / Why hire a hungry student developer */}
            <div className="space-y-3 sm:space-y-4">
              <h4 className="font-heading text-lg font-bold text-[#F2F6FA]">
                Why work with an ambitious student engineer?
              </h4>
              <div className="space-y-2.5 sm:space-y-3">
                {CONTENT.about.values.map((v, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-xl bg-[#0B0F14] border border-[rgba(242,246,250,0.06)]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-3.5 h-3.5 text-[#B6FF00] shrink-0" />
                      <span className="text-xs font-semibold text-[#F2F6FA]">
                        {v.title}
                      </span>
                    </div>
                    <p className="text-xs text-[#9AA7B4] leading-relaxed pl-5">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Bio Paragraphs & Technical Skills Matrix */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            {/* Honest Bio */}
            <div className="p-5 sm:p-8 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] space-y-4">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F2F6FA] mb-2">
                Honest craft, rigorous standards
              </h3>
              {CONTENT.about.bioParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-xs sm:text-sm md:text-base text-[#9AA7B4] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Technical Skills Grid */}
            <div className="space-y-5 sm:space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h4 className="font-heading text-lg sm:text-xl font-bold text-[#F2F6FA]">
                  Verified Skills & Tooling
                </h4>
                <span className="text-xs font-mono text-[#9AA7B4]">
                  Production & Hackathon Tested
                </span>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                {CONTENT.about.skillsGrid.map((cat: SkillCategory, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-6 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)]"
                  >
                    <h5 className="font-mono text-xs uppercase tracking-wider text-[#B6FF00] mb-3 sm:mb-4">
                      {cat.category}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-[#111821] border border-[rgba(242,246,250,0.08)] text-[11px] sm:text-xs font-mono text-[#F2F6FA] hover:border-[#B6FF00]/40 transition-colors"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications & Open Source Notice */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0F14]/70 border border-[rgba(242,246,250,0.08)] flex items-start gap-3 sm:gap-4">
              <div className="p-2 rounded-lg bg-[#111821] text-[#B6FF00] shrink-0 mt-0.5">
                <ExternalLink className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F2F6FA] mb-1">
                  Certifications & Track Record
                </p>
                <p className="text-xs text-[#9AA7B4] leading-relaxed">
                  {CONTENT.about.certificationsNotice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
