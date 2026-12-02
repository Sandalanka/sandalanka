"use client";

import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";
import { EXPERIENCE, type Company, type Role } from "@/data/experience";
import { SKILLS } from "@/data/skills";
import { cn } from "@/lib/utils";
import SectionWrapper from "../section-wrapper";
import { SectionHeader } from "../section-header";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parse = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
};
const now = () => {
  const d = new Date();
  return { y: d.getFullYear(), m: d.getMonth() + 1 };
};
const fmt = (ym: string | null) => {
  if (!ym) return "Present";
  const { y, m } = parse(ym);
  return `${MONTHS[m - 1]} ${y}`;
};
/** LinkedIn-style duration: both months count, e.g. Oct 2025 – Sep 2026 = 1 yr */
const duration = (start: string, end: string | null) => {
  const a = parse(start);
  const b = end ? parse(end) : now();
  const total = (b.y - a.y) * 12 + (b.m - a.m) + 1;
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  return [yrs && `${yrs} yr${yrs > 1 ? "s" : ""}`, mos && `${mos} mo${mos > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};
const companySpan = (c: Company) => {
  const starts = c.roles.map((r) => r.start).sort();
  const ends = c.roles.map((r) => r.end);
  const end = ends.includes(null) ? null : (ends as string[]).sort().at(-1)!;
  return duration(starts[0], end);
};
const initials = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const LOGO_GRADIENTS = [
  "from-sky-500 to-blue-700",
  "from-indigo-500 to-violet-700",
  "from-slate-400 to-slate-700",
  "from-orange-400 to-amber-600",
  "from-blue-400 to-indigo-600",
];

function CompanyLogo({ name, index }: { name: string; index: number }) {
  return (
    <div
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br font-display text-sm font-bold text-white shadow-inner",
        LOGO_GRADIENTS[index % LOGO_GRADIENTS.length]
      )}
    >
      {initials(name)}
    </div>
  );
}

function PresentBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
        <span className="relative size-1.5 rounded-full bg-emerald-400" />
      </span>
      Present
    </span>
  );
}

function Skills({ skills }: { skills: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {skills.map((name) => {
        const skill = SKILLS.find((s) => s.name === name);
        return (
          <span key={name} className="inline-flex items-center gap-1.5 rounded-md bg-secondary/40 px-2.5 py-0.5 text-xs text-muted-foreground">
            {skill && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={skill.icon} alt="" className="h-3.5 w-3.5 object-contain opacity-60 grayscale transition group-hover:opacity-100 group-hover:grayscale-0" />
            )}
            {skill ? skill.label : name}
          </span>
        );
      })}
    </div>
  );
}

function Meta({ role, showType }: { role: Role; showType: boolean }) {
  const place = [role.location, role.workplace].filter(Boolean).join(" · ");
  return (
    <>
      {showType && role.employmentType && <p className="text-sm text-muted-foreground">{role.employmentType}</p>}
      <p className="text-sm text-muted-foreground" suppressHydrationWarning>
        {fmt(role.start)} – {fmt(role.end)} · {duration(role.start, role.end)}
      </p>
      {place && <p className="text-sm text-muted-foreground/70">{place}</p>}
    </>
  );
}

function Details({ role }: { role: Role }) {
  return (
    <>
      {role.summary && <p className="mt-3 leading-relaxed text-muted-foreground">{role.summary}</p>}
      {role.description && role.description.length > 0 && (
        <ul className="ml-4 mt-3 list-outside list-disc space-y-1.5 leading-relaxed text-muted-foreground">
          {role.description.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}
      {role.skills && role.skills.length > 0 && <Skills skills={role.skills} />}
    </>
  );
}

/** one company, one role: LinkedIn shows the role title as the heading */
function SingleRole({ company, index }: { company: Company; index: number }) {
  const role = company.roles[0];
  return (
    <div className="flex gap-4">
      <CompanyLogo name={company.company} index={index} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-lg font-bold tracking-tight md:text-xl">{role.title}</h3>
          {!role.end && <PresentBadge />}
        </div>
        <p className="text-base text-foreground/90">
          {company.company}
          {role.employmentType && <span className="text-muted-foreground"> · {role.employmentType}</span>}
        </p>
        <Meta role={role} showType={false} />
        <Details role={role} />
      </div>
    </div>
  );
}

/** one company, several roles: company heading + a promotion timeline */
function MultiRole({ company, index }: { company: Company; index: number }) {
  const current = company.roles.some((r) => !r.end);
  return (
    <div>
      <div className="flex gap-4">
        <CompanyLogo name={company.company} index={index} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-lg font-bold tracking-tight md:text-xl">{company.company}</h3>
            {current && <PresentBadge />}
          </div>
          <p className="text-sm text-muted-foreground" suppressHydrationWarning>
            {[company.employmentType, companySpan(company)].filter(Boolean).join(" · ")}
            <span className="text-muted-foreground/60"> · {company.roles.length} roles</span>
          </p>
        </div>
      </div>

      <ol className="relative mt-5">
        {company.roles.map((role, i) => {
          const last = i === company.roles.length - 1;
          return (
            <li key={role.title + role.start} className="relative flex gap-4 pb-6 last:pb-0">
              {/* timeline rail, centred under the logo */}
              <div className="relative flex w-12 shrink-0 justify-center">
                <span
                  className={cn(
                    "relative z-[1] mt-1.5 size-3 rounded-full border-2",
                    i === 0 ? "border-primary bg-primary" : "border-muted-foreground/60 bg-background"
                  )}
                />
                {!last && <span className="absolute bottom-[-0.375rem] top-5 w-px bg-border" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-base font-semibold md:text-lg">{role.title}</h4>
                  {role.promoted && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-400">
                      <TrendingUp size={12} />
                      Promoted
                    </span>
                  )}
                </div>
                <Meta role={role} showType />
                <Details role={role} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="flex min-h-[120vh] flex-col items-center justify-center py-20">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-8">
        <SectionHeader id="experience" title="Experience" desc="My professional journey — from intern to senior engineer." className="static mb-12 md:mb-20" />
        <div className="relative flex flex-col gap-6 md:gap-8">
          {EXPERIENCE.map((company, index) => (
            <motion.article
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true, margin: "-50px" }}
              className="group rounded-xl border border-border bg-card/80 p-5 shadow-sm backdrop-blur-sm transition hover:border-primary/20 hover:shadow-md md:p-6"
            >
              {company.roles.length > 1 ? (
                <MultiRole company={company} index={index} />
              ) : (
                <SingleRole company={company} index={index} />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
