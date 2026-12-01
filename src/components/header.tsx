"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SOCIALS } from "@/data/socials";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";

const LINKS = [
  { title: "Home", href: "#hero" },
  { title: "Skills", href: "#skills" },
  { title: "Experience", href: "#experience" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];


const ease = [0.76, 0, 0.24, 1] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease, delay: 2.4 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-6 transition-colors duration-300 md:px-10",
          scrolled && !open && "border-b border-white/5 bg-background/60 backdrop-blur-md"
        )}
      >
        <Link href="#hero" onClick={() => setOpen(false)} className="font-display text-lg font-bold tracking-tight">
          {config.name.toLowerCase()}
          <span className="text-muted-foreground">.dev</span>
        </Link>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="group flex items-center gap-3 text-sm uppercase tracking-widest"
        >
          <span className="relative h-5 overflow-hidden">
            <motion.span animate={{ y: open ? "-100%" : 0 }} transition={{ duration: 0.4, ease }} className="flex flex-col">
              <span className="h-5 leading-5">Menu</span>
              <span className="h-5 leading-5">Close</span>
            </motion.span>
          </span>
          <span className="relative flex h-4 w-6 flex-col justify-between">
            <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="h-0.5 w-full bg-foreground" />
            <motion.span animate={{ opacity: open ? 0 : 1 }} className="h-0.5 w-full bg-foreground" />
            <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="h-0.5 w-full bg-foreground" />
          </span>
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.9, ease }}
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0b0b0d] px-6 pb-10 pt-28 md:px-20"
          >
            <ul className="flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 font-display text-5xl font-bold uppercase text-white/40 transition-colors hover:text-white md:text-8xl"
                    >
                      <span className="font-sans text-sm text-white/30">0{i + 1}</span>
                      {link.title}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between"
            >
              <a href={`mailto:${config.email}`} className="text-muted-foreground hover:text-foreground">
                {config.email}
              </a>
              <div className="flex gap-5">
                {SOCIALS.map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-foreground">
                    <Icon size={22} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
