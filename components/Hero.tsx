"use client";

import { motion } from "framer-motion";
import { Download, Terminal, Github, Linkedin, ArrowRight } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative z-10 px-6">
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 items-center"
        >
          <div className="flex flex-col">
            <h2 className="text-accent-gold font-tech mb-2 tracking-wider">Hello, I am</h2>
            <h1 className="font-bebas text-6xl md:text-8xl tracking-wider text-text-light drop-shadow-lg">
              Omkar Sijan
            </h1>
          </div>

          <div className="font-montserrat text-xl text-white/80 h-16 md:h-8">
            <TypeAnimation
              sequence={[
                "Cybersecurity Student",
                1000,
                "Developer",
                1000,
                "Network Security Enthusiast",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-semibold text-highlight-gold"
            />
          </div>

          <p className="font-montserrat text-white/60 max-w-xl leading-relaxed mx-auto text-lg">
            Building practical security solutions and modular cybersecurity frameworks. Dedicated to protecting digital ecosystems.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button 
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="glass-card hover:bg-white/10 px-6 py-3 flex items-center gap-2 font-montserrat uppercase tracking-wider text-sm text-accent-gold transition-colors"
            >
              View Projects <ArrowRight size={16} />
            </button>
            <a 
              href="/Omkar_resume.pdf" 
              target="_blank"
              rel="noreferrer"
              className="glass-card hover:bg-white/10 px-6 py-3 flex items-center gap-2 font-montserrat uppercase tracking-wider text-sm transition-colors text-white"
            >
              Resume <Download size={16} />
            </a>
            <a href="https://github.com/omkar777777" target="_blank" rel="noreferrer" className="glass-card flex items-center justify-center w-12 h-12 hover:text-accent-gold transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/omkarsijan/" target="_blank" rel="noreferrer" className="glass-card flex items-center justify-center w-12 h-12 hover:text-accent-gold transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
