"use client";

import { motion } from "framer-motion";
import { FolderGit2, Link } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "DeepTrace – Modular Cybersecurity Framework",
      role: "Team Lead",
      period: "2025-26",
      description: "A modular cybersecurity framework integrating multiple security layers including cryptography, steganography, watermarking, and steganalysis.",
      features: [
        "User-selectable modules",
        "Layered security architecture",
        "Web and mobile accessibility",
        "Security analysis feedback system"
      ],
      technologies: ["Python", "Flask", "React", "Security Algorithms"]
    },
    {
      title: "SafeLink – Chrome Extension",
      role: "Developer",
      period: "2024",
      description: "A phishing detection extension that scans URLs, IP addresses, and open ports.",
      features: [
        "Real-time phishing detection",
        "Threat intelligence integration",
        "API-based scanning"
      ],
      technologies: ["JavaScript", "Chrome Extension API", "Supabase", "HTML", "CSS"],
      apis: ["VirusTotal", "Shodan InternetDB", "Google DNS", "Groq LLM"]
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10 px-6 bg-black/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-bebas text-5xl tracking-widest text-white mb-2">Featured <span className="text-accent-gold">Projects</span></h2>
          <div className="h-1 w-20 bg-accent-gold mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden"
            >
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bebas text-3xl text-text-light mb-1">{project.title.split("–")[0]}</h3>
                    <p className="font-montserrat text-sm text-accent-gold mb-2">{project.title.split("–")[1] && `– ${project.title.split("–")[1].trim()}`}</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-full text-white/50 group-hover:text-accent-gold transition-colors">
                    <FolderGit2 size={24} />
                  </div>
                </div>
                
                <p className="font-montserrat text-white/80 text-base mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6 h-px w-full bg-white/10" />

                <div className="mb-6">
                  <h4 className="font-tech text-sm text-white/50 mb-3 uppercase tracking-wider">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map(feat => (
                      <li key={feat} className="flex items-center gap-2 font-montserrat text-sm text-white/90">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.apis && (
                  <div className="mb-6">
                    <h4 className="font-tech text-sm text-white/50 mb-3 uppercase tracking-wider">APIs & Integrations</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.apis.map(api => (
                        <span key={api} className="flex items-center gap-1 font-tech text-xs px-2 py-1 rounded bg-black/40 text-highlight-gold border border-highlight-gold/20">
                          <Link size={10} /> {api}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-tech text-sm text-white/50 mb-3 uppercase tracking-wider">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(tech => (
                      <span key={tech} className="font-tech text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/90">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
