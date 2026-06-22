import React from "react";
import { FAQAccordion } from "@/components/shared/FAQAccordion";

const faqs = [
  {
    q: "What HVAC services do you offer in Ashford?",
    a: "We offer complete residential and commercial HVAC services, including AC repair and installation, furnace repair and replacement, heat pump servicing, indoor air quality solutions (purifiers, humidifiers), ductwork, and preventative maintenance."
  },
  {
    q: "Do you offer 24/7 emergency repair?",
    a: "Yes. Heating and cooling emergencies don't stick to business hours. If your AC dies on a 90-degree weekend or your furnace goes out in a blizzard, call us anytime. A real person will answer and we'll dispatch a technician."
  },
  {
    q: "How much does a typical repair or installation cost?",
    a: "We use flat-rate, upfront pricing. After inspecting your system, we give you a firm quote for the exact cost of the repair before doing any work. No hourly surprises. System installations vary widely by home size and efficiency needs, so we provide free in-home estimates."
  },
  {
    q: "What areas do you serve?",
    a: "We are based in Ashford and proudly serve a 30-mile radius, including Grove City, Dublin, Westerville, Worthington, Powell, Pickerington, and surrounding communities."
  },
  {
    q: "Do you offer financing?",
    a: "Yes. We partner with trusted lenders to offer flexible financing options for new system installations, subject to approved credit. This includes options like 0% APR for qualified buyers so you don't have to put off essential comfort."
  },
  {
    q: "How do I know if I need a repair or a full replacement?",
    a: "Generally, if your system is over 10-15 years old and the repair cost is more than a third of the cost of a new system, replacement is often the wiser investment. We will always give you honest advice and present both options when viable."
  },
  {
    q: "Are your technicians licensed and insured?",
    a: "Absolutely. Hearth & Air Co. is fully licensed, bonded, and insured in the state of Ohio. All our technicians undergo rigorous background checks, drug testing, and continuous factory training."
  },
  {
    q: "Do you offer maintenance plans?",
    a: "Yes. Our preventative maintenance club includes spring AC and fall furnace tune-ups, priority scheduling, and discounts on repairs. Regular maintenance extends system life and keeps warranties valid."
  }
];

export function FAQ() {
  return (
    <section style={{ background: "#FEE8D6" }} className="py-20 md:py-28 relative overflow-hidden">

      {/* Floating outline icon decorations */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {/* Flame outline — top left */}
        <svg className="absolute top-8 left-8 opacity-[0.07]" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#FF7A3D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C8 2 4 6 4 11c0 2.2 1.3 4.2 3.2 5.2.4.2.8.1 1-.3C9 15.4 10 14 10 12c.9 1 1.5 2.5 1.5 4 0 1-.3 2-1 2.7C11 19.6 11.5 20 12 20c3.3 0 6-2.7 6-6 0-2-.8-3.8-2.1-5 .1.7.1 1.3 0 2-.7-2-2.5-3.5-3.9-4.5C12 7.5 12 4.5 12 2z"/>
        </svg>

        {/* Fan/AC outline — top right */}
        <svg className="absolute top-12 right-16 opacity-[0.07]" width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#2E9FE0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/>
          <path d="M12 3a9 9 0 0 1 7.748 4.417"/>
          <path d="M3.252 7.417a9 9 0 0 1 10.366-3.841"/>
          <path d="M4.252 16.583a9 9 0 0 1 -.748-5.583"/>
          <path d="M8.752 20.163a9 9 0 0 1 -4.5-4.746"/>
          <path d="M15.748 20.583a9 9 0 0 1 -6.996-.42"/>
          <path d="M20.748 15.417a9 9 0 0 1 -5 4.746"/>
          <path d="M19.748 7.583a9 9 0 0 1 1 7.417"/>
        </svg>

        {/* Thermometer — mid left */}
        <svg className="absolute top-1/3 left-4 opacity-[0.07]" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FF7A3D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
        </svg>

        {/* Wind — mid right */}
        <svg className="absolute top-1/2 right-8 opacity-[0.07]" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#2E9FE0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/>
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2"/>
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>
        </svg>

        {/* Wrench — bottom left */}
        <svg className="absolute bottom-10 left-20 opacity-[0.07]" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#FF7A3D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>

        {/* Zap/lightning — bottom right */}
        <svg className="absolute bottom-16 right-12 opacity-[0.07]" width="65" height="65" viewBox="0 0 24 24" fill="none" stroke="#2E9FE0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
        </svg>

        {/* Shield — center top */}
        <svg className="absolute top-6 left-1/2 -translate-x-1/2 opacity-[0.05]" width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#FF7A3D" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>

        {/* Settings/gear — bottom center */}
        <svg className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-[0.05]" width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#2E9FE0" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      </div>

      <div className="max-w-[760px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A2733] mb-4">
            Questions? We've got answers.
          </h2>
          <p className="text-[17px] text-[#5C6B77]">
            Still not sure? Call us — a real person picks up, every time.
          </p>
        </div>
        <FAQAccordion items={faqs} />
      </div>
    </section>
  );
}
