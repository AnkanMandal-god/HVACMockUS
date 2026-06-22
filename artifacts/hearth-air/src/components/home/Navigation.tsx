import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Phone, MapPin, Menu, X, ChevronDown, Flame, Fan, Shield, Wrench, Thermometer, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DEEP_BLUE = "#2E9FE0";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  const services = [
    {
      name: "Heating",
      items: [
        { name: "Furnace Repair", desc: "Fast fixes when the heat goes out.", icon: Flame, link: "/service/furnace-repair" },
        { name: "Heat Pump Repair", desc: "Energy-efficient systems for your home.", icon: Zap, link: "/service/heat-pump-repair" },
      ]
    },
    {
      name: "Cooling",
      items: [
        { name: "AC Repair", desc: "Emergency service to beat the heat.", icon: Fan, link: "/service/ac-repair" },
        { name: "New Systems", desc: "Modern cooling solutions installed right.", icon: Shield, link: "/service/ac-repair" },
      ]
    },
    {
      name: "Commercial",
      items: [
        { name: "Commercial HVAC", desc: "Reliable climate control for business.", icon: Wrench, link: "/service/commercial-hvac" },
      ]
    }
  ];

  return (
    <div className="w-full relative z-50">
      {/* Utility Bar */}
      <div className="bg-[#1A2733] text-white py-2 px-4 sm:px-6 flex justify-between items-center text-[13px]">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
          <a href="tel:6145550142" className="flex items-center gap-1.5 hover:underline group">
            <Phone className="w-3.5 h-3.5" />
            <span>(614) 555-0142</span>
          </a>
          <span className="hidden sm:inline opacity-50">·</span>
          <span className="hidden sm:inline font-medium">24/7 Emergency Service</span>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-[#A7B2BB]">
          <MapPin className="w-3.5 h-3.5" />
          <span>Ashford, OH & surrounding areas</span>
        </div>
      </div>

      {/* Main Nav — sticky so it stays visible on scroll */}
      <header
        className={`transition-shadow duration-300 sticky top-0 z-50 ${scrolled ? "shadow-lg" : ""}`}
        style={{ background: DEEP_BLUE }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[64px] md:h-[76px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="text-[#FF7A3D]">
              <Flame className="w-6 h-6 fill-current" />
            </div>
            <span className="text-white text-lg md:text-[20px] font-bold tracking-tight">Hearth & Air Co.</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {services.map((category) => (
              <div
                key={category.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(category.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="nav-link flex items-center gap-1 text-[15px] font-semibold text-white px-3 py-1.5 rounded-full transition-all duration-200">
                  {category.name}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === category.name ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeDropdown === category.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 pt-2 w-[480px]"
                    >
                      <div className="bg-white rounded-xl shadow-lg border border-[#E5E9EC] p-3 grid grid-cols-2 gap-2">
                        {category.items.map((item) => (
                          <Link key={item.name} href={item.link} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#DDF0FA] group transition-colors">
                            <div className="mt-0.5 text-[#2E9FE0]">
                              <item.icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-[#1A2733] font-semibold text-[15px]">{item.name}</div>
                              <div className="text-[#5C6B77] text-[13px] leading-tight mt-1">{item.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Link href="/service/air-quality" className="nav-link text-[15px] font-semibold text-white px-3 py-1.5 rounded-full transition-all duration-200">Air Quality</Link>
            <Link href="/about" className="nav-link text-[15px] font-semibold text-white px-3 py-1.5 rounded-full transition-all duration-200">About</Link>
          </nav>

          <div className="hidden lg:block">
            <Link href="/contact" className="bg-[#FF7A3D] text-white px-6 py-2.5 rounded-lg font-bold text-[16px] hover:bg-opacity-90 transition-colors shadow-md border-2 border-[#FF7A3D]/0 hover:border-white/20">
              Schedule Service
            </Link>
          </div>

          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <style dangerouslySetInnerHTML={{__html: `
        .nav-link {
          position: relative;
          text-decoration: none;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 12px;
          right: 12px;
          height: 2px;
          background: #FF7A3D;
          border-radius: 2px;
          transform: scaleX(0);
          transition: transform 0.2s ease, opacity 0.2s ease;
          opacity: 0;
        }
        .nav-link:hover {
          color: #FF7A3D !important;
        }
        .nav-link:hover::after {
          transform: scaleX(1);
          opacity: 1;
        }
      `}} />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/40 z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl z-[70] lg:hidden flex flex-col"
            >
              <div className="p-4 border-b border-[#E5E9EC] flex items-center justify-between">
                <span className="font-bold text-lg text-[#1A2733]">Menu</span>
                <button onClick={closeMenu} className="p-2 -mr-2 text-[#5C6B77]">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                <a href="tel:6145550142" className="flex items-center justify-center gap-2 w-full bg-[#FF7A3D] text-white py-3 rounded-lg font-bold mb-6">
                  <Phone className="w-4 h-4" />
                  Call (614) 555-0142
                </a>
                <div className="space-y-1">
                  {services.map(category => (
                    <div key={category.name} className="py-2 border-b border-[#E5E9EC] last:border-0">
                      <div className="font-bold text-[#1A2733] mb-2">{category.name}</div>
                      <div className="space-y-2 pl-3 border-l-2 border-[#DDF0FA]">
                        {category.items.map(item => (
                          <Link key={item.name} href={item.link} className="block text-[#42505C] py-1 text-[15px] font-medium" onClick={closeMenu}>
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Link href="/service/air-quality" className="block py-3 font-bold text-[#1A2733] border-b border-[#E5E9EC]" onClick={closeMenu}>Air Quality</Link>
                  <Link href="/about" className="block py-3 font-bold text-[#1A2733]" onClick={closeMenu}>About</Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
