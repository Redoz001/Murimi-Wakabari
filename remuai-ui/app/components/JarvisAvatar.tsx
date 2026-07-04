"use client";

import { motion } from "framer-motion";

export default function JarvisAvatar() {
  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden">
      {/* Projection Rings */}
      {[500, 650, 800].map((size, i) => (
        <motion.div
          key={i}
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.18, 0.05, 0.18],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20 + i * 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute rounded-full border border-cyan-400/20"
          style={{
            width: size,
            height: size,
          }}
        />
      ))}

      {/* Glow Behind Face */}
      <motion.div
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="
          absolute
          h-[700px]
          w-[700px]
          rounded-full
          bg-cyan-400/20
          blur-[140px]
        "
      />

      {/* Face PNG */}
      <motion.img
        src="/models/face.png"
        alt="RemuAI"
        animate={{
          y: [0, -10, 0],
          scale: [1, 1.015, 1],
          opacity: [0.92, 1, 0.92],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          relative
          z-20
          w-[520px]
          select-none
          pointer-events-none
          drop-shadow-[0_0_120px_rgba(34,211,238,0.9)]
        "
      />

      {/* Floating Particles */}
      {Array.from({ length: 25 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 4 + (i % 4),
            repeat: Infinity,
          }}
          className="absolute h-1 w-1 rounded-full bg-cyan-300"
          style={{
            left: `${10 + ((i * 7) % 80)}%`,
            top: `${15 + ((i * 11) % 70)}%`,
          }}
        />
      ))}
    </div>
  );
}