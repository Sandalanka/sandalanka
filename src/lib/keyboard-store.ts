"use client";

import { useSyncExternalStore } from "react";
import type { Skill } from "@/data/skills";

// Tiny shared store: the 3D scene writes the active key, the HTML overlay reads it.
let selected: Skill | null = null;
const listeners = new Set<() => void>();

export function setSelectedSkill(skill: Skill | null) {
  if (selected === skill) return;
  selected = skill;
  listeners.forEach((l) => l());
}

export function useSelectedSkill() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => selected,
    () => null
  );
}
