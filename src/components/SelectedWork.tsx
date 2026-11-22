import React from "react";
import { CONTENT } from "../data/content";
import type { ProjectItem } from "../data/content";
import { ExternalLink, Sparkles, Terminal, Activity, CloudSun, Stethoscope, Disc } from "lucide-react";
import { GithubIcon } from "./Icons";

export const SelectedWork: React.FC = () => {
  const getProjectIcon = (id: string) => {
    switch (id) {
      case "medbox":
        return <Stethoscope className="w-5 h-5 text-[#B6FF00]" />;
      case "weathergpt":
        return <CloudSun className="w-5 h-5 text-[#B6FF00]" />;
      case "jocky":
        return <Terminal className="w-5 h-5 text-[#B6FF00]" />;
      case "mp3-audio-compressor":
        return <Disc className="w-5 h-5 text-[#B6FF00]" />;
      default:
        return <Activity className="w-5 h-5 text-[#B6FF00]" />;
    }
  };

  return (
    <section id="work" className="py-20 sm:py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B6FF00]" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#9AA7B4]">
                {CONTENT.projects.sectionBadge}
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2F6FA] tracking-tight mb-4">
              {CONTENT.projects.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#9AA7B4] leading-relaxed">
              {CONTENT.projects.sectionSubtitle}
            </p>
          </div>

          <a
            href={CONTENT.personal.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#9AA7B4] hover:text-[#B6FF00] transition-colors shrink-0"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View all repos on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Responsive Grid of Featured Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {CONTENT.projects.items.map((project: ProjectItem) => (
            <article
              key={project.id}
              className="group relative flex flex-col justify-between p-5 sm:p-8 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] transition-all duration-300 hover:border-[#B6FF00]/40 hover:-translate-y-1.5 hover:shadow-[0_12px_36px_rgba(0,0,0,0.6),0_0_24px_rgba(182,255,0,0.12)]"
            >
              <div>
                {/* Status bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#111821] border border-[rgba(242,246,250,0.08)] flex items-center justify-center shrink-0">
                      {getProjectIcon(project.id)}
                    </div>
                    <span className="text-xs font-mono text-[#9AA7B4]">
                      {project.statusBadge}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111821] border border-[rgba(242,246,250,0.08)] text-[10px] sm:text-[11px] font-mono text-[#B6FF00]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF00]" />
                    Verified Repo
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F2F6FA] mb-2 group-hover:text-[#B6FF00] transition-colors">
                  {project.title}
                </h3>

                {/* One-line outcome-focused description */}
                <p className="text-xs sm:text-sm font-medium text-[#B6FF00] mb-3 sm:mb-4">
                  {project.outcome}
                </p>

                {/* Detailed description */}
                <p className="text-xs sm:text-sm text-[#9AA7B4] leading-relaxed mb-5 sm:mb-6">
                  {project.description}
                </p>

                {/* Key engineering highlight badge */}
                <div className="p-3 rounded-xl bg-[#111821]/80 border border-[rgba(242,246,250,0.06)] mb-5 sm:mb-6">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#B6FF00] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#F2F6FA]/90 leading-tight">
                      <strong className="text-[#B6FF00] font-medium">Highlight: </strong>
                      {project.keyFeature}
                    </p>
                  </div>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
                  {project.techTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 sm:px-2.5 py-1 rounded-lg bg-[#111821] border border-[rgba(242,246,250,0.08)] text-[10px] sm:text-[11px] font-mono text-[#9AA7B4] group-hover:border-[rgba(242,246,250,0.16)] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons: Responsive Wrap */}
              <div className="pt-5 sm:pt-6 border-t border-[rgba(242,246,250,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#111821] hover:bg-[#17212D] text-[#F2F6FA] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00]/40 text-xs font-semibold font-mono transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Inspect Code</span>
                  <ExternalLink className="w-3 h-3 text-[#9AA7B4]" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs font-mono text-[#9AA7B4] hover:text-[#B6FF00] transition-colors py-1"
                >
                  <span>Build something similar &rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
