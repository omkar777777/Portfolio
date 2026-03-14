"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Publicity Lead",
      organization: "Cyber Security Association",
      period: "Present",
      responsibilities: [
        "Led publicity initiatives for cybersecurity events",
        "Coordinated digital promotions"
      ]
    },
    {
      role: "Media Lead",
      organization: "National Service Scheme (NSS)",
      period: "2024 – 2025",
      responsibilities: [
        "Handled media coverage and event promotion",
        "Managed digital documentation"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10 px-6">
      <div className="max-w-4xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-bebas text-5xl tracking-widest text-white mb-2">Leadership & <span className="text-accent-gold">Experience</span></h2>
          <div className="h-1 w-20 bg-accent-gold mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l-2 border-accent-gold/50 ml-6 md:ml-0 md:pl-10 space-y-12 pb-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="absolute -left-[35px] md:-left-[51px] top-1.5 h-6 w-6 rounded-full border-[4px] border-bg-dark bg-highlight-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
              
              <div className="glass-card p-6 md:p-8 relative group hover:bg-white/10 transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-bebas text-2xl text-text-light mb-1">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-white/50 font-montserrat text-sm">
                      <Briefcase size={14} />
                      <span className="uppercase tracking-wider text-xs">{exp.organization}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 font-tech text-accent-gold text-sm bg-accent-gold/10 px-3 py-1 rounded-full w-fit">
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-3 mt-6">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex flex-col sm:flex-row sm:items-center gap-3 font-montserrat text-white/80 text-sm">
                      <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white/30" />
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
