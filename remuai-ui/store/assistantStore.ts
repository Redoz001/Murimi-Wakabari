import { create } from "zustand";

export type AssistantState =
  | "booting"
  | "idle"
  | "listening"
  | "thinking"
  | "speaking";

interface AssistantStore {
  state: AssistantState;
  setState: (state: AssistantState) => void;
}

export const useAssistantStore =
  create<AssistantStore>((set) => ({
    state: "booting",
    setState: (state) =>
      set({ state }),
  }));