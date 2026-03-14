"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Server, Lock } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10 px-6">
      <div className="max-w-4xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-bebas text-5xl tracking-widest text-white mb-2">About <span className="text-accent-gold">Me</span></h2>
          <div className="h-1 w-20 bg-accent-gold mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 md:p-12 relative overflow-hidden group"
        >
          {/* Subtle background glow on hover */}
          <div className="absolute inset-0 bg-accent-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="relative z-10 font-montserrat text-white/80 text-lg leading-relaxed space-y-6">
            <p>
              I am a fourth-year Computer Science Engineering student specializing in Cybersecurity. I have a strong passion for networks, software development, and understanding the intricate mechanics of digital defense mechanisms.
            </p>
            <p>
              My work primarily focuses on building practical cybersecurity solutions, such as modular security systems and threat-intelligence tools. I am actively seeking opportunities in security, development, and operations to further gain industry experience and protect critical infrastructure.
            </p>
            <p>
              I am particularly interested in network security, digital forensics, cryptography, and secure software development.
            </p>
          </div>

          {/* Decorative Icons */}
          <div className="flex justify-center gap-8 mt-10 pt-8 border-t border-white/10 relative z-10">
            <div className="flex flex-col items-center gap-2 text-white/50 group-hover:text-accent-gold transition-colors duration-300">
              <ShieldCheck size={32} />
              <span className="font-tech text-xs">Defense</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-white/50 group-hover:text-accent-gold transition-colors duration-300 delay-75">
              <Server size={32} />
              <span className="font-tech text-xs">Infrastructure</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-white/50 group-hover:text-accent-gold transition-colors duration-300 delay-150">
              <Lock size={32} />
              <span className="font-tech text-xs">Cryptography</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
