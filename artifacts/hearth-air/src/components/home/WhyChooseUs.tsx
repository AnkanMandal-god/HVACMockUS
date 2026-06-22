import React from "react";
import { motion } from "framer-motion";
import { UserCheck, CalendarDays, Shield, Banknote } from "lucide-react";
import teamImg from "@/assets/team.png";

export function WhyChooseUs() {
  const points = [
    {
      title: "Upfront flat-rate pricing",
      desc: "We quote the job, not the hour. You'll know exactly what it costs before we start.",
      icon: Banknote
    },
    {
      title: "Background-checked technicians",
      desc: "Our team is vetted, drug-tested, and continuously trained. We respect your home.",
      icon: UserCheck
    },
    {
      title: "Weekend appointments, no overtime",
      desc: "AC units don't care what day it is, and neither do we. Same rates on Saturday.",
      icon: CalendarDays
    },
    {
      title: "90-day fix guarantee",
      desc: "If our repair fails within 90 days, we come back and fix it for free. No questions.",
      icon: Shield
    }
  ];

  const scrollToTestimonials = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("testimonials");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="py-20 md:py-28 overflow-hidden relative"
      style={{
        background: "#FAFBFC",
      }}
    >
      {/* Bold diagonal gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg,
            rgba(46,159,224,0.32) 0%,
            rgba(46,159,224,0.14) 30%,
            transparent 55%,
            rgba(255,122,61,0.12) 72%,
            rgba(255,122,61,0.26) 100%
          )`,
        }}
      />
      {/* Blue radial blob — top-left corner */}
      <div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(46,159,224,0.22) 0%, transparent 68%)",
        }}
      />
      {/* Orange radial blob — bottom-right corner */}
      <div
        className="absolute -bottom-20 -right-20 w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,122,61,0.18) 0%, transparent 68%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <div className="w-full lg:w-[45%] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto w-full max-w-[460px]"
            >
              <div
                className="absolute inset-0 bg-[#FF7A3D] translate-y-4 -translate-x-4"
                style={{ clipPath: 'polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)' }}
              />
              <div
                className="relative aspect-[3/4] w-full bg-gray-200 shadow-lg"
                style={{ clipPath: 'polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)' }}
              >
                <img
                  src={teamImg}
                  alt="Our friendly team"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-[55%]">
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1A2733] mb-10 leading-tight">
              Honest pricing. No upselling. No surprises.
            </h2>

            <div className="space-y-8 mb-10">
              {points.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1 text-[#2E9FE0]">
                    <point.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-[#1A2733] mb-1.5">{point.title}</h3>
                    <p className="text-[15px] text-[#5C6B77] leading-relaxed">{point.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <a
              href="#testimonials"
              onClick={scrollToTestimonials}
              className="inline-flex items-center gap-1.5 text-[#FF7A3D] font-medium text-[16px] group hover:underline cursor-pointer"
            >
              See what our customers say
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
