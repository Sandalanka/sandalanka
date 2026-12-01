"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { config } from "@/data/config";
import SectionWrapper from "../section-wrapper";
import { SectionHeader } from "../section-header";
import { Button } from "../ui/button";

const field =
  "w-full rounded-md border border-input bg-zinc-900/60 px-3 py-2 text-sm text-foreground placeholder:text-zinc-500 transition focus:outline-none focus:ring-2 focus:ring-zinc-500";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // No backend needed: opens the visitor's mail app with the message filled in.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
  };

  return (
    <SectionWrapper id="contact" className="mx-auto min-h-screen max-w-7xl pb-24">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={<>LET&apos;S WORK <br /> TOGETHER</>}
      />
      <div className="mx-4 grid grid-cols-1 md:grid-cols-2">
        <div className="mt-10 rounded-xl border border-border bg-black/70 p-6 backdrop-blur-sm md:mt-20">
          <h3 className="text-4xl font-bold">Contact Form</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Email me directly at{" "}
            <a href={`mailto:${config.email}`} className="text-zinc-200 underline-offset-4 hover:underline">
              {config.email.replace("@", "(at)")}
            </a>{" "}
            or drop your info here.
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm">
                <span>Full name</span>
                <input required className={field} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="space-y-2 text-sm">
                <span>Email</span>
                <input required type="email" className={field} placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </label>
            </div>
            <label className="block space-y-2 text-sm">
              <span>Message</span>
              <textarea required rows={5} className={field} placeholder="Tell me about your project…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <Button type="submit" className="w-full">
              Send message <Send size={16} />
            </Button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
