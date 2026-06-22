import React from "react";
import { Navigation } from "@/components/home/Navigation";
import { FinalCTASection, Footer } from "@/components/home/FinalCTA";
import founderPortrait from "@/assets/founder-portrait.png";
import valuesUpsell from "@/assets/values-upsell.png";
import valuesRespect from "@/assets/values-respect.png";
import valuesPhone from "@/assets/values-phone.png";
import communityImg from "@/assets/community.png";
import { motion } from "framer-motion";

const valuesBlocks = [
  {
    title: "We don't upsell. Ever.",
    body: "Years ago, a technician I trained almost talked a customer into a full system replacement for what turned out to be a $40 part. We let him go that week. It's the one rule that's never bent — if you don't need it, we're not going to sell it to you.",
    img: valuesUpsell,
    imgClip: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)",
    imgRight: true,
    titleColor: "#FF7A3D",
    accent: "#2E9FE0",
    dotColor: "rgba(46,159,224,0.18)",
  },
  {
    title: "Your home, treated like ours.",
    body: "Shoe covers, drop cloths, cleanup before we leave — every time, no exceptions. We've all been the homeowner waiting at the door, wondering if a stranger's about to track mud through the kitchen. We remember that feeling, and we act accordingly.",
    img: valuesRespect,
    imgClip: "polygon(15% 0, 100% 0, 100% 100%, 0 100%, 0 15%)",
    imgRight: false,
    titleColor: "#2E9FE0",
    accent: "#FF7A3D",
    dotColor: "rgba(255,122,61,0.16)",
  },
  {
    title: "Real people answer the phone.",
    body: "No call centers, no scripts, no phone trees. If you call at 2am because your furnace died in January, you're talking to someone who can actually dispatch a technician and do something about it — not someone reading from a flow chart.",
    img: valuesPhone,
    imgClip: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)",
    imgRight: true,
    titleColor: "#FF7A3D",
    accent: "#2E9FE0",
    dotColor: "rgba(46,159,224,0.18)",
  },
];

/** Thick gradient divider between major sections */
function SectionDivider({ accentLeft = "#2E9FE0", accentRight = "#FF7A3D" }: { accentLeft?: string; accentRight?: string }) {
  return (
    <div className="relative flex items-center w-full" style={{ height: "6px" }}>
      <div
        className="w-full h-full"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentLeft} 20%, ${accentRight} 80%, transparent 100%)`,
          opacity: 0.55,
        }}
      />
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <Navigation />

      <main className="pb-0">
        {/* Header */}
        <div className="bg-[#FAFBFC] pt-16 pb-14 sm:pt-20 sm:pb-18 text-center px-4 border-b-4 border-[#E5E9EC]">
          <div className="text-[#2E9FE0] font-bold text-[13px] uppercase tracking-wider mb-3">Our story</div>
          <h1 className="text-4xl sm:text-[46px] font-bold text-[#1A2733] mb-4 tracking-tight max-w-2xl mx-auto leading-tight">
            Eighteen years of keeping Ashford comfortable.
          </h1>
          <p className="text-[#FF7A3D] font-semibold text-[18px] mb-3 max-w-xl mx-auto">
            Family-owned, local, and built on the belief that honesty is the best business plan.
          </p>
          <p className="text-[#42505C] text-[17px] max-w-2xl mx-auto leading-relaxed font-medium">
            What started as one guy with a van and a toolbox is now a team of 14 — but the way we treat your home hasn't changed. We're not a franchise. We're your neighbors.
          </p>
        </div>

        {/* Founding Story */}
        <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute top-4 -left-4 w-full h-full bg-[#FF7A3D] rounded-2xl transform rotate-2 z-0 opacity-20" />
              <div
                className="relative z-10 rounded-2xl overflow-hidden shadow-xl aspect-[4/5]"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)" }}
              >
                <img src={founderPortrait} alt="Dale Whitman, Founder" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-5">
              <h2 className="text-[32px] sm:text-[36px] font-bold text-[#2E9FE0] leading-tight">
                It started with a broken furnace and a promise.
              </h2>
              <p className="text-[#42505C] text-[17px] leading-relaxed">
                In 2008, I was a technician at a large regional chain, watching homeowners get talked into repairs they didn't need. A widow on the east side of Ashford got a $3,400 quote for a "failed heat exchanger" that turned out to be a dirty flame sensor — a $12 part and twenty minutes of my time. I couldn't do it anymore.
              </p>
              <p className="text-[#42505C] text-[17px] leading-relaxed">
                I started Hearth & Air Co. out of my garage with one truck, one set of tools, and a simple rule: I'll tell you what's actually wrong, and I'll fix only what actually needs fixing. Word spread faster than I expected.
              </p>
              <p className="text-[#42505C] text-[17px] leading-relaxed">
                Fourteen years later, we're a team of 14 technicians serving Ashford and a dozen surrounding communities. The rule hasn't changed. Neither has the phone number.
              </p>
            </div>
          </div>
        </div>

        <SectionDivider accentLeft="#2E9FE0" accentRight="#FF7A3D" />

        {/* Values Blocks — white bg with dot pattern */}
        {valuesBlocks.map((block, i) => (
          <React.Fragment key={i}>
            <div
              className="relative py-20 md:py-24 overflow-hidden"
              style={{
                background: "#fff",
                backgroundImage: `radial-gradient(circle, ${block.dotColor} 1.5px, transparent 1.5px)`,
                backgroundSize: "28px 28px",
              }}
            >
              {/* Fade the dots out at edges */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, white 100%)",
                }}
              />

              <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className={`flex flex-col ${block.imgRight ? "sm:flex-row-reverse" : "sm:flex-row"} gap-10 sm:gap-16 items-center`}
                >
                  {/* Image */}
                  <div className="w-full sm:w-2/5 relative">
                    <div
                      className="absolute w-full h-full rounded-xl z-0 opacity-20"
                      style={{
                        background: block.accent,
                        [block.imgRight ? "right" : "left"]: "-12px",
                        top: "12px",
                      }}
                    />
                    <img
                      src={block.img}
                      alt={block.title}
                      className="relative z-10 w-full aspect-square object-cover rounded-2xl shadow-lg"
                      style={{ clipPath: block.imgClip }}
                    />
                  </div>

                  {/* Text */}
                  <div className="w-full sm:w-3/5">
                    <div
                      className="w-10 h-1 rounded-full mb-5"
                      style={{ background: block.accent }}
                    />
                    <h3
                      className="text-[28px] sm:text-[32px] font-bold mb-5 leading-tight"
                      style={{ color: block.titleColor }}
                    >
                      {block.title}
                    </h3>
                    <p className="text-[#42505C] text-[17px] leading-relaxed">
                      {block.body}
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Thick divider between values blocks (and after last one) */}
            <SectionDivider
              accentLeft={i % 2 === 0 ? "#FF7A3D" : "#2E9FE0"}
              accentRight={i % 2 === 0 ? "#2E9FE0" : "#FF7A3D"}
            />
          </React.Fragment>
        ))}

        {/* Team Grid */}
        <div className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-[32px] sm:text-[36px] font-bold text-[#1A2733] mb-3">
                The people who'll actually show up at your door.
              </h2>
              <p className="text-[#42505C] font-medium text-[17px] max-w-2xl mx-auto">
                Every technician is background-checked, licensed, and someone we'd trust in our own home. No contractors, no day-laborers — just our team.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Dale Whitman", role: "Owner & Founder", detail: "Ohio native, dad of three, fixes furnaces faster than he admits.", init: "DW", color: "#FF7A3D" },
                { name: "Tori Kim", role: "Lead Technician", detail: "8 years with the company, knows every HVAC brand in the valley by sound.", init: "TK", color: "#2E9FE0" },
                { name: "Marcus Webb", role: "Service Manager", detail: "Former Navy mechanic. Nothing rattles him, including rattling ductwork.", init: "MW", color: "#FF7A3D" },
                { name: "Priya Okafor", role: "Office Manager", detail: "The one who actually keeps everything running. Dale just won't admit it.", init: "PO", color: "#2E9FE0" }
              ].map((member, i) => (
                <div key={i} className="bg-[#FAFBFC] rounded-2xl p-7 shadow-sm border border-[#E5E9EC] hover:shadow-md transition-shadow">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-[18px] mb-5 text-white"
                    style={{ background: member.color }}
                  >
                    {member.init}
                  </div>
                  <h4 className="text-[19px] font-bold text-[#1A2733] mb-1">{member.name}</h4>
                  <div className="font-bold text-[13px] mb-4" style={{ color: member.color }}>{member.role}</div>
                  <p className="text-[#42505C] text-[15px] leading-relaxed">{member.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <SectionDivider accentLeft="#2E9FE0" accentRight="#FF7A3D" />

        {/* Timeline */}
        <div className="bg-[#1A2733] py-24 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-[32px] font-bold mb-4 text-center">A few milestones along the way.</h2>
            <p className="text-center text-white/70 font-medium text-[16px] mb-14 max-w-xl mx-auto">
              From one van in a garage to Ashford's most trusted HVAC team.
            </p>

            <div className="relative">
              <div className="hidden md:block absolute top-[11px] left-0 w-full h-[2px] bg-[#2E9FE0]/30" />
              <div className="md:hidden absolute top-0 left-[11px] w-[2px] h-full bg-[#2E9FE0]/30" />

              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative">
                {[
                  { year: "2008", text: "Founded with one van and one technician" },
                  { year: "2013", text: "Expanded to commercial HVAC service" },
                  { year: "2017", text: "Grew to 6-person team and second service vehicle" },
                  { year: "2022", text: "Crossed 500 five-star reviews" },
                  { year: "2026", text: "Serving Ashford and 12 surrounding communities" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                    className="relative pl-10 md:pl-0 md:text-center"
                  >
                    <div className="absolute left-0 top-0 md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-[#1A2733] border-4 border-[#2E9FE0] z-10" />
                    <div className="md:pt-10">
                      <div className="font-bold text-[18px] mb-2">{item.year}</div>
                      <div className="text-white/70 text-[14px] leading-snug">{item.text}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <SectionDivider accentLeft="#FF7A3D" accentRight="#2E9FE0" />

        {/* Community */}
        <div className="py-24 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E5E9EC] flex flex-col md:flex-row">
            <div className="w-full md:w-1/2">
              <img src={communityImg} alt="Community involvement" className="w-full h-full object-cover min-h-[300px]" />
            </div>
            <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
              <h2 className="text-[30px] font-bold text-[#1A2733] mb-3">Ashford is more than a service area.</h2>
              <p className="text-[#FF7A3D] font-semibold text-[16px] mb-5">We live here. We give back here.</p>
              <p className="text-[#42505C] text-[17px] leading-relaxed mb-6">
                Every year, we donate a full furnace replacement to a family in the Ashford area who can't afford one — nominated by our customers. We sponsor the Eastside Youth Soccer League.
              </p>
              <p className="text-[#1A2733] font-bold text-[19px]">
                We're not just in Ashford, we're from here.
              </p>
            </div>
          </div>
        </div>

        <FinalCTASection
          heading="Ready to meet the team in person?"
          subtext="No pressure. Just an honest look at what your home needs."
        />
      </main>

      <Footer />
    </div>
  );
}
