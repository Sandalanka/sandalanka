import { config } from "@/data/config";
import { SOCIALS } from "@/data/socials";

export default function Footer() {
  return (
    <footer className="relative z-10 flex w-full flex-col items-center justify-between gap-4 border-t border-white/10 bg-background/60 px-6 py-6 backdrop-blur-sm md:flex-row md:px-10">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} {config.name}. Built with Next.js & Three.js.
      </p>
      <div className="flex gap-5">
        {SOCIALS.map(({ icon: Icon, href, label }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-foreground">
            <Icon size={18} />
          </a>
        ))}
      </div>
    </footer>
  );
}
