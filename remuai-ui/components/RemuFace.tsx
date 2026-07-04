"use client";

import { motion } from "framer-motion";

export default function RemuFace() {
  return (
    <div className="relative flex flex-col items-center justify-center">
      {[...Array(30)].map((_, i) => (
  <motion.div
    key={i}
    animate={{
      y: [-20, 20, -20],
      opacity: [0.2, 1, 0.2],
    }}
    transition={{
      duration: 3 + (i % 5),
      repeat: Infinity,
      delay: i * 0.1,
    }}
    className="
      absolute
      h-1
      w-1
      rounded-full
      bg-cyan-300
      shadow-[0_0_15px_cyan]
    "
    style={{
      left: `${(i * 37) % 800}px`,
      top: `${(i * 91) % 800}px`,
    }}
  />
))}
      {/* Outer glow */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          h-[420px]
          w-[420px]
          rounded-full
          bg-cyan-500/10
          blur-3xl
        "
      />

      {/* Head */}
      <motion.div
        animate={{
  y: [-8, 8, -8],
  scale: [1, 1.02, 1],
}}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
          relative
          h-[500px]
          w-[360px]
          rounded-[45%]
          border
          border-cyan-400/40
          bg-cyan-500/5
          shadow-[0_0_80px_rgba(0,255,255,0.4)]
          backdrop-blur-md
        "
      >
        {/* Platform */}
<div className="relative mt-12">
  <motion.div
    animate={{
      scale: [1, 1.05, 1],
      opacity: [0.5, 1, 0.5],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
    }}
    className="
      absolute
      left-1/2
      top-1/2
      h-40
      w-40
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      border
      border-cyan-400/60
    "
  />

  <motion.div
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.7, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
    }}
    className="
      absolute
      left-1/2
      top-1/2
      h-64
      w-64
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      border
      border-cyan-500/40
    "
  />

  <div
    className="
      h-12
      w-12
      rounded-full
      bg-cyan-300
      shadow-[0_0_80px_cyan]
    "
  />
</div>
      <p className="mt-12 text-3xl text-cyan-300">
  Listening...
</p>
        <div className="mt-6 flex gap-3">
  {[...Array(12)].map((_, i) => (
    <motion.div
      key={i}
      animate={{
        height: [8, 30, 8],
      }}
      transition={{
        duration: 1,
        repeat: Infinity,
        delay: i * 0.05,
      }}
      className="
        w-1
        rounded-full
        bg-cyan-300
        shadow-[0_0_15px_cyan]
      "
    />
  ))}
</div>  
        {/* Left eye */}
        <motion.div
          animate={{
  scaleY: [1, 1, 0.1, 1, 1],
  opacity: [0.5, 1, 1, 1, 0.5],
}}
          transition={{
  duration: 4,
  repeat: Infinity,
}}
          className="
            absolute
            left-[85px]
            top-[170px]
            h-3
            w-10
            rounded-full
            bg-cyan-300
            shadow-[0_0_40px_cyan]
          "
        />

        {/* Right eye */}
        <motion.div
          animate={{
  scaleY: [1, 1, 0.1, 1, 1],
  opacity: [0.5, 1, 1, 1, 0.5],
}}
          transition={{
  duration: 4,
  repeat: Infinity,
}}
          className="
            absolute
            right-[85px]
            top-[170px]
            h-3
            w-10
            rounded-full
            bg-cyan-300
            shadow-[0_0_40px_cyan]
          "
        />

        {/* Mouth */}
        <motion.div
          animate={{
            scaleX: [1, 1.2, 1],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
          }}
          className="
            absolute
            bottom-[120px]
            left-1/2
            h-2
            w-24
            -translate-x-1/2
            rounded-full
            bg-cyan-300
            shadow-[0_0_30px_cyan]
          "
        />
      </motion.div>
    </div>
  );
}