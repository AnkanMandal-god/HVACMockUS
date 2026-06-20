import React from "react";
import { Navigation } from "@/components/home/Navigation";
import { FinalCTASection, Footer } from "@/components/home/FinalCTA";
import founderPortrait from "@/assets/founder-portrait.png";
import valuesUpsell from "@/assets/values-upsell.png";
import valuesRespect from "@/assets/values-respect.png";
import valuesPhone from "@/assets/values-phone.png";
import communityImg from "@/assets/community.png";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <main className="pb-0">
        {/* Header */}
        <div className="bg-[#FAFBFC] pt-16 pb-12 sm:pt-20 sm:pb-16 text-center px-4">
          <div className="text-[#2E9FE0] font-semibold text-[13px] uppercase tracking-wider mb-3">Our story</div>
          <h1 className="text-4xl sm:text-[42px] font-semibold text-[#1A2733] mb-5 tracking-tight max-w-2xl mx-auto leading-tight">
            Eighteen years of keeping Ashford comfortable.
          </h1>
          <p className="text-[#5C6B77] text-[18px] max-w-2xl mx-auto leading-relaxed">
            What started as one guy with a van and a toolbox is now a team of 14 — but the way we treat your home hasn't changed.
          </p>
        </div>

        {/* Founding Story */}
        <div className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute top-4 -left-4 w-full h-full bg-[#FF7A3D] rounded-2xl transform rotate-2 z-0 opacity-20"></div>
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl aspect-[4/5]" style={{ clipPath: "polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)" }}>
                <img src={founderPortrait} alt="Dale Whitman, Founder" className="w-full h-full object-cover" />
              </div>
            </div>
            
            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-3xl font-semibold text-[#1A2733] mb-6">It started with a broken furnace and a promise.</h2>
              <p className="text-[#5C6B77] text-[16px] leading-relaxed">
                In 2008, I was a technician at a large regional chain, watching homeowners get talked into repairs they didn't need. A widow on the east side of Ashford got a $3,400 quote for a "failed heat exchanger" that turned out to be a dirty flame sensor — a $12 part and twenty minutes of my time. I couldn't do it anymore.
              </p>
              <p className="text-[#5C6B77] text-[16px] leading-relaxed">
                I started Hearth & Air Co. out of my garage with one truck, one set of tools, and a simple rule: I'll tell you what's actually wrong, and I'll fix only what actually needs fixing. Word spread faster than I expected.
              </p>
              <p className="text-[#5C6B77] text-[16px] leading-relaxed">
                Fourteen years later, we're a team of 14 technicians serving Ashford and a dozen surrounding communities. The rule hasn't changed. Neither has the phone number.
              </p>
            </div>
          </div>
        </div>

        {/* Values Blocks */}
        <div className="bg-[#FAFBFC] py-24 border-y border-[#E5E9EC]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-24">
            
            {/* Block 1 */}
            <div className="flex flex-col sm:flex-row-reverse gap-8 sm:gap-16 items-center">
              <div className="w-full sm:w-2/5 relative">
                <div className="absolute top-3 -right-3 w-full h-full bg-[#2E9FE0] rounded-xl z-0 opacity-20"></div>
                <img src={valuesUpsell} alt="Honest service" className="relative z-10 w-full aspect-square object-cover rounded-xl shadow-md" style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" }} />
              </div>
              <div className="w-full sm:w-3/5">
                <h3 className="text-[24px] font-semibold text-[#1A2733] mb-4">We don't upsell. Ever.</h3>
                <p className="text-[#5C6B77] text-[16px] leading-relaxed">
                  Years ago, a technician I trained almost talked a customer into a full system replacement for what turned out to be a $40 part. We let him go that week. It's the one rule that's never bent.
                </p>
              </div>
            </div>

            {/* Block 2 */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 items-center">
              <div className="w-full sm:w-2/5 relative">
                <div className="absolute top-3 -left-3 w-full h-full bg-[#FF7A3D] rounded-xl z-0 opacity-20"></div>
                <img src={valuesRespect} alt="Respecting your home" className="relative z-10 w-full aspect-square object-cover rounded-xl shadow-md" style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%, 0 15%)" }} />
              </div>
              <div className="w-full sm:w-3/5">
                <h3 className="text-[24px] font-semibold text-[#1A2733] mb-4">Your home, treated like ours.</h3>
                <p className="text-[#5C6B77] text-[16px] leading-relaxed">
                  Shoe covers, drop cloths, cleanup before we leave — every time, no exceptions. We've all been the homeowner waiting at the door, wondering if a stranger's about to track mud through the kitchen.
                </p>
              </div>
            </div>

            {/* Block 3 */}
            <div className="flex flex-col sm:flex-row-reverse gap-8 sm:gap-16 items-center">
              <div className="w-full sm:w-2/5 relative">
                <div className="absolute -top-3 -right-3 w-full h-full bg-[#2E9FE0] rounded-xl z-0 opacity-20"></div>
                <img src={valuesPhone} alt="Real people answering" className="relative z-10 w-full aspect-square object-cover rounded-xl shadow-md" style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" }} />
              </div>
              <div className="w-full sm:w-3/5">
                <h3 className="text-[24px] font-semibold text-[#1A2733] mb-4">Real people answer the phone.</h3>
                <p className="text-[#5C6B77] text-[16px] leading-relaxed">
                  No call centers, no scripts. If you call at 2am because your furnace died in January, you're talking to someone who can actually do something about it.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Team Grid */}
        <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-[#1A2733] mb-4">The people who'll actually show up at your door.</h2>
            <p className="text-[#5C6B77] text-[17px] max-w-2xl mx-auto">
              Every technician is background-checked, licensed, and someone we'd trust in our own home.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Dale Whitman", role: "Owner & Founder", detail: "Ohio native, dad of three, fixes furnaces faster than he admits.", init: "DW" },
              { name: "Tori Kim", role: "Lead Technician", detail: "8 years with the company, knows every HVAC brand in the valley by sound.", init: "TK" },
              { name: "Marcus Webb", role: "Service Manager", detail: "Former Navy mechanic. Nothing rattles him, including rattling ductwork.", init: "MW" },
              { name: "Priya Okafor", role: "Office Manager", detail: "The one who actually keeps everything running. Dale just won't admit it.", init: "PO" }
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E9EC] hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-full bg-[#DDF0FA] text-[#185FA5] flex items-center justify-center font-bold text-[18px] mb-5">
                  {member.init}
                </div>
                <h4 className="text-[18px] font-semibold text-[#1A2733] mb-1">{member.name}</h4>
                <div className="text-[#2E9FE0] font-medium text-[13px] mb-4">{member.role}</div>
                <p className="text-[#5C6B77] text-[14px] leading-relaxed">{member.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-[#1A2733] py-24 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-semibold mb-16 text-center">A few milestones along the way.</h2>
            
            <div className="relative">
              {/* Desktop Line */}
              <div className="hidden md:block absolute top-[11px] left-0 w-full h-[2px] bg-[#2E9FE0]/30"></div>
              {/* Mobile Line */}
              <div className="md:hidden absolute top-0 left-[11px] w-[2px] h-full bg-[#2E9FE0]/30"></div>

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
                    <div className="absolute left-0 top-0 md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-[#1A2733] border-4 border-[#2E9FE0] z-10"></div>
                    <div className="md:pt-10">
                      <div className="font-bold text-[18px] mb-2">{item.year}</div>
                      <div className="text-[#A7B2BB] text-[14px] leading-snug">{item.text}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Community */}
        <div className="py-24 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E5E9EC] flex flex-col md:flex-row">
            <div className="w-full md:w-1/2">
              <img src={communityImg} alt="Community involvement" className="w-full h-full object-cover min-h-[300px]" />
            </div>
            <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
              <h2 className="text-3xl font-semibold text-[#1A2733] mb-6">Ashford is more than a service area.</h2>
              <p className="text-[#5C6B77] text-[16px] leading-relaxed mb-6">
                Every year, we donate a full furnace replacement to a family in the Ashford area who can't afford one — nominated by our customers. We sponsor the Eastside Youth Soccer League. 
              </p>
              <p className="text-[#1A2733] font-medium text-[18px]">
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
