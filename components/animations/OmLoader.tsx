"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function OmLoader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide the loader after a few seconds and trigger content display
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 1000); // Wait for fade-out animation
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark"
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <motion.div
        className="text-8xl md:text-9xl text-highlight-gold select-none flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 1, 
          scale: 1,
          textShadow: ["0px 0px 10px #D4AF37", "0px 0px 30px #FFD700", "0px 0px 10px #D4AF37"]
        }}
        transition={{
          opacity: { duration: 1.5, ease: "easeOut" },
          scale: { duration: 1.5, ease: "easeOut" },
          textShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        ॐ
      </motion.div>
    </motion.div>
  );
}
