import React from "react";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function ServiceArea() {
  const towns = [
    "Ashford", "Grove City", "Hilliard", "Dublin", "Westerville", "Worthington",
    "Powell", "Lewis Center", "Pickerington", "Gahanna", "New Albany", "Reynoldsburg",
    "Pataskala", "Sunbury", "Delaware", "Marysville", "Plain City", "London"
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-t border-[#E5E9EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1A2733] mb-4">
            Proudly serving Ashford and the surrounding area.
          </h2>
          <p className="text-[17px] text-[#5C6B77] max-w-2xl">
            If you're nearby and need heating, cooling, or air quality service, we're already on our way.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

          <div className="w-full lg:w-[55%] relative">
            <div className="w-full aspect-[4/3] bg-[#DDF0FA]/50 rounded-3xl border-2 border-[#2E9FE0]/20 flex items-center justify-center relative overflow-hidden">

              {/* Stylized illustrated map background */}
              <svg viewBox="0 0 500 375" className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Background fill */}
                <rect width="500" height="375" fill="#EBF6FD" />

                {/* Grid lines - streets */}
                {[50,100,150,200,250,300,350,400,450].map(x => (
                  <line key={`vl-${x}`} x1={x} y1="0" x2={x} y2="375" stroke="#C5E4F5" strokeWidth="1" />
                ))}
                {[37,75,112,150,187,225,262,300,337].map(y => (
                  <line key={`hl-${y}`} x1="0" y1={y} x2="500" y2={y} stroke="#C5E4F5" strokeWidth="1" />
                ))}

                {/* Major roads */}
                <path d="M0 187 Q125 175, 250 187 T500 187" fill="none" stroke="#A8D8F0" strokeWidth="4" strokeLinecap="round"/>
                <path d="M250 0 Q262 93, 250 187 T250 375" fill="none" stroke="#A8D8F0" strokeWidth="4" strokeLinecap="round"/>
                <path d="M0 112 Q100 130, 250 120 T500 112" fill="none" stroke="#BDE5F7" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M0 262 Q125 275, 250 262 T500 262" fill="none" stroke="#BDE5F7" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M125 0 Q137 93, 125 187 T125 375" fill="none" stroke="#BDE5F7" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M375 0 Q362 93, 375 187 T375 375" fill="none" stroke="#BDE5F7" strokeWidth="2.5" strokeLinecap="round"/>

                {/* Diagonal highway */}
                <path d="M0 0 Q125 150, 250 187 T500 375" fill="none" stroke="#93CFEC" strokeWidth="5" strokeLinecap="round" strokeDasharray="12 4"/>
                <path d="M500 0 Q375 150, 250 187 T0 375" fill="none" stroke="#93CFEC" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 4"/>

                {/* City blocks / buildings */}
                {[
                  [60,50,30,20],[110,50,20,20],[170,50,35,20],[230,50,25,20],[280,50,30,20],[340,50,20,20],[390,50,30,20],
                  [60,90,20,15],[100,90,30,15],[165,90,25,15],[300,90,30,15],[360,90,20,15],[400,90,25,15],
                  [60,210,30,18],[105,210,20,18],[165,210,28,18],[300,210,25,18],[355,210,30,18],[400,210,20,18],
                  [60,280,25,18],[100,280,30,18],[165,280,22,18],[305,280,28,18],[360,280,22,18],[395,280,30,18],
                  [60,320,30,18],[110,320,20,18],[170,320,25,18],[305,320,30,18],[360,320,20,18],[400,320,25,18],
                ].map(([x,y,w,h],i) => (
                  <rect key={`b-${i}`} x={x} y={y} width={w} height={h} rx="3" fill="#C5E4F5" stroke="#A8D8F0" strokeWidth="1" />
                ))}

                {/* Park/green area */}
                <ellipse cx="250" cy="300" rx="35" ry="22" fill="#B8E8D4" stroke="#7DCBAD" strokeWidth="1.5" />
                <ellipse cx="100" cy="150" rx="25" ry="18" fill="#B8E8D4" stroke="#7DCBAD" strokeWidth="1.5" />

                {/* River/creek */}
                <path d="M0 340 Q80 325, 160 335 T320 320 T500 330" fill="none" stroke="#7EC8E8" strokeWidth="6" strokeLinecap="round" opacity="0.6"/>

                {/* Service radius circle */}
                <circle cx="250" cy="187" r="130" fill="none" stroke="#2E9FE0" strokeWidth="2" strokeDasharray="8 5" opacity="0.4"/>
                <circle cx="250" cy="187" r="130" fill="#2E9FE0" opacity="0.04"/>
              </svg>

              {/* Ashford center pin */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute flex flex-col items-center"
                style={{ top: "46%", left: "47%" }}
              >
                <div className="absolute w-16 h-16 bg-[#2E9FE0] rounded-full opacity-20 animate-ping" />
                <div className="absolute w-8 h-8 bg-[#2E9FE0] rounded-full opacity-30" />
                <MapPin className="w-8 h-8 text-[#FF7A3D] fill-[#FF7A3D] relative z-10" />
                <span className="font-bold text-[#1A2733] mt-1 text-sm bg-white/90 px-2 py-0.5 rounded shadow-sm">Ashford</span>
              </motion.div>

              {/* Surrounding pins */}
              {[
                { top: "28%", left: "33%" },
                { top: "22%", left: "58%" },
                { top: "58%", left: "65%" },
                { top: "68%", left: "28%" },
                { top: "48%", left: "18%" },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.06), type: "spring" }}
                  className="absolute text-[#1A2733]"
                  style={pos}
                >
                  <MapPin className="w-4 h-4 fill-current" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-[45%]">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-y-4 gap-x-6 mb-8"
            >
              {towns.map(town => (
                <div key={town} className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#2E9FE0] flex-shrink-0" />
                  <span className="text-[15px] text-[#42505C]">{town}</span>
                </div>
              ))}
            </motion.div>

            <button className="bg-[#FF7A3D] text-white font-medium px-6 py-2.5 rounded-lg hover:bg-opacity-90 transition-colors text-[15px] shadow-sm">
              Don't see your area? Ask us →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
