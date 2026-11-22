import React from "react";
import { CONTENT } from "../data/content";
import type { ServiceItem } from "../data/content";
import { Globe, Layout, UserCircle, Cpu, Check, ArrowRight } from "lucide-react";

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (id: string) => {
    switch (id) {
      case "business-sites":
        return <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#B6FF00]" />;
      case "landing-pages":
        return <Layout className="w-5 h-5 sm:w-6 sm:h-6 text-[#B6FF00]" />;
      case "portfolio-sites":
        return <UserCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#B6FF00]" />;
      case "custom-web-apps":
        return <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-[#B6FF00]" />;
      default:
        return <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#B6FF00]" />;
    }
  };

  const handleQuoteClick = (serviceTitle: string) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 sm:py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#B6FF00]" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#9AA7B4]">
              {CONTENT.services.sectionBadge}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2F6FA] tracking-tight mb-4">
            {CONTENT.services.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#9AA7B4] leading-relaxed">
            {CONTENT.services.sectionSubtitle}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CONTENT.services.items.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="group relative flex flex-col justify-between p-5 sm:p-8 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] transition-all duration-300 hover:border-[#B6FF00]/40 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(182,255,0,0.1)]"
            >
              <div>
                {/* Header row: Icon & Badge */}
                <div className="flex items-center justify-between mb-5 sm:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.1)] flex items-center justify-center transition-colors group-hover:border-[#B6FF00]/40 group-hover:bg-[#17212D]">
                    {getIcon(service.id)}
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-wide text-[#B6FF00] bg-[#111821] px-2.5 sm:px-3 py-1 rounded-full border border-[#B6FF00]/20">
                    {service.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F2F6FA] mb-2 sm:mb-3 group-hover:text-[#B6FF00] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#9AA7B4] leading-relaxed mb-5 sm:mb-6">
                  {service.description}
                </p>

                {/* Deliverables */}
                <div className="space-y-2 mb-6 sm:mb-8 pt-4 border-t border-[rgba(242,246,250,0.06)]">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#F2F6FA]/70">
                    What you get:
                  </p>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B6FF00] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#9AA7B4] leading-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Ideal for & CTA */}
              <div className="pt-5 sm:pt-6 border-t border-[rgba(242,246,250,0.06)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <span className="text-[10px] font-mono text-[#9AA7B4]/60 uppercase tracking-wider block">
                    Ideal for
                  </span>
                  <span className="text-xs text-[#F2F6FA] font-medium">
                    {service.idealFor}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleQuoteClick(service.title)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#111821] text-[#F2F6FA] hover:text-[#05070A] hover:bg-[#B6FF00] font-semibold text-xs transition-all duration-200 border border-[rgba(242,246,250,0.08)] hover:border-[#B6FF00] group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00]"
                >
                  <span>Get a quote</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
