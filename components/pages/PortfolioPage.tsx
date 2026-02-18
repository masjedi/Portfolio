"use client";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Workflow from "@/components/sections/Workflow";
import Stack from "@/components/sections/Stack";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import AnimatedBackground from "@/components/shared/AnimatedBackground";
import { useScrollAnimations } from "@/components/shared/useScrollAnimations";
import { useNavbarScroll } from "@/components/shared/useNavbarScroll";

export default function PortfolioPage() {
  useScrollAnimations();
  const { appRef, navbarRef } = useNavbarScroll();

  return (
    <div ref={appRef} id="app" className="h-full overflow-auto">
      <AnimatedBackground />
      <Navbar navbarRef={navbarRef} appRef={appRef} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Workflow />
        <Stack />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
