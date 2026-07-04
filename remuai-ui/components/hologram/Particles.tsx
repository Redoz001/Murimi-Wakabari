"use client";

import { motion } from "framer-motion";

const particles = [
  { left: 10, top: 20, duration: 4 },
  { left: 20, top: 80, duration: 5 },
  { left: 30, top: 60, duration: 6 },
  { left: 40, top: 30, duration: 7 },
  { left: 50, top: 15, duration: 4 },
  { left: 60, top: 75, duration: 5 },
  { left: 70, top: 40, duration: 6 },
  { left: 80, top: 20, duration: 7 },
  { left: 90, top: 60, duration: 4 },
  { left: 15, top: 45, duration: 5 },
  { left: 25, top: 10, duration: 6 },
  { left: 35, top: 85, duration: 7 },
  { left: 45, top: 55, duration: 4 },
  { left: 55, top: 35, duration: 5 },
  { left: 65, top: 90, duration: 6 },
  { left: 75, top: 50, duration: 7 },
  { left: 85, top: 25, duration: 4 },
  { left: 95, top: 70, duration: 5 },
  { left: 5, top: 65, duration: 6 },
  { left: 12, top: 32, duration: 7 },
  { left: 28, top: 48, duration: 4 },
  { left: 58, top: 22, duration: 5 },
  { left: 72, top: 82, duration: 6 },
  { left: 88, top: 12, duration: 7 },
  { left: 98, top: 90, duration: 4 },
];

export default function Particles() {
  return (
    <>
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            h-1
            w-1
            rounded-full
            bg-cyan-300
            shadow-[0_0_12px_rgba(34,211,238,1)]
          "
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
        />
      ))}
    </>
  );
}