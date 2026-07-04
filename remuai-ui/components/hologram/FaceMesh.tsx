"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FaceMesh() {
  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      className="relative"
    >
      <Image
        src="/models/face.png"
        alt="RemuAI Face"
        width={450}
        height={650}
        className="
          opacity-70
          brightness-150
          contrast-125
          saturate-0
          hue-rotate-180
          drop-shadow-[0_0_60px_cyan]
        "
        priority
      />
    </motion.div>
  );
}