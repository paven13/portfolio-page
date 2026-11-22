import React from "react";
import { CONTENT } from "../data/content";
import type { ProcessStep } from "../data/content";
import { MessageSquare, Code, Rocket, CheckCircle2 } from "lucide-react";
import { FigmaIcon } from "./Icons";

export const Process: React.FC = () => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <MessageSquare className="w-5 h-5 text-[#B6FF00]" />;
      case 1:
        return <FigmaIcon className="w-5 h-5 text-[#B6FF00]" />;
      case 2:
        return <Code className="w-5 h-5 text-[#B6FF00]" />;
      case 3:
        return <Rocket className="w-5 h-5 text-[#B6FF00]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#B6FF00]" />;
    }
  };

  return (
    <section id="process" className="py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#B6FF00]" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#9AA7B4]">
              {CONTENT.process.sectionBadge}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2F6FA] tracking-tight mb-4">
            {CONTENT.process.sectionTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#9AA7B4] leading-relaxed">
            {CONTENT.process.sectionSubtitle}
          </p>
        </div>

        {/* 4 Steps Timeline / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONTENT.process.steps.map((item: ProcessStep, index: number) => (
            <div
              key={item.step}
              className="relative p-6 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] flex flex-col justify-between hover:border-[#B6FF00]/40 transition-all duration-300 group"
            >
              <div>
                {/* Step indicator top row */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-2xl font-bold text-[#B6FF00] tracking-wider">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.08)] flex items-center justify-center group-hover:border-[#B6FF00]/40 transition-colors">
                    {getStepIcon(index)}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-heading text-lg font-bold text-[#F2F6FA] mb-1 group-hover:text-[#B6FF00] transition-colors">
                  {item.title}
                </h3>

                {/* Tagline */}
                <p className="text-xs font-mono text-[#B6FF00]/90 mb-3">
                  {item.tagline}
                </p>

                {/* Description */}
                <p className="text-xs text-[#9AA7B4] leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Duration Estimate */}
              <div className="pt-4 border-t border-[rgba(242,246,250,0.06)] flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#9AA7B4]/60 uppercase tracking-wider">
                  Timeline
                </span>
                <span className="text-[11px] font-mono text-[#F2F6FA] bg-[#111821] px-2.5 py-1 rounded-md border border-[rgba(242,246,250,0.06)]">
                  {item.durationEstimate}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Milestone guarantee note */}
        <div className="mt-10 p-5 rounded-2xl bg-[#0B0F14]/70 border border-[rgba(242,246,250,0.08)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#111821] flex items-center justify-center shrink-0 text-[#B6FF00]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-sm text-[#9AA7B4]">
              <strong className="text-[#F2F6FA]">Client Milestone Guarantee: </strong>
              You review live preview staging links before final approval. No unexpected surprises.
            </p>
          </div>

          <a
            href="#contact"
            className="text-xs font-mono text-[#B6FF00] hover:underline shrink-0"
          >
            Start step 1 today &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};
