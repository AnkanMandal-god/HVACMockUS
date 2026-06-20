import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Fan, Wind, Building2, Wrench, Thermometer, Droplets, Settings, ShieldAlert, Zap, Calendar, Search, Banknote } from "lucide-react";
import heatingImg from "@/assets/heating.png";
import coolingImg from "@/assets/cooling.png";
import aqImg from "@/assets/air-quality.png";
import commercialImg from "@/assets/commercial.png";

const primaryServices = [
  {
    title: "Heating",
    desc: "Stay warm with high-efficiency furnaces and heat pumps.",
    tags: "Furnace repair · Installation · Heat pumps · Maintenance",
    img: heatingImg,
    icon: Flame,
    color: "#FF7A3D",
    link: "/service/furnace-repair"
  },
  {
    title: "Cooling",
    desc: "Reliable AC services to keep your home perfectly chilled.",
    tags: "AC repair · New systems · Ductless mini-splits",
    img: coolingImg,
    icon: Fan,
    color: "#2E9FE0",
    link: "/service/ac-repair"
  },
  {
    title: "Air Quality",
    desc: "Breathe easier with advanced filtration and ventilation.",
    tags: "Humidifiers · Air purifiers · Duct cleaning",
    img: aqImg,
    icon: Wind,
    color: "#185FA5",
    link: "/service/air-quality"
  },
  {
    title: "Commercial",
    desc: "Scale your climate control with rooftop units and maintenance.",
    tags: "Rooftop units · Preventative maintenance · Server rooms",
    img: commercialImg,
    icon: Building2,
    color: "#5C6B77",
    link: "/service/commercial-hvac"
  }
];

const secondaryServices = [
  { name: "Emergency repair", icon: ShieldAlert },
  { name: "Maintenance plans", icon: Calendar },
  { name: "Smart thermostats", icon: Thermometer },
  { name: "Indoor air quality", icon: Search },
  { name: "Ductwork & sealing", icon: Wind },
  { name: "New construction", icon: Building2 },
  { name: "Heat pump installs", icon: Zap },
  { name: "Water heaters", icon: Droplets },
  { name: "Zoning systems", icon: Settings },
  { name: "Energy audits", icon: Search },
  { name: "Financing", icon: Banknote },
  { name: "Seasonal tune-ups", icon: Wrench },
];

export function Services() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <div className="text-[#2E9FE0] font-semibold text-[14px] uppercase tracking-wider mb-3">Our services</div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1A2733] mb-4 leading-tight">
            Everything your home — or business — needs to breathe easy.
          </h2>
          <p className="text-[17px] text-[#5C6B77]">
            From emergency repairs to full system installs, we cover heating, cooling, air quality, and everything in between.
          </p>
        </div>

        {/* Tier 1 Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {primaryServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group rounded-2xl border border-[#E5E9EC] overflow-hidden bg-white hover:border-[#2E9FE0]/40 transition-colors duration-300 hover:shadow-lg flex flex-col"
            >
              <div className="w-full aspect-[16/9] overflow-hidden bg-gray-100 relative">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
                  <service.icon className="w-5 h-5" style={{ color: service.color }} />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-[20px] font-bold text-[#1A2733] mb-2">{service.title}</h3>
                <p className="text-[#5C6B77] text-[15px] mb-4 flex-1">{service.desc}</p>
                <div className="text-[13px] text-[#A7B2BB] mb-5">{service.tags}</div>
                <Link href={service.link} className="inline-flex items-center gap-1.5 text-[#FF7A3D] font-medium text-[15px] group/link">
                  Explore {service.title.toLowerCase()}
                  <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tier 2 Services */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {secondaryServices.map((service, i) => (
            <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-[#E5E9EC] hover:bg-[#DDF0FA] hover:border-[#DDF0FA] transition-colors group cursor-default">
              <div className="text-[#2E9FE0] group-hover:text-[#FF7A3D] transition-colors">
                <service.icon className="w-5 h-5" />
              </div>
              <span className="text-[#1A2733] font-medium text-[14px]">{service.name}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
