import React from "react";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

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
            <div className="w-full aspect-[4/3] rounded-3xl relative overflow-hidden shadow-md border border-[#C5E4F5]" style={{ background: "#E8F5FD" }}>

              {/* Illustrated map SVG */}
              <svg viewBox="0 0 500 375" className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Sky/water background tint */}
                <rect width="500" height="375" fill="#EBF6FD" />

                {/* Subtle grid — city blocks base */}
                {[62,125,187,250,312,375,437].map(x => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="375" stroke="#D0EAF8" strokeWidth="1" />
                ))}
                {[46,93,140,187,234,281,328].map(y => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="500" y2={y} stroke="#D0EAF8" strokeWidth="1" />
                ))}

                {/* River */}
                <path d="M0 320 Q60 305, 130 318 T260 305 T400 315 T500 308" fill="none" stroke="#7EC8E8" strokeWidth="9" strokeLinecap="round" opacity="0.55"/>
                <path d="M0 320 Q60 305, 130 318 T260 305 T400 315 T500 308" fill="none" stroke="#A8DDF5" strokeWidth="5" strokeLinecap="round" opacity="0.5"/>

                {/* Major roads */}
                <path d="M0 187 Q120 178, 250 187 T500 182" fill="none" stroke="#B0D8EF" strokeWidth="5" strokeLinecap="round"/>
                <path d="M250 0 Q258 95, 250 187 T244 375" fill="none" stroke="#B0D8EF" strokeWidth="5" strokeLinecap="round"/>
                {/* Highway diagonal */}
                <path d="M30 0 Q140 140, 250 187 T460 375" fill="none" stroke="#93CFEC" strokeWidth="4" strokeLinecap="round" strokeDasharray="14 5"/>
                <path d="M470 0 Q370 140, 250 187 T40 375" fill="none" stroke="#93CFEC" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 5"/>
                {/* Secondary roads */}
                <path d="M0 93 Q125 105, 250 93 T500 98" fill="none" stroke="#C5E4F5" strokeWidth="2" strokeLinecap="round"/>
                <path d="M0 281 Q125 268, 250 278 T500 271" fill="none" stroke="#C5E4F5" strokeWidth="2" strokeLinecap="round"/>
                <path d="M125 0 Q118 93, 125 187 T130 375" fill="none" stroke="#C5E4F5" strokeWidth="2" strokeLinecap="round"/>
                <path d="M375 0 Q382 93, 375 187 T370 375" fill="none" stroke="#C5E4F5" strokeWidth="2" strokeLinecap="round"/>

                {/* City blocks */}
                {[
                  [20,20,38,22],[72,20,32,22],[120,20,42,22],[200,20,30,22],[255,20,38,22],[320,20,32,22],[380,20,40,22],[440,20,38,22],
                  [20,60,28,18],[65,60,36,18],[130,60,30,18],[195,60,38,18],[258,60,28,18],[310,60,40,18],[375,60,28,18],[422,60,35,18],
                  [20,110,38,18],[72,110,28,18],[195,110,38,18],[260,110,28,18],[320,110,36,18],[380,110,28,18],[430,110,38,18],
                  [20,230,36,18],[70,230,28,18],[130,230,38,18],[200,230,28,18],[260,230,38,18],[320,230,28,18],[380,230,36,18],[430,230,28,18],
                  [20,270,28,18],[75,270,38,18],[200,270,36,18],[260,270,28,18],[325,270,38,18],[385,270,28,18],[438,270,36,18],
                ].map(([x,y,w,h],i) => (
                  <rect key={`blk-${i}`} x={x} y={y} width={w} height={h} rx="4" fill="#C5E4F5" stroke="#A8D8F0" strokeWidth="1"/>
                ))}

                {/* Parks */}
                <ellipse cx="155" cy="155" rx="28" ry="20" fill="#B3E5CC" stroke="#7DCBAD" strokeWidth="1.5"/>
                <ellipse cx="355" cy="250" rx="22" ry="16" fill="#B3E5CC" stroke="#7DCBAD" strokeWidth="1.5"/>
                <ellipse cx="90" cy="250" rx="18" ry="14" fill="#B3E5CC" stroke="#7DCBAD" strokeWidth="1.5"/>
                <ellipse cx="430" cy="155" rx="24" ry="16" fill="#B3E5CC" stroke="#7DCBAD" strokeWidth="1.5"/>

                {/* Service radius ring */}
                <circle cx="250" cy="187" r="140" fill="#2E9FE0" fillOpacity="0.04" stroke="#2E9FE0" strokeWidth="1.5" strokeDasharray="10 6"/>
                {/* Outer soft glow */}
                <circle cx="250" cy="187" r="140" fill="none" stroke="#2E9FE0" strokeWidth="8" strokeOpacity="0.05"/>

                {/* Road labels */}
                <text x="265" y="183" fill="#93CFEC" fontSize="9" fontFamily="sans-serif" opacity="0.8">Main St</text>
                <text x="252" y="100" fill="#93CFEC" fontSize="9" fontFamily="sans-serif" opacity="0.8">Central Ave</text>
              </svg>

              {/* Ashford center pin */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute flex flex-col items-center"
                style={{ top: "43%", left: "46%" }}
              >
                <div className="absolute w-14 h-14 bg-[#2E9FE0] rounded-full opacity-15 animate-ping" />
                <div className="absolute w-7 h-7 bg-[#2E9FE0] rounded-full opacity-25" />
                <MapPin className="w-9 h-9 text-[#FF7A3D] fill-[#FF7A3D] relative z-10 drop-shadow-md" />
                <span className="font-bold text-[#1A2733] mt-1 text-[13px] bg-white/95 px-2.5 py-0.5 rounded-lg shadow-md">Ashford</span>
              </motion.div>

              {/* Surrounding pins */}
              {[
                { top: "26%", left: "32%", label: "Hilliard" },
                { top: "20%", left: "58%", label: "Dublin" },
                { top: "60%", left: "68%", label: "Pickerington" },
                { top: "66%", left: "26%", label: "Grove City" },
                { top: "46%", left: "16%", label: "Marysville" },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.07), type: "spring" }}
                  className="absolute flex flex-col items-center"
                  style={{ top: pos.top, left: pos.left }}
                >
                  <MapPin className="w-5 h-5 text-[#185FA5] fill-[#185FA5] drop-shadow-sm" />
                  <span className="text-[10px] font-semibold text-[#1A2733] bg-white/80 px-1.5 py-0.5 rounded mt-0.5 shadow-sm">{pos.label}</span>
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

            <Link href="/contact" className="inline-block bg-[#FF7A3D] text-white font-medium px-6 py-2.5 rounded-lg hover:bg-opacity-90 transition-colors text-[15px] shadow-sm">
              Don't see your area? Ask us →
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
