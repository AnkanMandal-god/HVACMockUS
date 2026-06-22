import React from "react";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

const DEEP_BLUE = "#2E9FE0";

interface FinalCTASectionProps {
  heading?: string;
  subtext?: string;
}

export function FinalCTASection({
  heading = "Your comfort can't wait. Let's fix that.",
  subtext = "Same-day appointments available across Ashford and the surrounding area."
}: FinalCTASectionProps) {
  return (
    <section style={{ background: DEEP_BLUE }} className="py-14 md:py-20">
      <div className="max-w-[680px] mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-[38px] md:text-[42px] font-bold text-white mb-5 leading-tight tracking-tight">
            {heading}
          </h2>
          <p className="text-[17px] sm:text-[18px] text-white/75 mb-9">
            {subtext}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-7">
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-[#FF7A3D] text-white px-12 py-4 rounded-lg font-semibold text-[17px] hover:bg-opacity-90 transition-all shadow-lg hover:shadow-[0_0_24px_rgba(255,122,61,0.4)]"
            >
              Schedule Service
            </Link>
            <a
              href="tel:6145550142"
              className="call-btn w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-medium text-[16px] text-white transition-all duration-200"
              style={{ border: "2px solid rgba(255,122,61,0.5)" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#FF7A3D";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,122,61,0.12)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 16px rgba(255,122,61,0.25)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,122,61,0.5)";
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <Phone className="w-4 h-4" />
              <span>(614) 555-0142</span>
            </a>
          </div>

          <p className="text-[14px] text-white/40">
            No obligation. No pressure. Just honest answers.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return <FinalCTASection />;
}

export function Footer() {
  return (
    <footer className="bg-[#1A2733] pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="text-[#FF7A3D]">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C8 2 4 6 4 11c0 2.2 1.3 4.2 3.2 5.2.4.2.8.1 1-.3.2-.4.1-.8-.3-1C6.5 14.1 5.5 12.6 5.5 11c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5c0 1.6-1 3.1-2.4 3.9-.4.2-.5.7-.3 1 .2.4.7.5 1 .3C18.7 15.2 20 13.2 20 11c0-5-4-9-8-9zm0 4.5c-2.5 0-4.5 2-4.5 4.5 0 1.4.7 2.6 1.7 3.4.3.2.4.7.2 1s-.7.4-1 .2C7 14.5 6 12.8 6 11c0-3.3 2.7-6 6-6s6 2.7 6 6c0 1.8-1 3.5-2.4 4.5-.3.2-.4.7-.2 1 .2.4.7.4 1 .2C18 15.5 19 13.4 19 11c0-3.3-2.7-6-6-6zm0 4.5c-1.1 0-2 .9-2 2 0 1.1.9 2 2 2s2-.9 2-2c0-1.1-.9-2-2-2z"/>
                </svg>
              </div>
              <span className="text-xl font-medium tracking-tight">Hearth & Air Co.</span>
            </div>
            <p className="text-[#A7B2BB] text-[14px] leading-relaxed max-w-[280px]">
              Ashford's trusted neighborhood heating and cooling experts. Honest work, fair prices.
            </p>
          </div>

          {/* Col 2 */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-white font-medium mb-4 text-[15px]">Services</h4>
              <ul className="space-y-3">
                <li><Link href="/service/furnace-repair" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Heating</Link></li>
                <li><Link href="/service/ac-repair" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Cooling</Link></li>
                <li><Link href="/service/air-quality" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Air Quality</Link></li>
                <li><Link href="/service/commercial-hvac" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Commercial</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-medium mb-4 text-[15px]">Company</h4>
              <ul className="space-y-3">
                <li><Link href="/about" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Service Areas</Link></li>
                <li><Link href="#" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Financing</Link></li>
                <li><Link href="/contact" className="text-[#A7B2BB] hover:text-[#2E9FE0] text-[14px] transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-medium mb-4 text-[15px]">Contact Us</h4>
            <ul className="space-y-3 text-[14px] text-[#A7B2BB]">
              <li><a href="tel:6145550142" className="hover:text-[#2E9FE0] transition-colors">(614) 555-0142</a></li>
              <li>142 Industrial Pkwy, Ashford, OH</li>
              <li>Open 24/7 for Emergencies</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#5C6B77] text-[13px]">
            &copy; {new Date().getFullYear()} Hearth & Air Co. All rights reserved.
          </p>
          <p className="text-[#5C6B77] text-[13px]">
            Licensed, Bonded & Insured · OH License #HVAC48291
          </p>
        </div>
      </div>
    </footer>
  );
}
