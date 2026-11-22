import React, { useState, useEffect } from "react";
import { CONTENT } from "../data/content";
import { Mail, MapPin, Send, CheckCircle2, Copy, Check, Clock, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

interface ContactProps {
  selectedService?: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedService }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(CONTENT.contact.projectTypes[0]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedService) {
      const match = CONTENT.contact.projectTypes.find((t) =>
        t.toLowerCase().includes(selectedService.toLowerCase()) ||
        selectedService.toLowerCase().includes(t.toLowerCase())
      );
      if (match) {
        setProjectType(match);
      }
    }
  }, [selectedService]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTENT.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const isFormspreeConfigured =
      CONTENT.contact.formspreeEndpoint &&
      !CONTENT.contact.formspreeEndpoint.includes("TODO");

    if (isFormspreeConfigured) {
      try {
        const response = await fetch(CONTENT.contact.formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            projectType,
            message,
          }),
        });

        if (response.ok) {
          setSubmitted(true);
        } else {
          throw new Error("Formspree response not ok");
        }
      } catch (err) {
        console.warn("Formspree submission fell back to mailto:", err);
        fallbackMailto();
        setSubmitted(true);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      fallbackMailto();
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const fallbackMailto = () => {
    const subject = encodeURIComponent(`Project Inquiry: ${projectType} from ${name}`);
    const body = encodeURIComponent(
      `Hi Keshika,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nProject Details:\n${message}\n\nLooking forward to hearing from you!`
    );
    window.location.href = `mailto:${CONTENT.personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-24 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#B6FF00]" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#9AA7B4]">
              {CONTENT.contact.sectionBadge}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2F6FA] tracking-tight mb-4">
            {CONTENT.contact.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#9AA7B4] leading-relaxed">
            {CONTENT.contact.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Details & Channels */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="p-5 sm:p-8 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)] space-y-6">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F2F6FA]">
                Direct Contact
              </h3>

              {/* Email Card with Copy button */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.08)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono text-[#9AA7B4] uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#B6FF00]" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#B6FF00] hover:underline"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-[#B6FF00]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${CONTENT.personal.email}`}
                  className="text-xs sm:text-sm md:text-base font-mono font-medium text-[#F2F6FA] hover:text-[#B6FF00] transition-colors break-all"
                >
                  {CONTENT.personal.email}
                </a>
              </div>

              {/* Location & Response SLA */}
              <div className="space-y-3.5 sm:space-y-4 text-xs font-mono text-[#9AA7B4]">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <MapPin className="w-4 h-4 text-[#B6FF00] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F2F6FA] font-medium">Location & Reach</p>
                    <p className="text-[11px] text-[#9AA7B4] leading-relaxed">
                      {CONTENT.personal.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:gap-3">
                  <Clock className="w-4 h-4 text-[#B6FF00] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F2F6FA] font-medium">Availability & SLA</p>
                    <p className="text-[11px] text-[#9AA7B4] leading-relaxed">
                      {CONTENT.contact.availabilityNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Professional Links */}
              <div className="pt-5 sm:pt-6 border-t border-[rgba(242,246,250,0.08)] flex flex-col gap-2.5 sm:gap-3">
                <a
                  href={CONTENT.personal.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl bg-[#111821] hover:bg-[#17212D] border border-[rgba(242,246,250,0.06)] hover:border-[#B6FF00]/40 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4 h-4 text-[#B6FF00]" />
                    <span className="text-xs font-mono text-[#F2F6FA]">
                      Connect on LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9AA7B4] group-hover:text-[#B6FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                <a
                  href={CONTENT.personal.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl bg-[#111821] hover:bg-[#17212D] border border-[rgba(242,246,250,0.06)] hover:border-[#B6FF00]/40 transition-colors group"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-[#B6FF00]" />
                    <span className="text-xs font-mono text-[#F2F6FA]">
                      GitHub Repositories
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9AA7B4] group-hover:text-[#B6FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 md:p-10 rounded-2xl bg-[#0B0F14] border border-[rgba(242,246,250,0.08)]">
              {submitted ? (
                <div className="py-8 sm:py-12 text-center space-y-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#111821] border border-[#B6FF00]/40 flex items-center justify-center mx-auto text-[#B6FF00]">
                    <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F2F6FA]">
                    Message Ready / Sent!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9AA7B4] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#F2F6FA]">{name}</strong>. If your email client didn't open automatically, you can also write directly to{" "}
                    <a
                      href={`mailto:${CONTENT.personal.email}`}
                      className="text-[#B6FF00] hover:underline"
                    >
                      {CONTENT.personal.email}
                    </a>
                    . I'll review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#111821] text-[#F2F6FA] hover:text-[#B6FF00] border border-[rgba(242,246,250,0.08)] text-xs font-mono transition-colors"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-mono uppercase tracking-wider text-[#9AA7B4] mb-2"
                      >
                        Your Name <span className="text-[#B6FF00]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.12)] text-[#F2F6FA] placeholder-[#9AA7B4]/40 text-sm focus:outline-none focus:border-[#B6FF00] focus:ring-1 focus:ring-[#B6FF00] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-mono uppercase tracking-wider text-[#9AA7B4] mb-2"
                      >
                        Your Email <span className="text-[#B6FF00]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@business.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.12)] text-[#F2F6FA] placeholder-[#9AA7B4]/40 text-sm focus:outline-none focus:border-[#B6FF00] focus:ring-1 focus:ring-[#B6FF00] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-mono uppercase tracking-wider text-[#9AA7B4] mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.12)] text-[#F2F6FA] text-sm focus:outline-none focus:border-[#B6FF00] focus:ring-1 focus:ring-[#B6FF00] transition-colors"
                    >
                      {CONTENT.contact.projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-[#0B0F14] text-[#F2F6FA]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-mono uppercase tracking-wider text-[#9AA7B4] mb-2"
                    >
                      Project Details & Timeline <span className="text-[#B6FF00]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your business, what pages or features you need, and any reference sites you like..."
                      className="w-full px-4 py-3 rounded-xl bg-[#111821] border border-[rgba(242,246,250,0.12)] text-[#F2F6FA] placeholder-[#9AA7B4]/40 text-sm focus:outline-none focus:border-[#B6FF00] focus:ring-1 focus:ring-[#B6FF00] transition-colors resize-y"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 bg-[#B6FF00] text-[#05070A] font-bold text-sm rounded-xl hover:bg-[#9de000] hover:shadow-[0_0_25px_rgba(182,255,0,0.35)] transition-all duration-200 active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070A]"
                  >
                    {isSubmitting ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[10px] sm:text-[11px] font-mono text-center text-[#9AA7B4]">
                    No obligation · Direct developer reply within 24 hours · 100% confidential
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
