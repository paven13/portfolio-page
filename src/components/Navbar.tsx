import React, { useState, useEffect } from "react";
import { CONTENT } from "../data/content";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

interface NavbarProps {
  onSelectProjectType?: (type: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#05070A]/85 backdrop-blur-md border-b border-[rgba(242,246,250,0.08)] py-3 shadow-lg"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Logo / Initials Monogram */}
          <a
            href="#"
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] rounded-lg p-0.5 shrink-0"
            aria-label="Keshika K S - Home"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0B0F14] border border-[rgba(242,246,250,0.12)] flex items-center justify-center transition-all duration-300 group-hover:border-[#B6FF00]/50 group-hover:shadow-[0_0_15px_rgba(182,255,0,0.25)]">
              <span className="font-heading font-bold text-base sm:text-lg tracking-wider text-[#F2F6FA] group-hover:text-[#B6FF00] transition-colors">
                {CONTENT.personal.monogram}
              </span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#B6FF00] rounded-full border-2 border-[#05070A]" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-xs sm:text-sm tracking-tight text-[#F2F6FA] group-hover:text-[#B6FF00] transition-colors">
                {CONTENT.personal.name}
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono text-[#9AA7B4] tracking-wider uppercase">
                Web Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0B0F14]/70 border border-[rgba(242,246,250,0.08)] px-4 py-1.5 rounded-full backdrop-blur-md">
            {CONTENT.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 text-xs font-medium text-[#9AA7B4] hover:text-[#F2F6FA] hover:bg-[#111821] rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Availability & CTA Button (Desktop) */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] rounded-full text-[11px] font-mono text-[#9AA7B4]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B6FF00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B6FF00]"></span>
              </span>
              <span>Open for projects</span>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#B6FF00] text-[#05070A] font-semibold text-xs rounded-xl hover:bg-[#9de000] hover:shadow-[0_0_20px_rgba(182,255,0,0.35)] transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]"
            >
              <span>Hire me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Right Controls: Compact CTA + Menu Toggle */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="px-3 py-1.5 bg-[#B6FF00] text-[#05070A] font-semibold text-xs rounded-lg hover:bg-[#9de000] transition-colors"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#9AA7B4] hover:text-[#F2F6FA] hover:bg-[#0B0F14] rounded-lg border border-[rgba(242,246,250,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 p-4 bg-[#0B0F14] border border-[rgba(242,246,250,0.12)] rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center gap-2 px-3 py-2 mb-3 bg-[#111821] rounded-xl text-xs font-mono text-[#9AA7B4]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B6FF00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B6FF00]"></span>
              </span>
              <span>Available for freelance projects</span>
            </div>

            <nav className="flex flex-col space-y-1">
              {CONTENT.navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  className="px-3 py-2.5 text-sm font-medium text-[#9AA7B4] hover:text-[#B6FF00] hover:bg-[#111821] rounded-xl transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 pt-3 border-t border-[rgba(242,246,250,0.08)]">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#B6FF00] text-[#05070A] font-semibold text-sm rounded-xl hover:bg-[#9de000] transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start a Project</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
