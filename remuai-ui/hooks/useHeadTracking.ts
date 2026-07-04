"use client";

import { useEffect, useState } from "react";

export default function useHeadTracking() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const x =
        (e.clientY / window.innerHeight - 0.5) *
        -12;

      const y =
        (e.clientX / window.innerWidth - 0.5) *
        20;

      setRotation({
        x,
        y,
      });
    };

    window.addEventListener(
      "mousemove",
      move
    );

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );
  }, []);

  return rotation;
}