import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggle = (idx: number) => {
    if (openItems.includes(idx)) {
      setOpenItems(openItems.filter((i) => i !== idx));
    } else {
      setOpenItems([...openItems, idx]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl border border-[#E5E9EC] overflow-hidden"
    >
      {items.map((faq, i) => (
        <div key={i} className="border-b border-[#E5E9EC] last:border-0">
          <button
            onClick={() => toggle(i)}
            data-testid={`faq-toggle-${i}`}
            className="w-full text-left py-5 px-6 flex justify-between items-center hover:bg-[#FAFBFC] transition-colors group"
          >
            <span className="text-[16px] sm:text-[17px] font-medium text-[#1A2733] pr-8">
              {faq.q}
            </span>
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
  );
}
