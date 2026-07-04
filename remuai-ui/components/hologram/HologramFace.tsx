"use client";

import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

type Mood = "idle" | "listening" | "thinking";

export default function HologramFace() {
  const blinkControls = useAnimation();
  const [mood, setMood] = useState<Mood>("idle");

  /* =========================
     NATURAL BLINK SYSTEM
  ========================= */
  useEffect(() => {
    let active = true;

    const loop = async () => {
      while (active) {
        const wait = Math.random() * 4 + 2.5;

        await new Promise((r) => setTimeout(r, wait * 1000));

        await blinkControls.start({
          scaleY: 1,
          transition: { duration: 0.08 },
        });

        await blinkControls.start({
          scaleY: 0,
          transition: { duration: 0.12 },
        });
      }
    };

    loop();

    return () => {
      active = false;
    };
  }, [blinkControls]);

  /* =========================
     MOOD SIMULATION (placeholder hooks)
  ========================= */
  useEffect(() => {
    const interval = setInterval(() => {
      const states: Mood[] = ["idle", "listening", "thinking"];
      setMood(states[Math.floor(Math.random() * states.length)]);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  /* =========================
     VISUAL VARIANTS
  ========================= */
  const glowIntensity =
    mood === "thinking" ? "bg-cyan-300/40" : "bg-cyan-300/25";

  return (
    <div className="relative w-[600px] h-[600px] mx-auto overflow-hidden">
      {/* FLOATING CORE */}
      <motion.div
        className="relative w-full h-full"
        animate={{
          y: [-4, 4, -4],
          scale: mood === "listening" ? 1.02 : 1,
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* =========================
            BASE FACE IMAGE
        ========================= */}
        <Image
          src="/avatar.png"
          alt="RemuAI Core"
          fill
          className="object-contain"
          priority
        />

        {/* =========================
            HOLOGRAM GLOW FIELD
        ========================= */}
        <div className="absolute inset-0 bg-cyan-400/5 blur-2xl pointer-events-none" />

        {/* =========================
            EYE ENERGY LAYER
        ========================= */}
        <div className={`absolute left-[160px] top-[255px] w-16 h-5 rounded-full blur-md mix-blend-screen ${glowIntensity}`} />
        <div className={`absolute right-[160px] top-[255px] w-16 h-5 rounded-full blur-md mix-blend-screen ${glowIntensity}`} />

        {/* =========================
            PUPIL TRACKING (AI gaze)
        ========================= */}
        <motion.div
          className="absolute left-[168px] top-[258px] w-3 h-3 rounded-full bg-cyan-200"
          animate={{
            x: [-2, 2, -2],
            y: [-1, 1, -1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute right-[168px] top-[258px] w-3 h-3 rounded-full bg-cyan-200"
          animate={{
            x: [2, -2, 2],
            y: [1, -1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* =========================
            LEFT EYELID (REAL MASKED BLINK)
        ========================= */}
        <div className="absolute left-[160px] top-[255px] w-16 h-5 overflow-hidden">
          <motion.div
            animate={blinkControls}
            initial={{ scaleY: 0 }}
            className="w-full h-full bg-black/90 origin-top"
          />
        </div>

        {/* RIGHT EYELID */}
        <div className="absolute right-[160px] top-[255px] w-16 h-5 overflow-hidden">
          <motion.div
            animate={blinkControls}
            initial={{ scaleY: 0 }}
            className="w-full h-full bg-black/90 origin-top"
          />
        </div>

        {/* =========================
            SCANLINE EFFECT (HOLOGRAM FEEL)
        ========================= */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-300/10 to-transparent"
          animate={{ y: [-600, 600] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>
    </div>
  );
}