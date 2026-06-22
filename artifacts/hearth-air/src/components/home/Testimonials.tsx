import React, { useState, useEffect, useRef } from "react";
import { Star, X, ChevronLeft, ChevronRight } from "lucide-react";

const allReviews = [
  {
    name: "Sarah M.",
    initials: "SM",
    service: "Furnace Repair, Jan 2025",
    text: "Woke up to a freezing house on a Sunday. Called Hearth & Air and they were here in two hours. The technician was polite, explained the issue clearly without trying to upsell me, and had it running quickly. True lifesavers.",
    rating: 5,
  },
  {
    name: "David K.",
    initials: "DK",
    service: "AC Tune-up, May 2024",
    text: "Been using them for annual maintenance for 5 years. Always on time, always thorough.",
    rating: 5,
  },
  {
    name: "Lisa R.",
    initials: "LR",
    service: "New System Install, Aug 2024",
    text: "The installation crew left the area cleaner than they found it. System works perfectly.",
    rating: 5,
  },
  {
    name: "James T.",
    initials: "JT",
    service: "Emergency AC Repair, Jul 2024",
    text: "Honest pricing and fast service. Didn't charge overtime for a weekend call.",
    rating: 5,
  },
];

const featuredReview = {
  name: "Marcus T.",
  initials: "MT",
  service: "Full System Install, Sep 2024 · Google",
  text: "We got three quotes for a new AC and furnace. Hearth & Air wasn't just the best price, they were the only ones who actually measured our ductwork instead of just quoting the same size unit we had. The installation was flawless. Marcus and his team are the real deal.",
  rating: 5,
};

const serviceTypes = [
  "Furnace Repair",
  "AC Repair",
  "Heat Pump Repair",
  "New System Install",
  "Maintenance / Tune-up",
  "Air Quality",
  "Commercial HVAC",
  "Other",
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

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[480px] p-8 z-10">
        <button
          className="absolute top-4 right-4 text-[#A7B2BB] hover:text-[#1A2733] transition-colors"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-[#DDF0FA] rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 fill-[#F59E0B] text-[#F59E0B]" />
            </div>
            <h3 className="text-[22px] font-bold text-[#1A2733] mb-2">Thank you, {name}!</h3>
            <p className="text-[15px] text-[#5C6B77]">Your review has been submitted and will be reviewed shortly.</p>
            <button
              className="mt-6 bg-[#FF7A3D] text-white px-8 py-2.5 rounded-lg font-medium text-[15px] hover:bg-opacity-90 transition-colors"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-6">
              {Array.from({ length: totalSteps }, (_, i) => (
                <div
                  key={i}
                  className="h-1.5 flex-1 rounded-full transition-all duration-300"
                  style={{ background: i < step ? "#FF7A3D" : "#E5E9EC" }}
                />
              ))}
            </div>

            <h3 className="text-[20px] font-bold text-[#1A2733] mb-1">Add a Review</h3>
            <p className="text-[13px] text-[#A7B2BB] mb-6">Step {step} of {totalSteps}</p>

            {step === 1 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-2">Your name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Sarah M."
                  className="w-full border border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] text-[#1A2733] focus:outline-none focus:border-[#2E9FE0] transition-colors"
                  autoFocus
                />
              </div>
            )}

            {step === 2 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-4">Your rating</label>
                <StarRating value={rating} onChange={setRating} />
                {rating > 0 && (
                  <p className="mt-3 text-[14px] text-[#5C6B77]">
                    {rating === 5 ? "Excellent" : rating === 4 ? "Very good" : rating === 3 ? "Good" : rating === 2 ? "Fair" : "Poor"}
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-2">Service type</label>
                <select
                  value={serviceType}
                  onChange={e => setServiceType(e.target.value)}
                  className="w-full border border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] text-[#1A2733] focus:outline-none focus:border-[#2E9FE0] transition-colors bg-white"
                >
                  <option value="">Select a service...</option>
                  {serviceTypes.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            )}

            {step === 4 && (
              <div>
                <label className="block text-[15px] font-semibold text-[#1A2733] mb-2">Your review</label>
                <textarea
                  value={reviewText}
                  onChange={e => setReviewText(e.target.value)}
                  placeholder="Tell us about your experience..."
                  rows={5}
                  className="w-full border border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] text-[#1A2733] focus:outline-none focus:border-[#2E9FE0] transition-colors resize-none"
                  autoFocus
                />
                <p className="text-[12px] text-[#A7B2BB] mt-1">{reviewText.trim().length} characters</p>
              </div>
            )}

            <div className="flex items-center justify-between mt-8">
              <button
                className="text-[15px] font-medium text-[#5C6B77] hover:text-[#1A2733] transition-colors disabled:opacity-30"
                onClick={() => setStep(s => s - 1)}
                disabled={step === 1}
              >
                Previous
              </button>
              {step < totalSteps ? (
                <button
                  className="bg-[#1B6FA8] text-white px-7 py-2.5 rounded-lg font-medium text-[15px] hover:bg-opacity-90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => setStep(s => s + 1)}
                  disabled={!canNext()}
                >
                  Next
                </button>
              ) : (
                <button
                  className="bg-[#FF7A3D] text-white px-7 py-2.5 rounded-lg font-medium text-[15px] hover:bg-opacity-90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={handleSubmit}
                  disabled={!canNext()}
                >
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
  const [featured, setFeatured] = useState(featuredReview);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoScroll = () => {
    intervalRef.current = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % allReviews.length);
    }, 3500);
  };

  useEffect(() => {
    startAutoScroll();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleCardClick = (rev: typeof allReviews[0]) => {
    setFeatured({
      name: rev.name,
      initials: rev.initials,
      service: rev.service,
      text: rev.text,
      rating: rev.rating,
    });
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAutoScroll();
  };

  const visibleCards = [...allReviews, ...allReviews].slice(carouselIndex, carouselIndex + 3);

  return (
    <section id="testimonials" className="bg-[#DDF0FA] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1A2733] mb-4">
              Don't just take our word for it.
            </h2>
            <p className="text-[17px] text-[#5C6B77] max-w-2xl">
              500+ homeowners and businesses across Ashford trust us with their comfort.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex-shrink-0 border-2 border-[#1B6FA8] text-[#1B6FA8] font-medium px-5 py-2.5 rounded-lg hover:bg-[#1B6FA8] hover:text-white transition-all duration-200 text-[15px]"
          >
            Add a Review
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* Featured Review */}
          <div className="w-full lg:w-[38%] bg-white p-8 rounded-2xl shadow-lg border border-[#E5E9EC]/50 flex flex-col transition-all duration-400">
            <div className="flex text-[#F59E0B] mb-6">
              {Array.from({ length: featured.rating }, (_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="text-[17px] text-[#1A2733] leading-relaxed mb-8 font-medium flex-1">
              "{featured.text}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#2E9FE0]/10 text-[#185FA5] rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                {featured.initials}
              </div>
              <div>
                <div className="font-bold text-[#1A2733]">{featured.name}</div>
                <div className="text-[13px] text-[#5C6B77]">{featured.service}</div>
              </div>
            </div>
          </div>

          {/* Auto-scrolling carousel */}
          <div className="w-full lg:w-[62%] flex flex-col gap-4">
            <div className="flex gap-4 overflow-hidden">
              {visibleCards.slice(0, 2).map((rev, i) => (
                <button
                  key={`${rev.name}-${i}`}
                  onClick={() => handleCardClick(rev)}
                  className="flex-1 min-w-0 bg-white p-5 rounded-2xl shadow-sm border border-[#E5E9EC] text-left hover:-translate-y-1 hover:shadow-md hover:border-[#2E9FE0]/40 transition-all duration-250 flex flex-col cursor-pointer"
                >
                  <div className="flex text-[#F59E0B] mb-3">
                    {Array.from({ length: rev.rating }, (_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[14px] text-[#42505C] leading-relaxed mb-4 flex-1 line-clamp-3">
                    "{rev.text}"
                  </p>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-[#FAFBFC] text-[#5C6B77] border border-[#E5E9EC] rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="font-bold text-[#1A2733] text-[13px]">{rev.name}</div>
                      <div className="text-[11px] text-[#A7B2BB]">{rev.service}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-4 overflow-hidden">
              {visibleCards.slice(2, 4).map((rev, i) => (
                <button
                  key={`${rev.name}-b-${i}`}
                  onClick={() => handleCardClick(rev)}
                  className="flex-1 min-w-0 bg-white p-5 rounded-2xl shadow-sm border border-[#E5E9EC] text-left hover:-translate-y-1 hover:shadow-md hover:border-[#2E9FE0]/40 transition-all duration-250 flex flex-col cursor-pointer"
                >
                  <div className="flex text-[#F59E0B] mb-3">
                    {Array.from({ length: rev.rating }, (_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[14px] text-[#42505C] leading-relaxed mb-4 flex-1 line-clamp-3">
                    "{rev.text}"
                  </p>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-[#FAFBFC] text-[#5C6B77] border border-[#E5E9EC] rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {rev.initials}
                    </div>
                    <div>
                      <div className="font-bold text-[#1A2733] text-[13px]">{rev.name}</div>
                      <div className="text-[11px] text-[#A7B2BB]">{rev.service}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Carousel dot indicators */}
            <div className="flex items-center justify-center gap-2 mt-1">
              {allReviews.map((_, i) => (
                <button
                  key={i}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{ background: i === carouselIndex % allReviews.length ? "#1B6FA8" : "#A7B2BB" }}
                  onClick={() => {
                    setCarouselIndex(i);
                    if (intervalRef.current) clearInterval(intervalRef.current);
                    startAutoScroll();
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {showModal && <ReviewModal onClose={() => setShowModal(false)} />}
    </section>
  );
}
