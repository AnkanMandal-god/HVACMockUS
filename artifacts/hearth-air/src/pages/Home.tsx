import { Navigation } from "@/components/home/Navigation";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Services } from "@/components/home/Services";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServiceArea } from "@/components/home/ServiceArea";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA, Footer } from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navigation />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyChooseUs />
        <ServiceArea />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
