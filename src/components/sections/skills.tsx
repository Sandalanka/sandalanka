"use client";

import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SKILLS } from "@/data/skills";
import { useSelectedSkill } from "@/lib/keyboard-store";
import { useWebGL } from "@/lib/webgl";
import { cn } from "@/lib/utils";
import { SectionHeader } from "../section-header";

export default function SkillsSection() {
  const webgl = useWebGL();
  const selected = useSelectedSkill();
  const showGrid = webgl === false;

  return (
    <section
      id="skills"
      className={cn("relative w-full", showGrid ? "flex min-h-screen flex-col justify-center py-24" : "h-screen md:h-[150dvh]")}
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc={showGrid ? "Tools I build with" : "(hint: press a key)"}
        className={showGrid ? "static mb-14" : "mb-0"}
      />

      {!showGrid && (
        <div className="pointer-events-none sticky top-[170px] z-10 mx-auto h-28 max-w-xl px-6 text-center md:top-[210px]">
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.name}
                initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl font-bold md:text-4xl" style={{ color: selected.color }}>
                  {selected.label}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground md:text-base">{selected.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <ul className={showGrid ? "mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" : "sr-only"}>
        {SKILLS.map((skill) => (
          <li
            key={skill.name}
            style={{ "--skill": skill.color } as CSSProperties}
            className="group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-border/60 bg-secondary/20 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--skill)] hover:shadow-[0_10px_40px_-12px_var(--skill)]"
          >
            <span aria-hidden style={{ background: "var(--skill)" }} className="absolute -top-6 h-16 w-16 rounded-full opacity-25 blur-2xl transition-opacity group-hover:opacity-70" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={skill.icon} alt="" width={40} height={40} loading="lazy" className="relative size-10 object-contain" />
            <span className="relative text-center text-sm text-foreground/80">{skill.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
