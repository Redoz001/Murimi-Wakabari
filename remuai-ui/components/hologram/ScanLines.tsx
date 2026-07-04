"use client";

import { motion } from "framer-motion";

export default function ScanLines() {
  return (
    <motion.div
      animate={{
        backgroundPositionY: [
          "0px",
          "120px",
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        absolute
        inset-0
        pointer-events-none
        opacity-20
      "
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(34,211,238,0.5) 3px)",
      }}
    />
  );
}