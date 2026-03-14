"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Container, Engine } from "@tsparticles/engine";

export default function CyberBackground() {
  const [init, setInit] = useState(false);
  const [isCyberZone, setIsCyberZone] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine: Engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const skillsSection = document.getElementById("skills");
      if (skillsSection) {
        const top = skillsSection.getBoundingClientRect().top;
        if (top < window.innerHeight / 2) {
          setIsCyberZone(true);
        } else {
          setIsCyberZone(false);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {
    console.log("Background initialized");
  };

  if (!init) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none w-screen h-screen">
      <Particles
        id="tsparticles"
        particlesLoaded={particlesLoaded}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          particles: {
            color: { value: isCyberZone ? "#00FF00" : "#D4AF37" }, // Green matrix vs Gold network
            links: {
              color: isCyberZone ? "#00FF00" : "#D4AF37",
              distance: 150,
              enable: !isCyberZone, // Disable links in cyber zone for rain effect
              opacity: 0.3,
              width: 1,
            },
            move: {
              direction: isCyberZone ? "bottom" : "none",
              enable: true,
              outModes: { default: "out" },
              random: false,
              speed: isCyberZone ? 3 : 1,
              straight: isCyberZone,
            },
            number: { value: isCyberZone ? 100 : 60 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } },
          },
          detectRetina: true,
        }}
      />
    </div>
  );
}
