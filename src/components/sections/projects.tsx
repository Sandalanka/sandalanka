"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import projects, { type Project } from "@/data/projects";
import { SKILLS } from "@/data/skills";
import SectionWrapper from "../section-wrapper";
import { SectionHeader } from "../section-header";

function Preview({ project, hovered }: { project: Project; hovered: boolean }) {
  const [a, b] = project.gradient;
  return (
    <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-500" style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }} />
      ) : (
        // generated "browser window" mock-up
        <motion.div
          animate={{ y: hovered ? -10 : 0, rotate: hovered ? -1 : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-x-[12%] top-[16%] bottom-[-10%] overflow-hidden rounded-lg border border-white/15 bg-black/40 shadow-2xl backdrop-blur"
        >
          <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="size-2 rounded-full bg-red-400/80" />
            <span className="size-2 rounded-full bg-yellow-400/80" />
            <span className="size-2 rounded-full bg-green-400/80" />
          </div>
          <div className="space-y-2 p-4">
            <div className="h-3 w-1/2 rounded bg-white/30" />
            <div className="h-2 w-3/4 rounded bg-white/15" />
            <div className="h-2 w-2/3 rounded bg-white/15" />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-10 rounded bg-white/10" />
              <div className="h-10 rounded bg-white/10" />
              <div className="h-10 rounded bg-white/10" />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative mx-auto aspect-[3/2] w-full max-w-[400px] overflow-hidden rounded-lg text-left ring-1 ring-white/5"
    >
      <Preview project={project} hovered={hovered} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-24 flex-col items-start justify-end bg-gradient-to-t from-background via-background/80 to-transparent p-4">
        <span className="text-lg [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">{project.title}</span>
        <span className="rounded-lg bg-primary px-2 text-xs text-primary-foreground">{project.category}</span>
      </div>
    </button>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      data-lenis-prevent
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ y: 40, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-border bg-background md:max-w-3xl md:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <h4 className="truncate font-display text-xl font-bold md:text-2xl">{project.title}</h4>
            <span className="shrink-0 rounded-full border border-border px-3 py-0.5 text-[11px] uppercase tracking-widest text-muted-foreground">{project.category}</span>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-6 md:px-8">
          <div className="relative mb-6 aspect-[16/7] overflow-hidden rounded-lg">
            <Preview project={project} hovered={false} />
          </div>
          {project.role && <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{project.role}</p>}
          <p className="text-lg text-foreground">{project.summary}</p>
          <ul className="ml-4 mt-4 list-disc space-y-2 text-muted-foreground">
            {project.description.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Tech stack</span>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.skills.map((name) => {
              const s = SKILLS.find((k) => k.name === name);
              return (
                <span key={name} title={s?.label ?? name} className="flex items-center gap-2 rounded-full border border-border bg-secondary/30 px-3 py-1 text-sm">
                  {s && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.icon} alt="" className="size-4" />
                  )}
                  {s?.label ?? name}
                </span>
              );
            })}
          </div>
          <div className="mt-8 flex gap-3">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm text-primary-foreground hover:bg-primary/80">
                Visit <ArrowUpRight size={14} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm hover:bg-secondary">
                <SiGithub size={14} /> Source
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <SectionWrapper id="projects" className="mx-auto max-w-7xl px-4 md:min-h-[130vh]">
      <SectionHeader id="projects" title="Projects" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => setOpen(p)} />
        ))}
      </div>
      <AnimatePresence>{open && <ProjectDialog project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </SectionWrapper>
  );
}
