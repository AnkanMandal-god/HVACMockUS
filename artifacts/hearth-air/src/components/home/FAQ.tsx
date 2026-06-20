import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    q: "What HVAC services do you offer in Ashford?",
    a: "We offer complete residential and commercial HVAC services, including AC repair and installation, furnace repair and replacement, heat pump servicing, indoor air quality solutions (purifiers, humidifiers), ductwork, and preventative maintenance."
  },
  {
    q: "Do you offer 24/7 emergency repair?",
    a: "Yes. Heating and cooling emergencies don't stick to business hours. If your AC dies on a 90-degree weekend or your furnace goes out in a blizzard, call us anytime. A real person will answer and we'll dispatch a technician."
  },
  {
    q: "How much does a typical repair or installation cost?",
    a: "We use flat-rate, upfront pricing. After inspecting your system, we give you a firm quote for the exact cost of the repair before doing any work. No hourly surprises. System installations vary widely by home size and efficiency needs, so we provide free in-home estimates."
  },
  {
    q: "What areas do you serve?",
    a: "We are based in Ashford and proudly serve a 30-mile radius, including Grove City, Dublin, Westerville, Worthington, Powell, Pickerington, and surrounding communities."
  },
  {
    q: "Do you offer financing?",
    a: "Yes. We partner with trusted lenders to offer flexible financing options for new system installations, subject to approved credit. This includes options like 0% APR for qualified buyers so you don't have to put off essential comfort."
  },
  {
    q: "How do I know if I need a repair or a full replacement?",
    a: "Generally, if your system is over 10-15 years old and the repair cost is more than a third of the cost of a new system, replacement is often the wiser investment. We will always give you honest advice and present both options when viable."
  },
  {
    q: "Are your technicians licensed and insured?",
    a: "Absolutely. Hearth & Air Co. is fully licensed, bonded, and insured in the state of Ohio. All our technicians undergo rigorous background checks, drug testing, and continuous factory training."
  },
  {
    q: "Do you offer maintenance plans?",
    a: "Yes. Our preventative maintenance club includes spring AC and fall furnace tune-ups, priority scheduling, and discounts on repairs. Regular maintenance extends system life and keeps warranties valid."
  }
];

export function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggle = (idx: number) => {
    if (openItems.includes(idx)) {
      setOpenItems(openItems.filter(i => i !== idx));
    } else {
      setOpenItems([...openItems, idx]);
    }
  };

  return (
    <section className="bg-[#FAFBFC] py-20 md:py-28">
      <div className="max-w-[760px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1A2733] mb-4">
            Questions? We've got answers.
          </h2>
          <p className="text-[17px] text-[#5C6B77]">
            Still not sure? Call us — a real person picks up, every time.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl border border-[#E5E9EC] overflow-hidden"
        >
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#E5E9EC] last:border-0">
              <button 
                onClick={() => toggle(i)}
                className="w-full text-left py-5 px-6 flex justify-between items-center hover:bg-[#FAFBFC] transition-colors group"
              >
                <span className="text-[16px] sm:text-[17px] font-medium text-[#1A2733] pr-8">{faq.q}</span>
                <div className="text-[#2E9FE0] flex-shrink-0">
                  <motion.div
                    animate={{ rotate: openItems.includes(i) ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Plus className="w-5 h-5" />
                  </motion.div>
                </div>
              </button>
              <AnimatePresence>
                {openItems.includes(i) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-6 pt-1 text-[15px] text-[#5C6B77] leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
