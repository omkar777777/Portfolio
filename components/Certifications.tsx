"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";

export default function Certifications() {
  const certs = [
    { title: "Cybersecurity Analyst Job Simulation", issuer: "Forage" },
    { title: "Ethics & Privacy: Digital Forensics", issuer: "Infosys Springboard" },
    { title: "IEEE Xplore Training", issuer: "IEEE" },
    { title: "Ethical Hacking", issuer: "NPTEL" },
    { title: "Cisco Packet Tracer", issuer: "Cisco Networking Academy" },
    { title: "Data Science with Python", issuer: "Techmaghi" }
  ];

  return (
    <section id="certifications" className="py-24 relative z-10 px-6 bg-black/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-bebas text-5xl tracking-widest text-white mb-2">Licenses & <span className="text-accent-gold">Certifications</span></h2>
          <div className="h-1 w-20 bg-accent-gold mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card p-6 flex items-start gap-4 group hover:border-accent-gold/40 transition-colors cursor-default"
            >
              <div className="mt-1 p-2 bg-white/5 rounded-full text-accent-gold group-hover:scale-110 group-hover:bg-accent-gold/10 transition-all">
                <Award size={20} />
              </div>
              <div>
                <h3 className="font-montserrat font-bold text-white/90 text-sm mb-1 leading-snug group-hover:text-white transition-colors">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-1 font-tech tracking-wider text-xs text-white/50 uppercase">
                  <CheckCircle2 size={10} className="text-highlight-gold" />
                  {cert.issuer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
