"use client";

import { motion } from "framer-motion";

export default function ProjectionRings() {
  return (
    <div
      className="
        absolute
        left-1/2
        bottom-24
        -translate-x-1/2
        pointer-events-none
      "
    >
      {[320, 420, 540].map((size, i) => (
        <motion.div
          key={size}
          animate={{
            scale: [1, 1.06, 1],
            opacity: [0.15, 0.45, 0.15],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            rounded-full
            border
            border-cyan-400/40
          "
          style={{
            width: size,
            height: size / 4,
            left: -size / 2,
            top: -(size / 8),
          }}
        />
      ))}
    </div>
  );
}