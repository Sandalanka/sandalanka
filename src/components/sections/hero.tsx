"use client";

import Link from "next/link";
import { File } from "lucide-react";
import { SiGithub, SiMedium } from "react-icons/si";
import { FaLinkedin as SiLinkedin } from "react-icons/fa";
import { config } from "@/data/config";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal";
import { Button } from "../ui/button";
import ScrollDownIcon from "../scroll-down-icon";

export default function HeroSection() {
  const { isLoading } = usePreloader();

  return (
    <section id="hero" className="relative h-screen w-full">
      <div className="grid h-full md:grid-cols-2">
        <div className="z-[2] flex h-[calc(100dvh-3rem)] flex-col items-center justify-start pt-28 md:h-full md:items-start md:justify-center md:p-20 lg:p-24 xl:p-28">
          {!isLoading && (
            <div className="flex flex-col">
              <BlurIn delay={0.4}>
                <p className="cursor-default text-base text-zinc-400 sm:text-xl">Hi, I am</p>
              </BlurIn>
              <BlurIn delay={0.7}>
                <h1 className="-ml-1 cursor-default font-display text-[2.6rem] font-bold leading-none text-outline sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
                  {config.nameLines[0]}
                  <br />
                  {config.nameLines[1]}
                </h1>
              </BlurIn>
              <BlurIn delay={0.9}>
                <p className="mt-2 cursor-default text-base text-zinc-400 sm:text-xl md:mt-4">{config.tagline}</p>
              </BlurIn>

              <div className="mt-8 flex w-fit flex-col gap-3">
                <a href={config.resume} target="_blank" rel="noreferrer">
                  <BoxReveal delay={1.4} width="100%">
                    <Button className="w-full">
                      <File size={20} />
                      Resume
                    </Button>
                  </BoxReveal>
                </a>
                <BoxReveal delay={1.6}>
                  <div className="flex gap-3">
                    <Link href="#contact">
                      <Button variant="outline">Hire Me</Button>
                    </Link>
                    <a href={config.social.medium} target="_blank" rel="noreferrer" aria-label="Medium">
                      <Button variant="outline"><SiMedium size={20} /></Button>
                    </a>
                    <a href={config.social.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                      <Button variant="outline"><SiGithub size={20} /></Button>
                    </a>
                    <a href={config.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                      <Button variant="outline"><SiLinkedin size={20} /></Button>
                    </a>
                  </div>
                </BoxReveal>
              </div>
            </div>
          )}
        </div>
        <div />
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ScrollDownIcon />
      </div>
    </section>
  );
}
