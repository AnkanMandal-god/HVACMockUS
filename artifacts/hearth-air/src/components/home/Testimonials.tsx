import React from "react";
import { Star } from "lucide-react";

export function Testimonials() {
  const reviews = [
    {
      name: "Sarah M.",
      service: "Furnace Repair, Jan 2025",
      text: "Woke up to a freezing house on a Sunday. Called Hearth & Air and they were here in two hours. The technician was polite, explained the issue clearly without trying to upsell me, and had it running quickly. True lifesavers."
    },
    {
      name: "David K.",
      service: "AC Tune-up, May 2024",
      text: "Been using them for annual maintenance for 5 years. Always on time, always thorough."
    },
    {
      name: "Lisa R.",
      service: "New System Install, Aug 2024",
      text: "The installation crew left the area cleaner than they found it. System works perfectly."
    },
    {
      name: "James T.",
      service: "Emergency AC Repair, Jul 2024",
      text: "Honest pricing and fast service. Didn't charge overtime for a weekend call."
    }
  ];

  return (
    <section id="testimonials" className="bg-[#DDF0FA] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1A2733] mb-4">
            Don't just take our word for it.
          </h2>
          <p className="text-[17px] text-[#5C6B77] max-w-2xl">
            500+ homeowners and businesses across Ashford trust us with their comfort. Here's what a few of them have to say.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Featured Review */}
          <div className="w-full lg:w-1/3 bg-white p-8 rounded-2xl shadow-lg border border-[#E5E9EC]/50 hover:-translate-y-1 transition-transform duration-300">
            <div className="flex text-[#F59E0B] mb-6">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <p className="text-[17px] text-[#1A2733] leading-relaxed mb-8 font-medium">
              "We got three quotes for a new AC and furnace. Hearth & Air wasn't just the best price, they were the only ones who actually measured our ductwork instead of just quoting the same size unit we had. The installation was flawless. Marcus and his team are the real deal."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#2E9FE0]/10 text-[#185FA5] rounded-full flex items-center justify-center font-bold text-lg">
                MT
              </div>
              <div>
                <div className="font-bold text-[#1A2733]">Marcus T.</div>
                <div className="text-[13px] text-[#5C6B77]">Full System Install, Sep 2024 · Google</div>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="w-full lg:w-2/3 flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 hide-scrollbar">
            {reviews.map((rev, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[340px] bg-white p-6 rounded-2xl shadow-sm border border-[#E5E9EC] snap-center hover:-translate-y-1 transition-transform duration-300 flex flex-col">
                <div className="flex text-[#F59E0B] mb-4">
                  {[1,2,3,4,5].map(j => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-[15px] text-[#42505C] leading-relaxed mb-6 flex-1">
                  "{rev.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FAFBFC] text-[#5C6B77] border border-[#E5E9EC] rounded-full flex items-center justify-center font-bold text-sm">
                    {rev.name.split(' ')[0][0]}{rev.name.split(' ')[1][0]}
                  </div>
                  <div>
                    <div className="font-bold text-[#1A2733] text-[14px]">{rev.name}</div>
                    <div className="text-[12px] text-[#A7B2BB]">{rev.service}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  );
}
