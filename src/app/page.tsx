import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import TechMarquee from "@/components/TechMarquee";
import HorizontalShowcase from "@/components/HorizontalShowcase";
import MouseSpotlight from "@/components/MouseSpotlight";
import ScrollProgress from "@/components/ScrollProgress";
import PixelBackground from "@/components/PixelBackground";
import FloatingOrbs from "@/components/FloatingOrbs";
import CRTOverlay from "@/components/CRTOverlay";
import HUD from "@/components/HUD";

export default function Home() {
  return (
    <>
      {/* World + screen effects */}
      <PixelBackground />
      <FloatingOrbs />
      <CRTOverlay />
      <ScrollProgress />
      <MouseSpotlight />
      <HUD />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TechMarquee />
        <About />
        <Work />
        <HorizontalShowcase />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
