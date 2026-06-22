import React from "react";
import { Link, useParams } from "wouter";
import { Navigation } from "@/components/home/Navigation";
import { FinalCTASection, Footer } from "@/components/home/FinalCTA";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { FAQFloatingIcons } from "@/components/home/FAQ";
import { Phone, CheckCircle2, Clock, DollarSign, ArrowRight, Star } from "lucide-react";
import serviceFurnace from "@/assets/service-furnace.png";
import serviceAc from "@/assets/service-ac.png";
import serviceAirQuality from "@/assets/service-air-quality.png";
import serviceCommercial from "@/assets/service-commercial.png";

type ServiceData = {
  name: string;
  category: string;
  categorySlug: string;
  h1: string;
  tagline: string;
  subtitle: string;
  image: string;
  symptoms: string[];
  scopeItems: string[];
  pricingText: string;
  relatedServices: { slug: string; name: string }[];
  faqItems: { q: string; a: string }[];
  testimonialQuote: string;
  testimonialName: string;
  testimonialService: string;
  ctaHeading: string;
  introHeading: string;
  introText: string;
};

const serviceData: Record<string, ServiceData> = {
  "furnace-repair": {
    name: "Furnace Repair",
    category: "Heating",
    categorySlug: "heating",
    h1: "Furnace Repair in Ashford, OH",
    tagline: "Fast, reliable fixes when the heat goes out.",
    subtitle: "Same-day service available. Licensed technicians with fully stocked trucks arrive ready to diagnose and repair all major brands — no waiting for parts, no second visits.",
    image: serviceFurnace,
    symptoms: ["Blowing cold air", "Strange noises", "Frequent cycling", "High energy bills", "Pilot light issues"],
    scopeItems: [
      "Comprehensive diagnostic to pinpoint the exact failure.",
      "Upfront quote with no hidden fees.",
      "Same-day repair for most common parts.",
      "Safety check of the heat exchanger and carbon monoxide levels.",
      "Post-repair calibration for maximum efficiency."
    ],
    pricingText: "We charge a $79 diagnostic fee to come out, inspect your system, and give you an exact quote for the repair. If you proceed with the repair, we waive the diagnostic fee. Common repairs range from $150 to $400 depending on parts.",
    relatedServices: [
      { slug: "heat-pump-repair", name: "Heat Pump Repair" },
      { slug: "ductwork", name: "Ductwork & Sealing" }
    ],
    faqItems: [
      { q: "Do you repair all furnace brands?", a: "Yes, our technicians are trained to repair all major brands including Carrier, Trane, Lennox, Rheem, Goodman, and more." },
      { q: "Is it an emergency if my furnace is making a loud banging noise?", a: "Yes, a loud banging or scraping noise often indicates a serious mechanical issue. Turn off your furnace immediately and call us." },
      { q: "How long does a typical furnace repair take?", a: "Most repairs are completed in 1-2 hours once the technician arrives, assuming standard parts are needed." },
      { q: "What if my furnace is beyond repair?", a: "If your furnace is old and repairs are extensive, we will provide you with options for replacement and free estimates." }
    ],
    testimonialQuote: "Called at 7am when we woke up freezing. Dale was here by 9am and had it fixed by 10. Honest guy, fair price. Won't use anyone else.",
    testimonialName: "Sarah J.",
    testimonialService: "Furnace Repair",
    ctaHeading: "Your furnace can't wait. Let's get it fixed.",
    introHeading: "Is your furnace trying to tell you something?",
    introText: "A broken furnace in an Ohio winter isn't just uncomfortable—it's an emergency. Whether your system is blowing cold air, making strange noises, or simply refusing to turn on, our licensed technicians have the parts and experience to diagnose it quickly and fix it right the first time. We don't guess, and we don't upsell."
  },
  "ac-repair": {
    name: "AC Repair",
    category: "Cooling",
    categorySlug: "cooling",
    h1: "AC Repair in Ashford, OH",
    tagline: "Emergency service to beat the summer heat.",
    subtitle: "When your AC stops working in July, you need someone there today — not next week. We respond within 2 hours for emergencies and carry parts for over 90% of common repairs on every truck.",
    image: serviceAc,
    symptoms: ["Warm air from vents", "Weak airflow", "Leaking water/refrigerant", "Musty odors", "Thermostat unresponsive"],
    scopeItems: [
      "Thorough inspection of condenser, coils, and blower.",
      "Refrigerant leak detection and level check.",
      "Clear upfront pricing before repairs begin.",
      "Electrical component and capacitor testing.",
      "System run-test to ensure optimal cooling."
    ],
    pricingText: "Our standard diagnostic fee is $79. We'll find the problem and tell you exactly what it costs to fix it. Minor repairs like capacitor replacements are quick and affordable, while refrigerant leaks may require more extensive work. No surprises.",
    relatedServices: [
      { slug: "air-quality", name: "Air Quality Services" },
      { slug: "commercial-hvac", name: "Commercial HVAC" }
    ],
    faqItems: [
      { q: "Why is my AC freezing up?", a: "A frozen AC coil is usually caused by restricted airflow (like a dirty filter) or low refrigerant. Turn the system off to let it thaw and call for service." },
      { q: "Do you offer emergency AC repair?", a: "Yes, we offer 24/7 emergency service during heat waves because we know how dangerous high indoor temperatures can be." },
      { q: "Should I repair or replace my AC?", a: "If your AC uses R-22 Freon or is over 12 years old, replacement is often more cost-effective. We'll give you honest numbers for both." },
      { q: "How often should my AC be serviced?", a: "We recommend an annual tune-up in the spring to ensure your system is clean and ready for the summer load." }
    ],
    testimonialQuote: "The AC died on July 4th weekend. They were the only company that actually answered the phone, and they had us cooling again by dinner.",
    testimonialName: "Mark T.",
    testimonialService: "AC Repair",
    ctaHeading: "Don't sweat it out. Call us today.",
    introHeading: "When the AC goes down, you need a pro.",
    introText: "Air conditioning systems are complex, and a breakdown can happen for dozens of reasons—from a failed $30 capacitor to a major refrigerant leak. We arrive with fully stocked trucks to handle 90% of repairs on the spot, so you aren't waiting days for parts while your house turns into a sauna."
  },
  "air-quality": {
    name: "Air Quality Services",
    category: "Air Quality",
    categorySlug: "air-quality",
    h1: "Air Quality Services in Ashford, OH",
    tagline: "Breathe easier with advanced filtration and ventilation.",
    subtitle: "Modern homes trap dust, dander, allergens, and pollutants inside. We install whole-home filtration, UV purifiers, and humidity controls to give you cleaner, healthier air — room by room.",
    image: serviceAirQuality,
    symptoms: ["Excessive dust", "Lingering odors", "Increased allergies", "Dry/scratchy throat", "Stuffy air"],
    scopeItems: [
      "In-home air quality assessment.",
      "Custom recommendations for filtration or humidity control.",
      "Professional installation of whole-home purifiers.",
      "Integration with your existing HVAC system.",
      "Airflow and ductwork inspection."
    ],
    pricingText: "Air quality solutions range from simple high-efficiency filter upgrades to whole-home HEPA filtration and UV purifier installations. We provide free estimates for all new indoor air quality system installations.",
    relatedServices: [
      { slug: "ductwork", name: "Ductwork & Sealing" },
      { slug: "furnace-repair", name: "Furnace Repair" }
    ],
    faqItems: [
      { q: "What is a whole-home air purifier?", a: "Unlike portable units, a whole-home purifier integrates into your HVAC system, filtering or neutralizing contaminants in every room as air circulates." },
      { q: "Do UV lights really kill viruses?", a: "Yes, properly installed UV-C light systems in your ductwork can effectively neutralize airborne viruses, bacteria, and mold spores." },
      { q: "Why is my home so dry in winter?", a: "Heating air lowers its relative humidity. A whole-home humidifier adds moisture back, which protects woodwork and improves comfort." },
      { q: "Will air purifiers help with pet dander?", a: "Absolutely. High-efficiency filtration systems are excellent at trapping pet dander, hair, and odors." }
    ],
    testimonialQuote: "Since they installed the whole-home humidifier and new filter system, my daughter's winter allergies have practically disappeared.",
    testimonialName: "Emily R.",
    testimonialService: "Air Quality Installation",
    ctaHeading: "Ready to breathe easier? Let's talk.",
    introHeading: "Your indoor air might be worse than the air outside.",
    introText: "Modern homes are built tight for energy efficiency, which is great for your bills but terrible for your air. Dust, dander, volatile organic compounds (VOCs), and viruses get trapped inside, circulating endlessly. We install hospital-grade filtration, UV purifiers, and humidity controls to make your home healthier."
  },
  "commercial-hvac": {
    name: "Commercial HVAC",
    category: "Commercial",
    categorySlug: "commercial",
    h1: "Commercial HVAC Services in Ashford",
    tagline: "Keep your business running without climate interruptions.",
    subtitle: "From rooftop units to server room cooling, we service, repair, and maintain commercial systems of all sizes — with priority dispatch, detailed reporting, and after-hours availability to keep your business running.",
    image: serviceCommercial,
    symptoms: ["Hot/cold spots", "Loud rooftop units", "Unexpected shutdowns", "Rising utility costs", "Poor indoor air quality"],
    scopeItems: [
      "Priority dispatch for commercial accounts.",
      "Comprehensive diagnostics of RTUs and split systems.",
      "Customized preventative maintenance contracts.",
      "Detailed reporting and equipment lifecycle tracking.",
      "After-hours service to minimize business disruption."
    ],
    pricingText: "Commercial HVAC repairs require specialized knowledge. We offer competitive hourly rates for commercial service calls and customized preventative maintenance plans based on the number and size of your units.",
    relatedServices: [
      { slug: "ac-repair", name: "AC Repair" },
      { slug: "furnace-repair", name: "Furnace Repair" }
    ],
    faqItems: [
      { q: "Do you service rooftop units (RTUs)?", a: "Yes, our commercial technicians are experienced with all sizes of RTUs from 3-ton to 25-ton packaged systems." },
      { q: "Can we schedule maintenance after hours?", a: "Absolutely. We understand you can't have technicians disrupting your customers or operations, so we offer flexible scheduling." },
      { q: "Do you handle server room cooling?", a: "Yes, we install and maintain dedicated mini-splits and precision cooling systems for IT environments." },
      { q: "What's included in a commercial maintenance plan?", a: "Plans typically include quarterly filter changes, belt checks, coil cleanings, and full operational inspections to prevent costly breakdowns." }
    ],
    testimonialQuote: "Hearth & Air handles the HVAC for all three of our restaurant locations. They show up fast, fix it right, and stay out of the kitchen's way.",
    testimonialName: "David P., Restaurant Owner",
    testimonialService: "Commercial Maintenance",
    ctaHeading: "Don't let HVAC issues halt your business.",
    introHeading: "Commercial systems require commercial expertise.",
    introText: "When the AC goes down in a restaurant or the heat fails in an office building, it costs you money by the minute. Commercial HVAC systems are more complex, handle heavier loads, and require specialized tools and training. We partner with Ashford businesses to keep their environment stable so they can focus on their work."
  },
  "heat-pump-repair": {
    name: "Heat Pump Repair",
    category: "Heating",
    categorySlug: "heating",
    h1: "Heat Pump Repair in Ashford, OH",
    tagline: "Expert service for year-round comfort systems.",
    subtitle: "Heat pumps handle both heating and cooling — which means they need technicians who truly understand them. We diagnose reversing valves, defrost boards, and refrigerant issues other companies misdiagnose.",
    image: serviceFurnace,
    symptoms: ["Stuck in cooling mode", "Ice buildup on outdoor unit", "Auxiliary heat always on", "Short cycling", "Noisy operation"],
    scopeItems: [
      "Reversing valve inspection and testing.",
      "Defrost cycle verification.",
      "Refrigerant charge evaluation.",
      "Electrical component testing.",
      "Thermostat and auxiliary heat calibration."
    ],
    pricingText: "We charge a $79 diagnostic fee to inspect your heat pump and provide a firm repair quote. Heat pumps are complex systems handling both heating and cooling, but our technicians are trained to fix them efficiently.",
    relatedServices: [
      { slug: "furnace-repair", name: "Furnace Repair" },
      { slug: "ac-repair", name: "AC Repair" }
    ],
    faqItems: [
      { q: "Why is my heat pump blowing cold air in winter?", a: "It may be in defrost mode, or the reversing valve could be stuck. If it lasts longer than 15 minutes, call for service." },
      { q: "Is it normal for my heat pump to run constantly?", a: "In extreme cold, yes. Heat pumps operate differently than gas furnaces and run longer cycles to maintain temperature." },
      { q: "Why is my 'auxiliary heat' light on?", a: "When temperatures drop near freezing, the heat pump uses electric resistance heat (auxiliary) to supplement. If it's on when it's mild outside, there's an issue." },
      { q: "Do you service ductless mini-splits?", a: "Yes, we repair and maintain all types of ductless heat pump systems." }
    ],
    testimonialQuote: "They figured out a reversing valve issue that another company misdiagnosed as a dead compressor. Saved me thousands.",
    testimonialName: "Robert L.",
    testimonialService: "Heat Pump Repair",
    ctaHeading: "Get your heat pump back on track.",
    introHeading: "Heat pumps do double duty. They need specialized care.",
    introText: "Heat pumps are incredibly efficient, but because they provide both heating and cooling, they work year-round and undergo more wear and tear. Diagnosing a heat pump issue—especially problems with the reversing valve or defrost board—requires specific expertise that generic handymen don't have."
  },
  "ductwork": {
    name: "Ductwork & Sealing",
    category: "Air Quality",
    categorySlug: "air-quality",
    h1: "Ductwork Services in Ashford, OH",
    tagline: "Stop cooling the attic and start cooling your home.",
    subtitle: "Leaky, damaged, or poorly designed ductwork can waste 20–30% of conditioned air before it reaches a single room. We inspect, seal, and repair duct systems to make your HVAC work the way it was designed to.",
    image: serviceAirQuality,
    symptoms: ["Uneven room temperatures", "Whistling or rattling noises", "High energy bills", "Excessive dust", "Rooms that never get warm"],
    scopeItems: [
      "Visual inspection of accessible ductwork.",
      "Airflow measurement at registers.",
      "Identification of leaks, kinks, or collapsed runs.",
      "Professional mastic sealing of joints.",
      "Insulation of ducts in unconditioned spaces."
    ],
    pricingText: "Ductwork services range from simple sealing of exposed joints to full replacements of damaged trunk lines. We provide free estimates for significant ductwork modifications or replacements.",
    relatedServices: [
      { slug: "air-quality", name: "Air Quality Services" },
      { slug: "furnace-repair", name: "Furnace Repair" }
    ],
    faqItems: [
      { q: "How much air is lost through leaky ducts?", a: "The Department of Energy estimates that the average home loses 20-30% of its conditioned air to leaks in the duct system." },
      { q: "How do you seal ductwork?", a: "We use professional-grade mastic sealant and foil tape on joints and seams, never standard 'duct tape' which degrades over time." },
      { q: "Why is one room in my house always hot/cold?", a: "Often it's a ductwork issue—a collapsed flex duct, a disconnected joint, or simply poor duct design that doesn't push enough air to that room." },
      { q: "Do you install new ductwork for additions?", a: "Yes, we can design and install proper duct runs for home additions or basement finishes." }
    ],
    testimonialQuote: "We had one bedroom that was always freezing. They found a disconnected duct in the crawlspace, sealed everything up, and now the whole house is even.",
    testimonialName: "Lisa M.",
    testimonialService: "Duct Repair",
    ctaHeading: "Make sure your air is going where it belongs.",
    introHeading: "Your HVAC system is only as good as its ducts.",
    introText: "You can buy the most efficient, expensive furnace on the market, but if your ductwork is full of leaks, kinks, and gaps, you're literally blowing money into your attic or crawlspace. Proper ductwork is the delivery system for your comfort, and fixing it is often the most cost-effective way to improve your home's efficiency."
  }
};

export default function ServiceDetail() {
  const { serviceSlug } = useParams();
  const service = serviceSlug ? serviceData[serviceSlug] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navigation />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <h1 className="text-3xl font-semibold mb-4 text-[#1A2733]">Service Not Found</h1>
          <p className="text-[#42505C] mb-8">The service you're looking for doesn't exist.</p>
          <Link href="/" className="bg-[#FF7A3D] text-white px-6 py-3 rounded-lg font-bold">Return Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      
      <main className="pb-0">
        {/* Header */}
        <div className="bg-[#FAFBFC] pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E5E9EC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
              <div className="flex-1 w-full">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-[13px] text-[#A7B2BB] mb-8">
                  <Link href="/" className="hover:text-[#2E9FE0] transition-colors">Home</Link>
                  <span>/</span>
                  <Link href={`/#${service.categorySlug}`} className="hover:text-[#2E9FE0] transition-colors">{service.category}</Link>
                  <span>/</span>
                  <span className="text-[#1A2733] font-semibold">{service.name}</span>
                </div>

                <div className="text-[#2E9FE0] font-bold text-[13px] uppercase tracking-wider mb-3">{service.category}</div>
                <h1 className="text-4xl sm:text-[42px] font-bold text-[#1A2733] mb-4 tracking-tight leading-tight">
                  {service.h1}
                </h1>
                <p className="text-[#FF7A3D] font-semibold text-[18px] mb-3">
                  {service.tagline}
                </p>
                <p className="text-[#42505C] text-[16px] mb-10 max-w-[520px] leading-relaxed">
                  {service.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact" className="bg-[#FF7A3D] text-white px-8 py-3.5 rounded-lg font-bold text-[16px] hover:bg-opacity-90 transition-colors text-center shadow-md">
                    Schedule Service
                  </Link>
                  <a href="tel:6145550142" className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-[15px] text-[#1A2733] border-2 border-[#C5D5E0] hover:border-[#2E9FE0] hover:text-[#2E9FE0] transition-colors">
                    <Phone className="w-4 h-4" />
                    (614) 555-0142
                  </a>
                </div>
              </div>

              <div className="w-full lg:w-[45%] lg:max-w-[500px]">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl" style={{ clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)" }}>
                  <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Answer Block */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 mb-20">
          <div className="bg-[#DDF0FA] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-12 shadow-sm border border-[#2E9FE0]/20">
            <div className="flex-1 flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-[#2E9FE0] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1A2733] text-[15px] mb-1">Common signs</h4>
                <p className="text-[#42505C] text-[14px] leading-relaxed">{service.symptoms.join(" · ")}</p>
              </div>
            </div>
            <div className="w-px bg-[#2E9FE0]/20 hidden md:block"></div>
            <div className="flex-1 flex gap-4">
              <Clock className="w-6 h-6 text-[#2E9FE0] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1A2733] text-[15px] mb-1">Response time</h4>
                <p className="text-[#42505C] text-[14px] leading-relaxed">Same-day or next-day for most visits. 24/7 for emergencies.</p>
              </div>
            </div>
            <div className="w-px bg-[#2E9FE0]/20 hidden md:block"></div>
            <div className="flex-1 flex gap-4">
              <DollarSign className="w-6 h-6 text-[#2E9FE0] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-[#1A2733] text-[15px] mb-1">Pricing</h4>
                <p className="text-[#42505C] text-[14px] leading-relaxed">$79 diagnostic fee, credited toward any repair. Upfront pricing.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Problem -> Solution Narrative */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-24">
          <div className={`flex flex-col ${serviceSlug === 'furnace-repair' ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-[#2E9FE0] mb-5">{service.introHeading}</h2>
              <p className="text-[#42505C] text-[17px] leading-relaxed mb-8">{service.introText}</p>
              
              <ul className="space-y-3">
                {service.symptoms.map((symptom, i) => (
                  <li key={i} className="flex items-start gap-3 text-[#1A2733] text-[16px] font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-[#2E9FE0] flex-shrink-0 mt-0.5" />
                    {symptom}
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full lg:w-[45%]">
              <img src={service.image} alt="Service process" className="w-full aspect-[4/5] object-cover rounded-2xl shadow-lg border border-[#E5E9EC]" />
            </div>
          </div>
        </div>

        {/* What's Included — blue bg matching testimonials */}
        <div style={{ background: "#DDF0FA" }} className="py-20 border-y border-[#2E9FE0]/15">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-[#1A2733] mb-3 text-center">What's included in a {service.name.toLowerCase()} visit</h2>
            <p className="text-center text-[#42505C] font-medium text-[16px] mb-12">Every visit follows the same rigorous process — no shortcuts, no guesswork.</p>
            
            <div className="relative border-l-2 border-[#2E9FE0]/40 ml-4 space-y-10">
              {service.scopeItems.map((item, i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[#2E9FE0] text-white flex items-center justify-center text-[14px] font-bold border-4 border-[#DDF0FA]">
                    {i + 1}
                  </div>
                  <p className="text-[17px] text-[#1A2733] font-semibold pt-1">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & Testimonial */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* Pricing Card */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2733] mb-2">Honest, upfront pricing — always</h2>
              <p className="text-[#42505C] text-[15px] mb-6">No estimates that balloon after the fact. We quote it before we do it.</p>
              <div className="bg-[#DDF0FA] rounded-2xl p-8 border border-[#2E9FE0]/20">
                <p className="text-[#42505C] text-[16px] leading-relaxed mb-6">
                  {service.pricingText}
                </p>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-[#2E9FE0]/20 pb-4">
                    <span className="text-[#1A2733] font-semibold">Diagnostic Fee</span>
                    <span className="text-[#1A2733] font-bold">$79</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[#2E9FE0]/20 pb-4">
                    <span className="text-[#1A2733] font-semibold">Repair Estimates</span>
                    <span className="text-[#1A2733] font-bold">Free with repair</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#1A2733] font-semibold">Replacement Estimates</span>
                    <span className="text-[#1A2733] font-bold">100% Free</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div>
              <h2 className="text-2xl font-bold text-[#1A2733] mb-2">From your neighbors</h2>
              <p className="text-[#42505C] text-[15px] mb-6">Real customers, real results.</p>
              <div className="bg-white rounded-2xl p-8 border border-[#E5E9EC] shadow-sm">
                <div className="flex gap-1 mb-6 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-[18px] text-[#1A2733] leading-relaxed font-semibold mb-8">
                  "{service.testimonialQuote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#DDF0FA] flex items-center justify-center text-[#185FA5] font-bold text-[16px]">
                    {service.testimonialName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-[#1A2733] text-[15px]">{service.testimonialName}</div>
                    <div className="text-[13px] text-[#5C6B77]">{service.testimonialService}</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* FAQ Section — pale orange with floating icons */}
        <div className="relative overflow-hidden" style={{ background: "#FEE8D6" }}>
          <FAQFloatingIcons />
          <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-20 relative z-20">
            <h2 className="text-3xl font-bold text-[#1A2733] text-center mb-3">Frequently asked questions</h2>
            <p className="text-center text-[#42505C] font-medium text-[16px] mb-10">Everything you need to know before you book.</p>
            <FAQAccordion items={service.faqItems} />
          </div>
        </div>

        {/* Related Services */}
        <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-[20px] font-bold text-[#2E9FE0] mb-6 uppercase tracking-wider">You might also need</h2>
          <div className="flex flex-wrap gap-4">
            {service.relatedServices.map((related, i) => (
              <Link 
                key={i} 
                href={`/service/${related.slug}`}
                className="flex items-center gap-2 px-6 py-4 rounded-xl border-2 border-[#C5E4F5] bg-white hover:border-[#2E9FE0] hover:shadow-md transition-all group"
              >
                <span className="text-[#1A2733] font-semibold text-[15px]">{related.name}</span>
                <ArrowRight className="w-4 h-4 text-[#2E9FE0] transform group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>

        <FinalCTASection heading={service.ctaHeading} />
      </main>

      <Footer />
    </div>
  );
}
