"use client";

import { motion } from "motion/react";
import { EXPERIENCE } from "@/data/experience";
import { SKILLS } from "@/data/skills";
import { cn } from "@/lib/utils";
import SectionWrapper from "../section-wrapper";
import { SectionHeader } from "../section-header";

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="flex min-h-[120vh] flex-col items-center justify-center py-20">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeader id="experience" title="Experience" desc="My professional journey." className="static mb-12 md:mb-20" />
        <div className="relative flex flex-col gap-8 md:gap-12">
          {EXPERIENCE.map((exp, index) => {
            const active = exp.end === "Present";
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="group rounded-xl border border-border bg-card/80 p-6 shadow-sm backdrop-blur-sm transition hover:border-primary/20 hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold tracking-tight">{exp.title}</h3>
                    <p className="text-base text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className={cn("flex items-center gap-2.5 text-xs", active ? "text-foreground" : "text-muted-foreground")}>
                    <span className="relative flex size-2">
                      {active && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />}
                      <span className={cn("relative size-2 rounded-full", active ? "bg-emerald-500" : "border border-muted-foreground/50")} />
                    </span>
                    {exp.start} - {exp.end}
                  </span>
                </div>
                <ul className="ml-4 mt-5 list-outside list-disc space-y-2 leading-relaxed text-muted-foreground">
                  {exp.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.skills.map((name) => {
                    const skill = SKILLS.find((s) => s.name === name);
                    if (!skill) return null;
                    return (
                      <span key={name} className="inline-flex items-center gap-1.5 rounded-md bg-secondary/40 px-2.5 py-0.5 text-xs text-muted-foreground">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={skill.icon} alt="" className="h-3.5 w-3.5 object-contain opacity-60 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" />
                        {skill.label}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
