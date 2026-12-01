import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BoxReveal } from "./reveal";

export function SectionHeader({ id, title, desc, className }: { id: string; title: ReactNode; desc?: string; className?: string }) {
  return (
    <div className={cn("sticky top-[70px] mb-24 md:mb-40", className)}>
      <Link href={`#${id}`}>
        <BoxReveal width="100%">
          <h2 className="text-center text-4xl font-bold text-foreground md:text-7xl">{title}</h2>
        </BoxReveal>
      </Link>
      {desc && <p className="mx-auto mt-2 max-w-3xl text-center text-base font-normal text-muted-foreground">{desc}</p>}
    </div>
  );
}
