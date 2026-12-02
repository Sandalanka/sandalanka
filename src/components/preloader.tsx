"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { config } from "@/data/config";

const PreloaderContext = createContext({ isLoading: true });
export const usePreloader = () => useContext(PreloaderContext);

const LOAD_MS = 2200;

export function PreloaderProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.documentElement.style.overflow = isLoading ? "hidden" : "";
  }, [isLoading]);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / LOAD_MS);
      // ease-out so the counter slows near 100
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setIsLoading(false), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <PreloaderContext.Provider value={{ isLoading }}>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a]"
          >
            <div className="flex overflow-hidden font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
              {config.name.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              ))}
            </div>
            <div className="mt-6 h-px w-48 overflow-hidden bg-white/10">
              <div className="h-full bg-white transition-[width] duration-75" style={{ width: `${count}%` }} />
            </div>
            <span className="absolute bottom-8 right-10 font-display text-5xl font-bold text-white/20 tabular-nums md:text-8xl">
              {count}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </PreloaderContext.Provider>
  );
}
