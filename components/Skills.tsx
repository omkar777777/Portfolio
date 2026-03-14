"use client";

import { motion } from "framer-motion";
import { Code2, ShieldAlert, Wrench, MonitorDot } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Development",
      icon: <Code2 className="text-accent-gold w-6 h-6" />,
      skills: ["Python", "Flask", "Java", "JavaScript", "React", "React Native", "HTML", "CSS"],
    },
    {
      title: "Cybersecurity Domains",
      icon: <ShieldAlert className="text-accent-gold w-6 h-6" />,
      skills: ["Cryptography", "Steganography", "Steganalysis", "Digital Forensics", "Network Security", "Security Algorithms"],
    },
    {
      title: "Security Tools",
      icon: <Wrench className="text-accent-gold w-6 h-6" />,
      skills: ["Wireshark", "Nmap", "Hydra", "Burp Suite", "Hashcat", "John the Ripper", "Volatility", "Autopsy", "FTK Imager", "Steghide", "WPScan"],
    },
    {
      title: "Operating Systems",
      icon: <MonitorDot className="text-accent-gold w-6 h-6" />,
      skills: ["Linux", "Kali Linux", "Ubuntu", "Debian", "Windows"],
    },
  ];

  return (
    <section id="skills" className="py-24 relative z-10 px-6">
      <div className="max-w-7xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-bebas text-5xl tracking-widest text-white mb-2">Technical <span className="text-accent-gold">Skills</span></h2>
          <div className="h-1 w-20 bg-accent-gold mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 flex flex-col group hover:bg-white/10 transition-colors duration-300"
            >
              <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                <div className="p-3 bg-white/5 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </div>
                <h3 className="font-bebas text-2xl tracking-wider text-text-light">{cat.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="font-tech text-sm px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-white/80 hover:text-accent-gold hover:border-accent-gold/50 cursor-default transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
