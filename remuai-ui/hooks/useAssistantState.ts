"use client";

import { useState } from "react";

export function useAssistantState() {
  const [state, setState] = useState<
    "booting" |
    "idle" |
    "listening" |
    "thinking" |
    "speaking"
  >("booting");

  return {
    state,
    setState,
  };
}