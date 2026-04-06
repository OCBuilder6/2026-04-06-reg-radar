import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import LiveScanner from "@/components/LiveScanner";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <main className="bg-white text-slate-900 font-sans">
      <Nav />
      <Hero />
      <Features />
      <HowItWorks />
      <LiveScanner />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
