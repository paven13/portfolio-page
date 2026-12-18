import React from "react";
import { CONTENT } from "../data/content";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#05070A] text-[#9AA7B4] py-12 border-t border-[#F2F6FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-baseline justify-between gap-6 pb-6 border-b border-[#F2F6FA]/10 font-mono text-xs uppercase tracking-wider">
          <div className="flex items-baseline gap-4">
            <span className="font-display font-black text-base text-[#F2F6FA]">
              {CONTENT.personal.name}
            </span>
            <span className="text-[#9AA7B4]/60">·</span>
            <span>{CONTENT.personal.role}</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#F2F6FA] hover:text-[#B6FF00] underline uppercase cursor-pointer"
          >
            [Back to top ↑]
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-baseline justify-between gap-4 font-mono text-[11px] text-[#9AA7B4]/60">
          <p>{CONTENT.footer.copyright}</p>
          <p>{CONTENT.footer.colophon}</p>
        </div>
      </div>
    </footer>
  );
};
