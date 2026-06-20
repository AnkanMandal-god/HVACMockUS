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
              <svg viewBox="0 0 400 300" className="w-[80%] h-[80%] text-[#DDF0FA] drop-shadow-sm">
                <path d="M50 150 Q100 50, 200 80 T350 120 Q380 200, 300 250 T100 280 Z" fill="currentColor" stroke="#2E9FE0" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              
              {/* Ashford Pin */}
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute top-[45%] left-[45%] flex flex-col items-center justify-center"
              >
                <div className="absolute w-16 h-16 bg-[#2E9FE0] rounded-full opacity-20 animate-ping" />
                <div className="absolute w-8 h-8 bg-[#2E9FE0] rounded-full opacity-30" />
                <MapPin className="w-8 h-8 text-[#FF7A3D] fill-[#FF7A3D] relative z-10" />
                <span className="font-bold text-[#1A2733] mt-1 text-sm bg-white/90 px-2 py-0.5 rounded shadow-sm">Ashford</span>
              </motion.div>

              {/* Smaller surrounding pins */}
              {[
                { top: "30%", left: "35%" },
                { top: "25%", left: "60%" },
                { top: "60%", left: "65%" },
                { top: "70%", left: "30%" },
                { top: "50%", left: "20%" },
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

            <button className="border-2 border-[#E5E9EC] text-[#1A2733] font-medium px-6 py-2.5 rounded-lg hover:border-[#1A2733] hover:bg-[#FAFBFC] transition-colors text-[15px]">
              Don't see your area? Ask us →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
