import React, { useState } from "react";
import { CONTENT } from "../data/content";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#05070A] text-[#F2F6FA] border-b border-[#F2F6FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo / Initials */}
          <a
            href="#"
            className="font-display font-black text-xl tracking-tight text-[#F2F6FA] hover:text-[#B6FF00] transition-colors"
          >
            {CONTENT.personal.monogram}
          </a>

          {/* Availability Statement - stated once as plain text */}
          <div className="hidden lg:block text-xs font-mono text-[#9AA7B4] tracking-wider uppercase">
            {CONTENT.personal.availability}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-mono tracking-wider uppercase">
            {CONTENT.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[#9AA7B4] hover:text-[#F2F6FA] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary CTA Button */}
          <div className="hidden sm:flex items-center">
            <a
              href="#contact"
              className="px-4 py-2 bg-[#B6FF00] text-[#05070A] font-bold text-xs uppercase tracking-wider hover:bg-[#9de000] transition-colors"
            >
              Start a project
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href="#contact"
              className="px-3 py-1.5 bg-[#B6FF00] text-[#05070A] font-bold text-xs uppercase tracking-wider"
            >
              Start
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-xs font-mono uppercase tracking-widest text-[#F2F6FA] border border-[#F2F6FA]/20"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? "[Close]" : "[Menu]"}
            </button>
          </div>
        </div>

        {/* Mobile Plain Text Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#F2F6FA]/15 space-y-3 font-mono text-xs uppercase tracking-wider">
            <p className="text-[#9AA7B4] text-[11px] pb-2 border-b border-[#F2F6FA]/10">
              {CONTENT.personal.availability}
            </p>
            {CONTENT.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1 text-[#F2F6FA] hover:text-[#B6FF00]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
