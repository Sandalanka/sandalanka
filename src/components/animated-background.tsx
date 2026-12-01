"use client";

import dynamic from "next/dynamic";
import { usePreloader } from "./preloader";
import { useWebGL } from "@/lib/webgl";

const KeyboardScene = dynamic(() => import("./keyboard/keyboard-scene"), { ssr: false });

export default function AnimatedBackground() {
  const { isLoading } = usePreloader();
  const webgl = useWebGL();
  if (!webgl) return null;
  return <KeyboardScene revealed={!isLoading} />;
}
