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
    <div className="w-full bg-[#DDF0FA] py-5 sm:py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap justify-center sm:justify-between items-stretch gap-x-0 gap-y-4">
          {items.map((item, i) => (
            <React.Fragment key={i}>
              <div
                className="flex flex-col items-center gap-2 px-5 py-2 cursor-default group transition-all duration-200 hover:scale-105"
                style={{ minWidth: 90 }}
              >
                <item.icon
                  className="w-7 h-7 sm:w-8 sm:h-8 text-[#185FA5] group-hover:text-[#FF7A3D] transition-colors duration-200"
                />
                <span className="text-[13px] sm:text-[14px] font-semibold text-[#185FA5] group-hover:text-[#1A2733] transition-colors duration-200 text-center leading-tight">
                  {item.label}
                </span>
              </div>
              {i < items.length - 1 && (
                <div className="hidden sm:block self-stretch w-px bg-[#2E9FE0]/25 my-1" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
