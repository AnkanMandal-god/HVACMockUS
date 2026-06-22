import React, { useState } from "react";
import { Navigation } from "@/components/home/Navigation";
import { Footer } from "@/components/home/FinalCTA";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { FAQFloatingIcons } from "@/components/home/FAQ";
import { CheckCircle2, Loader2, Phone, ShieldCheck, Star, Clock } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    service: "",
    urgency: "",
    details: "",
    time: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "firstName":
      case "lastName":
        return value.trim() === "" ? "Required" : "";
      case "phone":
        return value.trim().length < 10 ? "Please enter a valid phone number" : "";
      case "service":
        return value === "" ? "Please select a service" : "";
      case "urgency":
        return value === "" ? "Please select urgency" : "";
      default:
        return "";
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key as keyof typeof formData]);
      if (err) newErrors[key] = err;
    });

    if (Object.values(newErrors).some((err) => err)) {
      setErrors(newErrors);
      return;
    }

    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  const formFaqs = [
    {
      q: "Is there a fee just for someone to come look?",
      a: "Yes, we charge a $79 diagnostic fee, which is applied to the repair cost if you proceed. No diagnostic charge for new installations."
    },
    {
      q: "How fast can someone get here?",
      a: "For emergencies, we aim to be there within 2 hours. Scheduled appointments are typically same-day or next-day."
    },
    {
      q: "Do you offer financing?",
      a: "Yes. We offer 0% financing for 12 months on qualifying repairs and installations through our lending partner. Ask when you call."
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <main className="pb-0">
        {/* Header */}
        <div className="bg-[#FAFBFC] pt-12 pb-10 sm:pt-16 sm:pb-14 border-b border-[#E5E9EC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-2 text-[#2E9FE0] font-bold text-[13px] uppercase tracking-wider">Get in touch</div>
            <h1 className="text-3xl sm:text-[38px] font-bold text-[#1A2733] mb-3 tracking-tight leading-tight">Let's get your comfort sorted.</h1>
            <p className="text-[#FF7A3D] font-semibold text-[17px] mb-2">Book online in under 2 minutes. We'll call you back within 15.</p>
            <p className="text-[#42505C] text-[16px] max-w-xl leading-relaxed">
              Fill out the form below and a real person from our team will call to confirm your appointment. For emergencies, call us directly — we answer 24/7.
            </p>
          </div>
        </div>

        <div className="bg-[#FAFBFC] pb-24 pt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-[55%_45%] lg:grid-cols-[60%_40%] gap-8 lg:gap-12 items-start">
            
            {/* Form Column */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm border border-[#E5E9EC]">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="w-12 h-12 text-[#2E9FE0] mb-6" />
                  <h3 className="text-2xl font-bold text-[#1A2733] mb-4">Got it — we're on it.</h3>
                  <p className="text-[#42505C] text-[16px] mb-8 max-w-[360px]">
                    Someone from our team will call you at {formData.phone} within 15 minutes to confirm details.
                  </p>
                  <p className="text-[14px] text-[#5C6B77]">
                    Need us right now? Call <a href="tel:6145550142" className="text-[#2E9FE0] hover:underline font-semibold">(614) 555-0142</a> — don't wait for us to call you back.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Group 1 */}
                  <div className="space-y-4">
                    <h3 className="text-[17px] font-bold text-[#1A2733] border-b border-[#E5E9EC] pb-2">1. Who you are</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[14px] font-semibold text-[#1A2733] mb-1.5">First name</label>
                        <input 
                          type="text" 
                          name="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          onBlur={handleBlur}
                          className="w-full border-2 border-[#E5E9EC] rounded-lg px-4 py-2.5 text-[15px] focus:outline-none focus:border-[#2E9FE0] focus:ring-1 focus:ring-[#2E9FE0]"
                        />
                        {errors.firstName && <span className="text-[#A32D2D] text-[12px] mt-1 block">{errors.firstName}</span>}
                      </div>
                      <div>
                        <label className="block text-[14px] font-semibold text-[#1A2733] mb-1.5">Last name</label>
                        <input 
                          type="text" 
                          name="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          onBlur={handleBlur}
                          className="w-full border-2 border-[#E5E9EC] rounded-lg px-4 py-2.5 text-[15px] focus:outline-none focus:border-[#2E9FE0] focus:ring-1 focus:ring-[#2E9FE0]"
                        />
                        {errors.lastName && <span className="text-[#A32D2D] text-[12px] mt-1 block">{errors.lastName}</span>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[14px] font-semibold text-[#1A2733] mb-1.5">Phone number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        onBlur={handleBlur}
                        className="w-full border-2 border-[#E5E9EC] rounded-lg px-4 py-2.5 text-[15px] focus:outline-none focus:border-[#2E9FE0] focus:ring-1 focus:ring-[#2E9FE0]"
                      />
                      {errors.phone && <span className="text-[#A32D2D] text-[12px] mt-1 block">{errors.phone}</span>}
                    </div>
                    <div>
                      <label className="block text-[14px] font-semibold text-[#1A2733] mb-1.5">Email <span className="text-[#A7B2BB] font-normal">(optional)</span></label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full border-2 border-[#E5E9EC] rounded-lg px-4 py-2.5 text-[15px] focus:outline-none focus:border-[#2E9FE0] focus:ring-1 focus:ring-[#2E9FE0]"
                      />
                    </div>
                  </div>

                  {/* Group 2 */}
                  <div className="space-y-4">
                    <h3 className="text-[17px] font-bold text-[#1A2733] border-b border-[#E5E9EC] pb-2">2. What's going on</h3>
                    <div>
                      <label className="block text-[14px] font-semibold text-[#1A2733] mb-2.5">Service needed</label>
                      <div className="flex flex-wrap gap-2">
                        {["Heating", "Cooling", "Air Quality", "Maintenance", "Commercial", "Not sure"].map(opt => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setFormData({...formData, service: opt});
                              setErrors({...errors, service: ""});
                            }}
                            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-colors border-2 ${formData.service === opt ? "bg-[#DDF0FA] border-[#2E9FE0] text-[#185FA5]" : "bg-white border-[#D0DAE2] text-[#1A2733] hover:border-[#2E9FE0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {errors.service && <span className="text-[#A32D2D] text-[12px] mt-2 block">{errors.service}</span>}
                    </div>
                    
                    <div>
                      <label className="block text-[14px] font-semibold text-[#1A2733] mb-2.5">Urgency</label>
                      <div className="flex flex-wrap gap-2">
                        {["Emergency – today", "This week", "Just exploring"].map(opt => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setFormData({...formData, urgency: opt});
                              setErrors({...errors, urgency: ""});
                            }}
                            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-colors border-2 ${formData.urgency === opt ? "bg-[#DDF0FA] border-[#2E9FE0] text-[#185FA5]" : "bg-white border-[#D0DAE2] text-[#1A2733] hover:border-[#2E9FE0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      {errors.urgency && <span className="text-[#A32D2D] text-[12px] mt-2 block">{errors.urgency}</span>}
                    </div>

                    <div>
                      <label className="block text-[14px] font-semibold text-[#1A2733] mb-1.5">Anything else? <span className="text-[#A7B2BB] font-normal">(optional)</span></label>
                      <textarea 
                        name="details"
                        value={formData.details}
                        onChange={(e) => setFormData({...formData, details: e.target.value})}
                        rows={4}
                        placeholder="Tell us what's happening — we'll be ready when we call."
                        className="w-full border-2 border-[#E5E9EC] rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-[#2E9FE0] focus:ring-1 focus:ring-[#2E9FE0] resize-y"
                      />
                    </div>
                  </div>

                  {/* Group 3 */}
                  <div className="space-y-4">
                    <h3 className="text-[17px] font-bold text-[#1A2733] border-b border-[#E5E9EC] pb-2">3. When to call</h3>
                    <div>
                      <label className="block text-[14px] font-semibold text-[#1A2733] mb-2.5">Preferred contact time</label>
                      <div className="flex flex-wrap gap-2">
                        {["Morning", "Afternoon", "Evening", "Anytime"].map(opt => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setFormData({...formData, time: opt})}
                            className={`px-4 py-2 rounded-full text-[14px] font-medium transition-colors border-2 ${formData.time === opt ? "bg-[#DDF0FA] border-[#2E9FE0] text-[#185FA5]" : "bg-white border-[#D0DAE2] text-[#1A2733] hover:border-[#2E9FE0]"}`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit" 
                      disabled={status === "submitting"}
                      className="w-full bg-[#FF7A3D] text-white font-bold text-[17px] py-4 rounded-lg hover:bg-opacity-90 transition-colors disabled:opacity-70 flex items-center justify-center gap-2 shadow-md"
                    >
                      {status === "submitting" ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                      ) : (
                        "Request Service"
                      )}
                    </button>
                    <p className="text-center text-[13px] text-[#5C6B77] mt-3">We typically respond within 15 minutes during business hours.</p>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Direct Contact Card */}
              <div className="bg-[#DDF0FA] rounded-xl p-6 border border-[#2E9FE0]/20">
                <div className="flex items-center gap-3 mb-1">
                  <Phone className="w-6 h-6 text-[#1A2733]" />
                  <a href="tel:6145550142" className="text-[24px] font-bold text-[#1A2733] hover:underline tracking-tight">(614) 555-0142</a>
                </div>
                <p className="text-[13px] text-[#42505C] ml-9 mb-4 font-medium">24/7 emergency line — always answered</p>
                <div className="h-px bg-[#2E9FE0]/20 w-full mb-4"></div>
                <div className="space-y-2 text-[14px] text-[#42505C]">
                  <div>Email: <a href="mailto:service@hearthandairco.com" className="hover:text-[#2E9FE0] transition-colors font-medium">service@hearthandairco.com</a></div>
                  <div>Mon–Fri 7am–7pm · Sat 8am–5pm</div>
                  <div className="font-bold text-[#1A2733]">24/7 Emergencies</div>
                </div>
              </div>

              {/* Stepper */}
              <div>
                <h3 className="text-[18px] font-bold text-[#1A2733] mb-2">What happens next</h3>
                <p className="text-[#42505C] text-[14px] mb-6">Simple process, real humans at every step.</p>
                <div className="relative border-l-2 border-[#2E9FE0]/30 ml-4 space-y-8">
                  {[
                    { title: "You reach out", desc: "Fill out the form or call directly." },
                    { title: "We confirm details", desc: "A real person calls to confirm the issue and timing, usually within 15 minutes." },
                    { title: "We show up and fix it", desc: "On time, in uniform, with upfront pricing before any work starts." }
                  ].map((step, i) => (
                    <div key={i} className="relative pl-6">
                      <div className="absolute -left-3.5 top-0 w-7 h-7 rounded-full bg-[#2E9FE0] text-white flex items-center justify-center text-[13px] font-bold border-4 border-[#FAFBFC]">
                        {i + 1}
                      </div>
                      <h4 className="text-[15px] font-bold text-[#1A2733] mb-1">{step.title}</h4>
                      <p className="text-[14px] text-[#42505C] leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Row */}
              <div className="flex flex-col gap-3 pt-4 border-t border-[#E5E9EC]">
                <div className="flex items-center gap-2.5 text-[#1A2733]">
                  <ShieldCheck className="w-5 h-5 text-[#2E9FE0]" />
                  <span className="text-[15px] font-semibold">Licensed & insured</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#1A2733]">
                  <Star className="w-5 h-5 text-[#FF7A3D]" />
                  <span className="text-[15px] font-semibold">4.9★ from 500+ reviews</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#1A2733]">
                  <Clock className="w-5 h-5 text-[#2E9FE0]" />
                  <span className="text-[15px] font-semibold">Same-day availability</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ tail — pale orange with floating icons */}
        <div className="relative overflow-hidden" style={{ background: "#FEE8D6" }}>
          <FAQFloatingIcons />
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-20 relative z-20">
            <h2 className="text-[26px] font-bold text-center text-[#1A2733] mb-3">A few quick answers before you go.</h2>
            <p className="text-center text-[#42505C] font-medium text-[15px] mb-8">Still have questions? Just call — we're happy to chat.</p>
            <FAQAccordion items={formFaqs} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
