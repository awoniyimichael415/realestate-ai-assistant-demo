import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import DemoSection from "@/components/DemoSection";
import CTA from "@/components/CTA";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

export default function Home() {
  return (
    <main className="flex flex-col items-center w-full">
      <Header />
      <Hero />
      <HowItWorks />
      <Benefits />
      <DemoSection />
      <CTA />
      <Footer />
      <ChatWidget />
    </main>
  );
}
