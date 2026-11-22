import React, { useState, useEffect } from "react";
import { CONTENT } from "../data/content";
import { ArrowRight, Code2, Zap, ShieldCheck, Terminal } from "lucide-react";

export const Hero: React.FC = () => {
  const rotatingWords = [
    "Business Websites",
    "Landing Pages",
    "Portfolio Sites",
    "Custom Web Apps",
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullWord = rotatingWords[currentWordIndex];
    let timer: number;

    if (!isDeleting && displayText.length < currentFullWord.length) {
      timer = window.setTimeout(() => {
        setDisplayText(currentFullWord.slice(0, displayText.length + 1));
      }, 75);
    } else if (!isDeleting && displayText.length === currentFullWord.length) {
      timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && displayText.length > 0) {
      timer = window.setTimeout(() => {
        setDisplayText(currentFullWord.slice(0, displayText.length - 1));
      }, 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentWordIndex]);

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 md:pt-40 md:pb-28 overflow-hidden w-full">
      {/* Background radial gradient glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#B6FF00]/5 rounded-full blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Availability Badge */}
          <div className="inline-flex max-w-full items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#0B0F14] border border-[rgba(242,246,250,0.12)] shadow-sm mb-6 sm:mb-8 hover:border-[#B6FF00]/40 transition-colors">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B6FF00] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#B6FF00]"></span>
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-[#F2F6FA] tracking-wide">
              <span className="sm:hidden">Available for projects</span>
              <span className="hidden sm:inline">{CONTENT.personal.availability}</span>
            </span>
            <span className="hidden xs:inline-block text-[10px] font-mono text-[#9AA7B4] bg-[#111821] px-2 py-0.5 rounded-full border border-[rgba(242,246,250,0.06)] shrink-0">
              Q4 / 2026
            </span>
          </div>

          {/* Developer Identity Line */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-4">
            <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B6FF00] shrink-0" />
            <p className="text-[11px] sm:text-xs md:text-sm font-mono uppercase tracking-wider text-[#9AA7B4]">
              <span className="sm:hidden">{CONTENT.personal.name} · Web Developer</span>
              <span className="hidden sm:inline">{CONTENT.personal.name} · Freelance Web Developer</span>
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F2F6FA] leading-[1.15] sm:leading-[1.08] mb-6">
            I build fast, modern<br className="sm:hidden" />{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F2F6FA] via-[#B6FF00] to-[#F2F6FA]">
              websites that
            </span>
            <br />
            <span className="text-[#B6FF00] underline decoration-[#B6FF00]/30 underline-offset-4 sm:underline-offset-8">
              get you clients.
            </span>
          </h1>

          {/* Animated Typewriter Subheading */}
          <div className="h-10 sm:h-12 flex items-center justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0B0F14]/80 border border-[rgba(242,246,250,0.08)] rounded-xl font-mono text-xs sm:text-sm text-[#9AA7B4] max-w-full">
              <span className="text-[#B6FF00] shrink-0">crafting:</span>
              <span className="text-[#F2F6FA] font-semibold min-w-[120px] sm:min-w-[140px] text-left truncate">
                {displayText}
              </span>
              <span className="w-1.5 sm:w-2 h-4 bg-[#B6FF00] animate-pulse rounded-sm shrink-0" />
            </div>
          </div>

          {/* Subline Copy */}
          <p className="text-sm sm:text-base md:text-lg text-[#9AA7B4] max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10">
            {CONTENT.hero.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16 w-full max-w-md mx-auto sm:max-w-none">
            <a
              href={CONTENT.hero.ctaPrimary.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 bg-[#B6FF00] text-[#05070A] font-bold text-sm rounded-xl hover:bg-[#9de000] hover:shadow-[0_0_30px_rgba(182,255,0,0.4)] transition-all duration-200 active:scale-98 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]"
            >
              <span>{CONTENT.hero.ctaPrimary.label}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={CONTENT.hero.ctaSecondary.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 bg-[#0B0F14] text-[#F2F6FA] font-medium text-sm rounded-xl border border-[rgba(242,246,250,0.12)] hover:border-[#B6FF00]/40 hover:bg-[#111821] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
            >
              <span>{CONTENT.hero.ctaSecondary.label}</span>
            </a>
          </div>

          {/* Non-fabricated Honest Proof Points / Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 pt-8 border-t border-[rgba(242,246,250,0.08)]">
            <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-[#0B0F14]/60 border border-[rgba(242,246,250,0.06)] text-left">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#111821] border border-[rgba(242,246,250,0.1)] flex items-center justify-center shrink-0 text-[#B6FF00]">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F2F6FA]">
                  {CONTENT.hero.trustPoints[1].label}
                </p>
                <p className="text-[11px] text-[#9AA7B4]">
                  {CONTENT.hero.trustPoints[1].detail}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-[#0B0F14]/60 border border-[rgba(242,246,250,0.06)] text-left">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#111821] border border-[rgba(242,246,250,0.1)] flex items-center justify-center shrink-0 text-[#B6FF00]">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F2F6FA]">
                  {CONTENT.hero.trustPoints[0].label}
                </p>
                <p className="text-[11px] text-[#9AA7B4]">
                  {CONTENT.hero.trustPoints[0].detail}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-[#0B0F14]/60 border border-[rgba(242,246,250,0.06)] text-left sm:col-span-2 md:col-span-1">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#111821] border border-[rgba(242,246,250,0.1)] flex items-center justify-center shrink-0 text-[#B6FF00]">
                <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F2F6FA]">
                  {CONTENT.hero.trustPoints[2].label}
                </p>
                <p className="text-[11px] text-[#9AA7B4]">
                  {CONTENT.hero.trustPoints[2].detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
