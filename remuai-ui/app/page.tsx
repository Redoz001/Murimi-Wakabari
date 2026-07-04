"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import Background from "@/components/hologram/Background";
import Particles from "@/components/hologram/Particles";
import Aura from "@/components/hologram/Aura";
import LightBeams from "@/components/hologram/LightBeams";
import ScanLines from "@/components/hologram/ScanLines";
import ProjectionRings from "@/components/hologram/ProjectionRings";
import Platform from "@/components/hologram/Platform";
import VoiceController from "@/components/voice/VoiceController";

type AIState = "idle" | "listening" | "thinking" | "speaking";

export default function Home() {
  const [state, setState] = useState<AIState>("idle");
  const [energy, setEnergy] = useState(0.5);

  // -------------------------
  // SIMULATED "AI BREATHING BRAIN"
  // -------------------------
  useEffect(() => {
    const interval = setInterval(() => {
      setEnergy(0.3 + Math.random() * 0.7);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // -------------------------
  // SIMULATED STATE CHANGES (replace with real AI later)
  // -------------------------
  useEffect(() => {
    const loop = setInterval(() => {
      const states: AIState[] = [
        "idle",
        "listening",
        "thinking",
        "speaking",
      ];

      setState(states[Math.floor(Math.random() * states.length)]);
    }, 5000);

    return () => clearInterval(loop);
  }, []);

  // -------------------------
  // STATE-DRIVEN VISUAL SYSTEM
  // -------------------------
  const stateGlow =
    state === "thinking"
      ? "rgba(0,255,255,0.4)"
      : state === "speaking"
      ? "rgba(0,200,255,0.35)"
      : "rgba(0,255,255,0.15)";

  return (
    <main className="relative h-screen overflow-hidden bg-black">

      {/* Voice Controller */}
      <VoiceController />

      {/* ENVIRONMENT */}
      <Background />
      <Particles />
      <Aura />
      <LightBeams />
      <ScanLines />
      <ProjectionRings />
      <Platform />

      {/* =========================
          AI CORE (THE "CONSCIOUS ENTITY")
      ========================= */}
      <div className="absolute inset-0 flex items-center justify-center">

        <motion.div
          className="relative"
          animate={{
            y: [-6, 6, -6],
            scale: [1, 1 + energy * 0.02, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >

          {/* -------------------------
              "THOUGHT FIELD"
          ------------------------- */}
          <motion.div
            className="absolute inset-0 blur-3xl mix-blend-screen"
            animate={{
              backgroundColor: stateGlow,
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
            }}
          />

          {/* -------------------------
              FACE CORE
          ------------------------- */}
          <Image
            src="/models/face.png"
            alt="AI Core"
            width={500}
            height={500}
            priority
            className="object-contain"
          />

          {/* -------------------------
              ATTENTION / AWARENESS LAYER
          ------------------------- */}
          <motion.div
            className="absolute inset-0"
            animate={{
              filter: [
                `brightness(${0.9 + energy * 0.3})`,
                `brightness(${1.1 + energy * 0.4})`,
                `brightness(${0.9 + energy * 0.3})`,
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />

          {/* -------------------------
              FOCUS FIELD
          ------------------------- */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              boxShadow: [
                `0 0 0px ${stateGlow}`,
                `0 0 60px ${stateGlow}`,
                `0 0 0px ${stateGlow}`,
              ],
            }}
            transition={{
              duration: state === "thinking" ? 1.5 : 3,
              repeat: Infinity,
            }}
          />

          {/* -------------------------
              MICRO MOTION
          ------------------------- */}
          <motion.div
            className="absolute inset-0"
            animate={{
              rotateZ: [-0.5, 0.5, -0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
          />

        </motion.div>
      </div>

    </main>
  );
}