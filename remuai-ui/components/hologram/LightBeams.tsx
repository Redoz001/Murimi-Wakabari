"use client";

import { motion } from "framer-motion";

export default function LightBeams() {
  return (
    <>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.05, 0.2, 0.05],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
          }}
          className="
            absolute
            top-0
            bottom-0
            w-px
            bg-cyan-400
          "
          style={{
            left: `${30 + i * 8}%`,
          }}
        />
      ))}
    </>
  );
}