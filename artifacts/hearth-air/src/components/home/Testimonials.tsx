import React, { useState, useRef } from "react";
import { Star, X } from "lucide-react";

const allReviews = [
  {
    name: "Marcus T.",
    initials: "MT",
    service: "Full System Install, Sep 2024",
    text: "Hearth & Air wasn't just the best price — they were the only ones who actually measured our ductwork. The installation was flawless. Marcus and his team are the real deal.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    initials: "SM",
    service: "Furnace Repair, Jan 2025",
    text: "Called at 6am on a Sunday. They were here in two hours. Technician explained the issue clearly without trying to upsell. True lifesavers.",
    rating: 5,
  },
  {
    name: "David K.",
    initials: "DK",
    service: "AC Tune-up, May 2024",
    text: "Been using them for annual maintenance for 5 years. Always on time, always thorough. Wouldn't use anyone else.",
    rating: 5,
  },
  {
    name: "Lisa R.",
    initials: "LR",
    service: "New System Install, Aug 2024",
    text: "The installation crew left the area cleaner than they found it. System works perfectly and our energy bill dropped by 20%.",
    rating: 5,
  },
  {
    name: "James T.",
    initials: "JT",
    service: "Emergency AC Repair, Jul 2024",
    text: "Honest pricing and fast service. Didn't charge overtime for a weekend call. Exactly what you want from a local company.",
    rating: 5,
  },
  {
    name: "Rachel P.",
    initials: "RP",
    service: "Heat Pump Install, Mar 2025",
    text: "From quote to install in 3 days. The team was professional, clean, and explained everything. Highly recommend.",
    rating: 5,
  },
  {
    name: "Tom W.",
    initials: "TW",
    service: "Commercial HVAC, Feb 2025",
    text: "Upgraded our entire office system. Zero downtime, great communication, and the new system runs quietly. Very happy.",
    rating: 5,
  },
];

const serviceTypes = [
  "Furnace Repair", "AC Repair", "Heat Pump Repair", "New System Install",
  "Maintenance / Tune-up", "Air Quality", "Commercial HVAC", "Other",
];

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="transition-transform duration-100 hover:scale-110 focus:outline-none"
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(star)}
        >
          <Star
            className="w-8 h-8"
            style={{
              fill: star <= (hover || value) ? "#F59E0B" : "none",
              color: star <= (hover || value) ? "#F59E0B" : "#D1D5DB",
            }}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [serviceType, setServiceType] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canNext = () => {
    if (step === 1) return name.trim().length > 0;
    if (step === 2) return rating > 0;
    if (step === 3) return serviceType !== "";
    if (step === 4) return reviewText.trim().length > 10;
    return false;
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] p-8 z-10">
        <button className="absolute top-4 right-4 text-[#A7B2BB] hover:text-[#1A2733] transition-colors" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-[#DDF0FA] rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 fill-[#F59E0B] text-[#F59E0B]" />
            </div>
            <h3 className="text-[22px] font-bold text-[#1A2733] mb-2">Thank you, {name}!</h3>
            <p className="text-[15px] text-[#5C6B77]">Your review has been submitted and will be reviewed shortly.</p>
            <button className="mt-6 bg-[#FF7A3D] text-white px-8 py-2.5 rounded-lg font-bold text-[15px] hover:bg-opacity-90 transition-colors" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-6">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div key={i} className="h-1.5 flex-1 rounded-full transition-all duration-300"
                  style={{ background: i < step ? "#FF7A3D" : "#E5E9EC" }} />
              ))}
            </div>
            <h3 className="text-[20px] font-bold text-[#1A2733] mb-1">Add a Review</h3>
            <p className="text-[13px] text-[#A7B2BB] mb-6">Step {step} of {totalSteps}</p>

            {step === 1 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-2">Your name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="e.g. Sarah M."
                  className="w-full border border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] text-[#1A2733] focus:outline-none focus:border-[#2E9FE0] transition-colors"
                  autoFocus />
              </div>
            )}
            {step === 2 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-4">Your rating</label>
                <StarRating value={rating} onChange={setRating} />
                {rating > 0 && (
                  <p className="mt-3 text-[14px] text-[#5C6B77]">
                    {["Poor", "Fair", "Good", "Very good", "Excellent"][rating - 1]}
                  </p>
                )}
              </div>
            )}
            {step === 3 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-2">Service type</label>
                <select value={serviceType} onChange={e => setServiceType(e.target.value)}
                  className="w-full border border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] text-[#1A2733] focus:outline-none focus:border-[#2E9FE0] transition-colors bg-white">
                  <option value="">Select a service...</option>
                  {serviceTypes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            )}
            {step === 4 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-2">Your review</label>
                <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                  placeholder="Tell us about your experience..."
                  rows={5}
                  className="w-full border border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] text-[#1A2733] focus:outline-none focus:border-[#2E9FE0] transition-colors resize-none"
                  autoFocus />
                <p className="text-[12px] text-[#A7B2BB] mt-1">{reviewText.trim().length} characters</p>
              </div>
            )}

            <div className="flex items-center justify-between mt-8">
              <button
                className="text-[15px] font-medium text-[#5C6B77] hover:text-[#1A2733] transition-colors disabled:opacity-30"
                onClick={() => setStep(s => s - 1)} disabled={step === 1}>
                Previous
              </button>
              {step < totalSteps ? (
                <button
                  className="bg-[#2E9FE0] text-white px-7 py-2.5 rounded-lg font-bold text-[15px] hover:bg-opacity-90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => setStep(s => s + 1)} disabled={!canNext()}>
                  Next
                </button>
              ) : (
                <button
                  className="bg-[#FF7A3D] text-white px-7 py-2.5 rounded-lg font-bold text-[15px] hover:bg-opacity-90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => setSubmitted(true)} disabled={!canNext()}>
                  Submit Review
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function Testimonials() {
  const [showModal, setShowModal] = useState(false);
  const [paused, setPaused] = useState(false);

  // Duplicate for seamless loop
  const ticker = [...allReviews, ...allReviews, ...allReviews];
  const cardWidth = 340;
  const gap = 20;
  const totalWidth = allReviews.length * (cardWidth + gap);

  return (
    <section id="testimonials" className="bg-[#DDF0FA] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1A2733] mb-4">
              Don't just take our word for it.
            </h2>
            <p className="text-[17px] text-[#42505C] font-medium max-w-2xl">
              500+ homeowners and businesses across Ashford trust us with their comfort.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex-shrink-0 border-2 border-[#2E9FE0] text-[#2E9FE0] font-semibold px-5 py-2.5 rounded-lg hover:bg-[#2E9FE0] hover:text-white transition-all duration-200 text-[15px]"
          >
            Add a Review
          </button>
        </div>
      </div>

      {/* Infinite ticker — full width */}
      <div
        className="relative w-full overflow-hidden"
        onMouseLeave={() => setPaused(false)}
      >
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #DDF0FA, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #DDF0FA, transparent)" }} />

        <div
          className="ticker-track flex w-max"
          style={{ gap: `${gap}px`, animationPlayState: paused ? "paused" : "running" }}
        >
          {ticker.map((rev, i) => (
            <div
              key={i}
              onClick={() => setPaused(p => !p)}
              className="flex-shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-[#E5E9EC] flex flex-col cursor-pointer select-none transition-shadow hover:shadow-md"
              style={{ width: `${cardWidth}px` }}
            >
              <div className="flex text-[#F59E0B] mb-3">
                {Array.from({ length: rev.rating }, (_, j) => (
                  <Star key={j} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-[14px] text-[#42505C] leading-relaxed mb-5 flex-1">
                "{rev.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#DDF0FA] text-[#185FA5] rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0">
                  {rev.initials}
                </div>
                <div>
                  <div className="font-bold text-[#1A2733] text-[13px]">{rev.name}</div>
                  <div className="text-[11px] text-[#A7B2BB]">{rev.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Click-to-pause hint */}
        {paused && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="bg-[#1A2733]/70 text-white text-[13px] font-semibold px-4 py-2 rounded-full backdrop-blur-sm">
              Click anywhere to resume
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-${totalWidth}px); }
        }
        .ticker-track {
          animation: ticker ${allReviews.length * 5}s linear infinite;
          will-change: transform;
        }
      `}} />

      {showModal && <ReviewModal onClose={() => setShowModal(false)} />}
    </section>
  );
}
