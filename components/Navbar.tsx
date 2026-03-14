"use client";

import { useState, useEffect } from "react";
import { Search, Menu, ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience", "Certifications", "Contact"];

const KEYWORD_MAP: Record<string, string> = {
  deeptrace: "projects",
  safelink: "projects",
  python: "skills",
  flask: "skills",
  react: "skills",
  "react native": "skills",
  wireshark: "skills",
  "burp suite": "skills",
  steganography: "skills",
  cryptography: "skills",
  hashcat: "skills",
  cybersecurity: "about",
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id.toLowerCase());
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.toLowerCase().trim();
    
    // Check direct section match
    if (NAV_LINKS.map((l) => l.toLowerCase()).includes(query)) {
      scrollToSection(query);
      setSearchQuery("");
      return;
    }

    // Check keyword map
    for (const [key, section] of Object.entries(KEYWORD_MAP)) {
      if (key.includes(query) || query.includes(key)) {
        scrollToSection(section);
        setSearchQuery("");
        return;
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-4">
      <div className="max-w-7xl mx-auto glass-card border border-white/15 px-6 py-3 flex items-center justify-between rounded-full bg-white/5 backdrop-blur-md">
        
        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection("home")}>
          <span className="font-bebas text-2xl tracking-widest text-white hover:text-accent-gold transition-colors duration-300">
            OMKAR
          </span>
        </div>

        {/* Desktop Layout - Search & Menu on Right */}
        <div className="hidden md:flex items-center gap-8">
          {/* Search */}
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/50 group-focus-within:text-accent-gold transition-colors">
              <Search size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, projects..."
              className="bg-white/5 border border-white/10 rounded-full py-1.5 pl-9 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-all w-64"
            />
          </form>

          {/* Menu Dropdown Toggle */}
          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-accent-gold/50 text-white hover:text-accent-gold transition-colors"
            >
              <Menu size={18} />
            </button>

            {/* Dropdown Options */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-4 w-48 glass-card border flex flex-col p-2 top-full"
                >
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link}
                      onClick={() => {
                        scrollToSection(link);
                        setIsMenuOpen(false);
                      }}
                      className="text-left px-4 py-2 hover:bg-white/10 rounded-md text-sm text-white/80 hover:text-accent-gold transition-all"
                    >
                      {link}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card mt-2 rounded-2xl overflow-hidden"
          >
            <form onSubmit={handleSearch} className="relative p-4 border-b border-white/10">
              <div className="absolute inset-y-0 left-4 pl-3 flex items-center pointer-events-none text-white/50">
                <Search size={16} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-gold w-full"
              />
            </form>
            <div className="flex flex-col p-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() => {
                    scrollToSection(link);
                    setIsMenuOpen(false);
                  }}
                  className="text-left px-4 py-3 hover:bg-white/10 rounded-md text-sm text-white/80 transition-all font-montserrat uppercase tracking-wider"
                >
                  {link}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
