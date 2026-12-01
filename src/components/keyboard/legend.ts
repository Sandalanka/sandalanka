import * as THREE from "three";
import type { Skill } from "@/data/skills";

/** Draws a keycap legend (big abbreviation, skill name, shortcut letter) to a texture. */
export function makeLegendTexture(skill: Skill, shortcut: string) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const root = getComputedStyle(document.documentElement);
  const display = root.getPropertyValue("--font-display").trim() || "sans-serif";
  const sans = root.getPropertyValue("--font-sans").trim() || "sans-serif";
  const ink = skill.legend ?? "#ffffff";

  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const fontSize = skill.abbr.length > 2 ? 78 : 104;
  ctx.font = `700 ${fontSize}px ${display}`;
  ctx.fillText(skill.abbr, size / 2, size / 2 - 8);

  ctx.globalAlpha = 0.8;
  ctx.font = `600 24px ${sans}`;
  ctx.fillText(skill.label, size / 2, size - 34);

  ctx.globalAlpha = 0.55;
  ctx.textAlign = "left";
  ctx.font = `600 26px ${sans}`;
  ctx.fillText(shortcut, 18, 30);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
