import React from "react";
import { Phone, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import heroImage from "@/assets/hero-tech.png";

export function Hero() {
  return (
    <section
      className="pt-12 pb-16 md:pt-20 md:pb-20 overflow-hidden relative"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "#FAFBFC",
      }}
    >
      {/* Diagonal gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(135deg,
              rgba(46,159,224,0.38) 0%,
              rgba(46,159,224,0.18) 28%,
              transparent 52%,
              rgba(255,122,61,0.15) 72%,
              rgba(255,122,61,0.30) 100%
            )
          `,
        }}
      />

      {/* Large soft blue blob — top-left */}
      <div
        className="absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(46,159,224,0.28) 0%, rgba(46,159,224,0.10) 45%, transparent 70%)",
        }}
      />

      {/* Large soft orange blob — bottom-right */}
      <div
        className="absolute -bottom-24 -right-24 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,122,61,0.22) 0%, rgba(255,122,61,0.08) 45%, transparent 70%)",
        }}
      />

      {/* Diagonal accent stripe */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          style={{
            position: "absolute",
            top: "-20%",
            right: "-5%",
            width: "55%",
            height: "140%",
            background: "linear-gradient(135deg, rgba(46,159,224,0.14) 0%, rgba(221,240,250,0.32) 50%, transparent 100%)",
            transform: "rotate(-8deg)",
            transformOrigin: "top right",
            borderRadius: "60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          <div className="w-full lg:w-[55%] flex flex-col items-start text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-[#DDF0FA] text-[#185FA5] px-4 py-1.5 rounded-full text-[13px] font-semibold mb-5 shadow-sm"
            >
              <span>Family-owned</span>
              <span className="opacity-50">·</span>
              <span>Serving Ashford since 2008</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="text-[28px] sm:text-4xl lg:text-[54px] font-bold text-[#1A2733] leading-[1.08] mb-5 tracking-tight"
            >
              Comfort, the way home should feel.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="text-[#42505C] text-[18px] sm:text-[20px] leading-relaxed max-w-[480px] mb-7 font-medium"
            >
              Residential and commercial heating, cooling, and air quality — fast, honest, local.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-center gap-4 mb-7 w-full sm:w-auto"
            >
              <Link href="/contact" className="w-full sm:w-auto bg-[#FF7A3D] text-white px-9 py-4 rounded-lg font-bold text-[16px] hover:bg-opacity-90 transition-colors shadow-md">
                Schedule Service
              </Link>
              <a href="tel:6145550142" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-[16px] text-[#1A2733] border-2 border-[#1A2733]/20 hover:bg-[#1A2733]/5 hover:border-[#1A2733]/40 transition-colors">
                <Phone className="w-4 h-4" />
                <span>(614) 555-0142</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.32 }}
              className="flex items-center gap-3"
            >
              <div className="flex text-[#FF7A3D]">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-[14px] text-[#42505C] font-medium">4.9 from 500+ reviews</span>
            </motion.div>
          </div>

          <div className="w-full lg:w-[45%] relative mt-6 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto w-full max-w-[460px]"
            >
              {/* Background color block */}
              <div
                className="absolute inset-0 bg-[#2E9FE0] translate-y-3 translate-x-3 sm:translate-y-4 sm:translate-x-4"
                style={{ clipPath: 'polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)' }}
              />

              {/* Image */}
              <div
                className="relative aspect-[3/4] w-full bg-gray-200"
                style={{ clipPath: 'polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)' }}
              >
                <img
                  src={heroImage}
                  alt="Professional HVAC technician"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating "18 Years" Badge */}
              <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white shadow-xl rounded-xl p-4 sm:p-5 flex items-center gap-4 z-20 border border-[#E5E9EC]">
                <div className="text-[52px] sm:text-[60px] font-bold leading-none tracking-tighter" style={{ color: "#FF7A3D" }}>18</div>
                <div className="text-[13px] sm:text-[14px] font-bold leading-tight max-w-[80px]" style={{ color: "#FF7A3D" }}>
                  Years in business
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
