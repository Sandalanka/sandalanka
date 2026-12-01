"use client";

import { motion, useAnimation, useInView } from "motion/react";
import { ReactNode, useEffect, useRef } from "react";

export function BlurIn({ children, delay = 0, duration = 1, className }: { children: ReactNode; delay?: number; duration?: number; className?: string }) {
  return (
    <motion.div
      initial={{ filter: "blur(10px)", opacity: 0 }}
      animate={{ filter: "blur(0px)", opacity: 1 }}
      transition={{ duration, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Content slides up while a cover box wipes off to the right. */
export function BoxReveal({ children, width = "fit-content", delay = 0, duration = 0.5, boxColor = "transparent" }: { children: ReactNode; width?: "fit-content" | "100%"; delay?: number; duration?: number; boxColor?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const main = useAnimation();
  const slide = useAnimation();

  useEffect(() => {
    if (inView) {
      main.start("visible");
      slide.start("visible");
    }
  }, [inView, main, slide]);

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{ hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } }}
        initial="hidden"
        animate={main}
        transition={{ duration, delay }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{ hidden: { left: 0 }, visible: { left: "100%" } }}
        initial="hidden"
        animate={slide}
        transition={{ duration, ease: "easeIn", delay }}
        style={{ position: "absolute", top: 4, bottom: 4, left: 0, right: 0, zIndex: 20, background: boxColor }}
      />
    </div>
  );
}
