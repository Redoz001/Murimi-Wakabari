"use client";

import { motion } from "framer-motion";

export default function Aura() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.05, 1],
        opacity: [0.15, 0.3, 0.15],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
      }}
      className="
        absolute
        left-1/2
        top-1/2
        h-[600px]
        w-[600px]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-cyan-500/10
        blur-[150px]
      "
    />
  );
}