import React, { useState } from "react";
import { CONTENT } from "../data/content";

export const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(CONTENT.contact.projectTypes[0]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, projectType, message }),
        });
        if (response.ok) {
          setSubmitted(true);
        } else {
          fallbackMailto();
          setSubmitted(true);
        }
      } catch {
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
      `Hi Keshika,\n\nName: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nProject Scope:\n${message}\n\nLooking forward to speaking.`
    );
    window.location.href = `mailto:${CONTENT.personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-[#F2F6FA] text-[#05070A] py-20 sm:py-28 border-b border-[#05070A]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 pb-6 border-b-2 border-[#05070A]">
          <span className="font-mono text-xs tracking-widest uppercase block text-[#05070A]/60 mb-2">
            INQUIRIES / KICKOFF
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            CONTACT{" "}
            <span className="bg-[#B6FF00] text-[#05070A] px-2 py-0.5 inline-block">
              DIRECT
            </span>
          </h2>
        </div>

        {/* 12-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (Cols 1-6): Oversized Direct Email Link & Communication Terms */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#05070A]/60 block mb-3">
                Direct Client Inbox
              </span>
              <a
                href={`mailto:${CONTENT.personal.email}`}
                className="font-display font-black text-xl sm:text-3xl md:text-4xl lg:text-[2.5rem] tracking-tight underline hover:bg-[#B6FF00] transition-colors p-1 -ml-1 inline-block break-all sm:break-normal"
              >
                keshika0608<span className="text-[#05070A]/60">@</span>gmail.com
              </a>
            </div>

            {/* Direct Phone & WhatsApp section */}
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#05070A]/60 block mb-2">
                Direct Line / WhatsApp
              </span>
              <div className="flex flex-wrap items-baseline gap-4">
                <a
                  href={`tel:${CONTENT.personal.phoneRaw}`}
                  className="font-display font-bold text-xl sm:text-2xl text-[#05070A] underline hover:bg-[#B6FF00] transition-colors p-1 -ml-1 inline-block"
                >
                  {CONTENT.personal.phoneFormatted}
                </a>
                <a
                  href={CONTENT.personal.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs uppercase tracking-wider font-bold bg-[#05070A] text-[#F2F6FA] hover:bg-[#B6FF00] hover:text-[#05070A] px-3 py-1.5 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Chat on WhatsApp</span>
                  <span>→</span>
                </a>
              </div>
            </div>

            <p className="font-sans text-base sm:text-lg text-[#05070A]/80 leading-relaxed max-w-lg">
              {CONTENT.contact.subline}
            </p>

            <div className="pt-6 border-t border-[#05070A]/15 space-y-2 font-mono text-xs text-[#05070A]/70">
              <p>Location: {CONTENT.personal.location}</p>
              <p>Turnaround: Direct developer reply within 24 hours.</p>
              <p>Open for: Q4 2026 project bookings.</p>
            </div>

            {/* Plain Text Links to LinkedIn and GitHub */}
            <div className="pt-4 flex gap-6 font-mono text-xs uppercase tracking-wider font-bold">
              <a
                href={CONTENT.personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:bg-[#B6FF00] p-1 transition-colors"
              >
                LinkedIn →
              </a>
              <a
                href={CONTENT.personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:bg-[#B6FF00] p-1 transition-colors"
              >
                GitHub →
              </a>
              <a
                href={CONTENT.personal.social.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:bg-[#B6FF00] p-1 transition-colors"
              >
                Blog →
              </a>
            </div>
          </div>

          {/* Right Column (Cols 7-12): Minimal Form with Underlined Inputs (No Boxed Inputs!) */}
          <div className="lg:col-span-6">
            <div className="border border-[#05070A]/20 p-6 sm:p-10 bg-white">
              <span className="font-mono text-xs uppercase tracking-widest text-[#05070A]/60 block mb-6 pb-2 border-b border-[#05070A]/10">
                Project Intake Form
              </span>

              {submitted ? (
                <div className="py-12 space-y-4">
                  <span className="bg-[#B6FF00] text-[#05070A] font-mono text-xs uppercase tracking-wider px-2 py-1 inline-block">
                    Inquiry Dispatched
                  </span>
                  <h3 className="font-display font-black text-2xl uppercase">
                    Thank you, {name}.
                  </h3>
                  <p className="text-sm font-sans text-[#05070A]/80 leading-relaxed">
                    If your email client did not trigger automatically, write directly to{" "}
                    <a
                      href={`mailto:${CONTENT.personal.email}`}
                      className="font-bold underline"
                    >
                      {CONTENT.personal.email}
                    </a>
                    . I will review your requirements and respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-xs uppercase tracking-wider underline hover:bg-[#B6FF00] p-1 pt-4 block"
                  >
                    [Send another inquiry]
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name (Underlined) */}
                  <div className="space-y-1">
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#05070A]/70"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="w-full py-2 bg-transparent border-b-2 border-[#05070A] rounded-none text-sm font-sans focus:outline-none focus:border-[#05070A] focus:bg-[#05070A]/5 transition-colors placeholder-[#05070A]/30"
                    />
                  </div>

                  {/* Email (Underlined) */}
                  <div className="space-y-1">
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#05070A]/70"
                    >
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@business.com"
                      className="w-full py-2 bg-transparent border-b-2 border-[#05070A] rounded-none text-sm font-sans focus:outline-none focus:border-[#05070A] focus:bg-[#05070A]/5 transition-colors placeholder-[#05070A]/30"
                    />
                  </div>

                  {/* Project Type */}
                  <div className="space-y-1">
                    <label
                      htmlFor="projectType"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#05070A]/70"
                    >
                      Project Category
                    </label>
                    <select
                      id="projectType"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full py-2 bg-transparent border-b-2 border-[#05070A] rounded-none text-sm font-sans focus:outline-none focus:border-[#05070A] focus:bg-[#05070A]/5 transition-colors cursor-pointer"
                    >
                      {CONTENT.contact.projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message (Underlined) */}
                  <div className="space-y-1">
                    <label
                      htmlFor="message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#05070A]/70"
                    >
                      Scope & Timeline *
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Brief overview of required pages, target deadline, and reference sites..."
                      className="w-full py-2 bg-transparent border-b-2 border-[#05070A] rounded-none text-sm font-sans focus:outline-none focus:border-[#05070A] focus:bg-[#05070A]/5 transition-colors placeholder-[#05070A]/30 resize-y"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#05070A] text-[#F2F6FA] hover:bg-[#B6FF00] hover:text-[#05070A] font-display font-black text-sm uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? "Dispatching..." : "Send Project Inquiry →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
