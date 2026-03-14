"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "f2d18d7d-89a6-403f-8544-841837bf656c",
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      
      if (response.status === 200) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 px-6">
      <div className="max-w-5xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-bebas text-5xl tracking-widest text-white mb-2">Get In <span className="text-accent-gold">Touch</span></h2>
          <div className="h-1 w-20 bg-accent-gold mx-auto rounded-full"></div>
          <p className="font-montserrat text-white/60 mt-6 max-w-2xl mx-auto">
            Whether you have a question, a project proposition, or just want to say hi, I&apos;ll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 flex flex-col gap-6"
          >
            <div className="glass-card p-8 flex flex-col gap-6 h-full">
              <h3 className="font-bebas text-2xl tracking-wider text-text-light border-b border-white/10 pb-4">
                Contact Information
              </h3>
              
              <a href="mailto:omkarsijan@gmail.com" className="flex items-center gap-4 text-white/70 hover:text-accent-gold transition-colors group">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-accent-gold/10 transition-colors">
                  <Mail size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-tech text-xs uppercase text-white/40 tracking-wider">Email</span>
                  <span className="font-montserrat text-sm">omkarsijan@gmail.com</span>
                </div>
              </a>

              <a href="https://github.com/omkar777777" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white/70 hover:text-accent-gold transition-colors group">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-accent-gold/10 transition-colors">
                  <Github size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-tech text-xs uppercase text-white/40 tracking-wider">GitHub</span>
                  <span className="font-montserrat text-sm">omkar777777</span>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/omkarsijan/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white/70 hover:text-accent-gold transition-colors group">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-accent-gold/10 transition-colors">
                  <Linkedin size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-tech text-xs uppercase text-white/40 tracking-wider">LinkedIn</span>
                  <span className="font-montserrat text-sm">Omkar Sijan</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 flex flex-col gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-tech text-xs uppercase tracking-wider text-white/50">Name</label>
                  <input
                    id="name"
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-gold focus:bg-white/10 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-tech text-xs uppercase tracking-wider text-white/50">Email</label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-gold focus:bg-white/10 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-tech text-xs uppercase tracking-wider text-white/50">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-accent-gold focus:bg-white/10 transition-all resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || submitStatus === "success"}
                className={`font-tech uppercase tracking-widest text-sm py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 mt-2 ${
                  submitStatus === "success" 
                    ? "bg-green-500/80 text-white cursor-not-allowed" 
                    : isSubmitting 
                    ? "bg-accent-gold/50 cursor-wait text-black"
                    : "bg-accent-gold/90 hover:bg-highlight-gold text-black"
                }`}
              >
                {submitStatus === "success" ? "Message Sent!" : isSubmitting ? "Sending..." : "Send Message"} 
                {submitStatus !== "success" && !isSubmitting && <Send size={16} />}
              </button>
              
              {submitStatus === "error" && (
                <p className="text-red-400 font-montserrat text-sm text-center">Something went wrong. Please try again later.</p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
