"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, AtSign, Briefcase, Check, CornerDownLeft, FileCode2, Hash } from "lucide-react";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "VIGIL capstone" },
  { id: "taco", label: "TACO airway monitor" },
  { id: "principles", label: "How I work" },
  { id: "activity", label: "Live GitHub activity" },
  { id: "contact", label: "Contact" },
];

const item =
  "flex h-10 cursor-pointer items-center gap-3 rounded-md px-3 text-sm text-muted-foreground data-[selected=true]:bg-brand-tint data-[selected=true]:text-foreground";
const group =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-2xs [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-label [&_[cmdk-group-heading]]:text-subtle";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    fn();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Jump to"
      overlayClassName="fixed inset-0 z-50 bg-background/70"
      contentClassName="fixed left-1/2 top-24 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border border-border-strong bg-popover"
    >
      <div className="flex items-center gap-2 border-b border-border px-3">
        <Hash size={16} strokeWidth={1.5} className="text-subtle" aria-hidden />
        <Command.Input
          autoFocus
          placeholder="Search projects, sections, links…"
          className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-subtle focus:outline-none"
        />
        <span className="keycap">esc</span>
      </div>
      <Command.List className="max-h-96 overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-sm text-muted-foreground">No match. Try a project name.</Command.Empty>

        <Command.Group heading="View as role" className={group}>
          {roles.map((r) => (
            <Command.Item
              key={r.id}
              value={`role ${r.title} ${r.label}`}
              onSelect={() => run(() => router.push(`/?role=${r.id}#work`))}
              className={item}
            >
              <Briefcase size={16} strokeWidth={1.5} aria-hidden />
              <span className="text-foreground">{r.title}</span>
              <span className="ml-auto font-mono text-2xs text-subtle">{r.order.length} projects</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Projects" className={group}>
          {projects.map((p) => (
            <Command.Item
              key={p.slug}
              value={`${p.name} ${p.domain} ${p.stack.join(" ")}`}
              onSelect={() => run(() => router.push(`/work/${p.slug}`))}
              className={item}
            >
              <FileCode2 size={16} strokeWidth={1.5} aria-hidden />
              <span className="text-foreground">{p.name}</span>
              <span className="ml-auto truncate font-mono text-2xs text-subtle">{p.stack.slice(0, 3).join(" · ")}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Sections" className={group}>
          {sections.map((s) => (
            <Command.Item key={s.id} onSelect={() => run(() => router.push(`/#${s.id}`))} className={item}>
              <Hash size={16} strokeWidth={1.5} aria-hidden />
              {s.label}
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Links" className={group}>
          <Command.Item value="copy email" onSelect={copyEmail} className={item}>
            {copied ? <Check size={16} strokeWidth={1.5} aria-hidden /> : <AtSign size={16} strokeWidth={1.5} aria-hidden />}
            {copied ? "Copied" : "Copy email address"}
          </Command.Item>
          <Command.Item value="github" onSelect={() => run(() => window.open(site.github, "_blank"))} className={item}>
            <GitHubIcon /> GitHub <ArrowUpRight size={14} strokeWidth={1.5} className="ml-auto" aria-hidden />
          </Command.Item>
          <Command.Item value="linkedin" onSelect={() => run(() => window.open(site.linkedin, "_blank"))} className={item}>
            <LinkedInIcon /> LinkedIn <ArrowUpRight size={14} strokeWidth={1.5} className="ml-auto" aria-hidden />
          </Command.Item>
        </Command.Group>
      </Command.List>
      <div className="flex items-center justify-end gap-2 border-t border-border px-3 py-2 font-mono text-2xs text-subtle">
        <span className="keycap">
          <CornerDownLeft size={10} aria-hidden />
        </span>
        open
        <span className="keycap">↑↓</span>
        move
      </div>
    </Command.Dialog>
  );
}
