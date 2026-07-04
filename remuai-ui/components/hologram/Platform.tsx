"use client";

import { motion } from "framer-motion";

export default function Platform() {
  return (
    <div className="absolute bottom-20 flex items-center justify-center">

      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          h-48
          w-48
          rounded-full
          border
          border-cyan-400
          shadow-[0_0_80px_rgba(34,211,238,0.9)]
        "
      />

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          h-56
          w-56
          rounded-full
          border-2
          border-cyan-300/60
        "
      />

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          h-64
          w-64
          rounded-full
          border
          border-cyan-500/40
        "
      />
    </div>
  );
}