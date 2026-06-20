import React from "react";
import { ShieldCheck, Award, Clock, Banknote, Star } from "lucide-react";

export function TrustStrip() {
  const items = [
    { icon: ShieldCheck, label: "Licensed & Insured" },
    { icon: Award, label: "BBB Accredited" },
    { icon: Clock, label: "24/7 Emergency" },
    { icon: Banknote, label: "Financing Available" },
    { icon: Star, label: "500+ 5-Star Reviews" },
  ];

  return (
    <div className="w-full bg-[#DDF0FA] py-5 sm:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap justify-center sm:justify-between items-center gap-x-6 gap-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-[#185FA5]">
              <item.icon className="w-5 h-5" />
              <span className="text-[13px] sm:text-[14px] font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
