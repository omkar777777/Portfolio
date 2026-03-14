"use client";

import { useState } from "react";
import OmLoader from "@/components/animations/OmLoader";
import CyberBackground from "@/components/animations/CyberBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  const [isLoaderDone, setIsLoaderDone] = useState(false);

  return (
    <main className="min-h-screen relative w-full overflow-hidden bg-bg-dark text-text-light selection:bg-accent-gold/30 selection:text-black">
      {/* Starting loader */}
      {!isLoaderDone && <OmLoader onComplete={() => setIsLoaderDone(true)} />}

      {/* Main content fully loaded and animated */}
      <div className={`transition-opacity duration-1000 ${isLoaderDone ? "opacity-100" : "opacity-0"}`}>
        {isLoaderDone && (
          <>
            <CyberBackground />
            <Navbar />
            
            <div className="relative z-10 font-montserrat flex flex-col pt-10">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Certifications />
              <Contact />
              
              <footer className="py-8 text-center text-white/40 font-tech text-xs mt-12 border-t border-white/10 bg-black/50 backdrop-blur-md">
                <p className="tracking-widest uppercase">&copy; {new Date().getFullYear()} Omkar Sijan. All rights reserved.</p>
                <div className="mt-2 flex items-center justify-center gap-1 opacity-70">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-gold mr-1"></span>
                  Secured & Optimized
                </div>
              </footer>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
