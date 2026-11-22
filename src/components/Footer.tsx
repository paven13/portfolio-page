import React from "react";
import { CONTENT } from "../data/content";
import { ArrowUp, BookOpen } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "./Icons";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#05070A] border-t border-[rgba(242,246,250,0.08)] py-12 text-[#9AA7B4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[rgba(242,246,250,0.06)]">
          {/* Brand & Monogram */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0B0F14] border border-[rgba(242,246,250,0.1)] flex items-center justify-center">
              <span className="font-heading font-bold text-sm text-[#B6FF00]">
                {CONTENT.personal.monogram}
              </span>
            </div>
            <div>
              <p className="font-heading font-semibold text-sm text-[#F2F6FA]">
                {CONTENT.personal.name}
              </p>
              <p className="text-[11px] font-mono text-[#9AA7B4]">
                {CONTENT.personal.role}
              </p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={CONTENT.personal.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0B0F14] hover:bg-[#111821] text-[#9AA7B4] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00]/40 transition-colors"
              aria-label="GitHub profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={CONTENT.personal.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0B0F14] hover:bg-[#111821] text-[#9AA7B4] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00]/40 transition-colors"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={CONTENT.personal.socialLinks.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0B0F14] hover:bg-[#111821] text-[#9AA7B4] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00]/40 transition-colors"
              aria-label="Writer's Blog"
            >
              <BookOpen className="w-4 h-4" />
            </a>

            <a
              href={CONTENT.personal.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0B0F14] hover:bg-[#111821] text-[#9AA7B4] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00]/40 transition-colors"
              aria-label="Instagram Profile"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B0F14] hover:bg-[#111821] text-xs font-mono text-[#F2F6FA] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00]/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom statement & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>{CONTENT.footer.copyrightText}</p>
          <p className="text-[11px] text-[#9AA7B4]/60">
            {CONTENT.footer.statement}
          </p>
        </div>
      </div>
    </footer>
  );
};
