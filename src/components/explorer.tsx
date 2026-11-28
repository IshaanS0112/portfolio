"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Link2, Plus, X } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { getRole, roles, type Role, type RoleId } from "@/content/roles";
import { GitHubIcon } from "./icons";

const claimFor = (p: Project, role?: Role) => (role && p.roles[role.id]) || p.claim;

function Card({ p, role, onOpen }: { p: Project; role?: Role; onOpen: () => void }) {
  const img = p.images[0];
  return (
    <motion.button
      layoutId={`card-${p.slug}`}
      type="button"
      onClick={onOpen}
      className="group relative flex h-[62vh] max-h-[620px] min-h-[440px] w-[82vw] shrink-0 flex-col overflow-hidden rounded-xl bg-card text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-[460px]"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
    >
      <div className="p-7 pb-0">
        <p className="text-sm font-semibold text-muted-foreground">{p.domain}</p>
        <h3 className="mt-2 text-3xl font-bold tracking-tight">{p.name}</h3>
        <p className="mt-3 line-clamp-3 text-[17px] leading-snug text-muted-foreground">{claimFor(p, role)}</p>
      </div>
      <div className="relative mx-7 mt-6 flex-1 overflow-hidden rounded-t-lg bg-surface-2">
        {img ? (
          <Image src={img.src} alt={img.alt} fill sizes="460px" className="object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.04]" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
            <p className="tabular-nums text-6xl font-bold tracking-tight text-foreground">{p.metrics[0].value}</p>
            <p className="text-sm text-muted-foreground">{p.metrics[0].label}</p>
          </div>
        )}
      </div>
      <span className="absolute bottom-5 right-5 grid size-10 place-items-center rounded-full bg-foreground text-background shadow-lg transition-transform duration-180 group-hover:rotate-90">
        <Plus size={20} aria-hidden />
      </span>
    </motion.button>
  );
}

function Detail({ p, role, onClose }: { p: Project; role?: Role; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  const img = p.images[0];
  return (
    <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-background/70 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        layoutId={`card-${p.slug}`}
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-8 w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-xl bg-card sm:my-16"
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-surface-2 text-foreground hover:bg-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <X size={18} aria-hidden />
        </button>
        <div className="p-8 sm:p-12">
          <p className="text-sm font-semibold text-muted-foreground">{p.domain}</p>
          <h3 className="headline-lg mt-2">{p.name}</h3>
          <p className="mt-4 max-w-2xl text-xl leading-snug text-muted-foreground">{claimFor(p, role)}</p>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dd className="tabular-nums text-3xl font-semibold tracking-tight">{m.value}</dd>
                <dt className="mt-1 text-sm text-muted-foreground">{m.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        {img && (
          <div className="mx-8 overflow-hidden rounded-lg sm:mx-12">
            <Image src={img.src} alt={img.alt} width={1440} height={900} sizes="900px" className="h-auto w-full" />
          </div>
        )}
        <div className="grid gap-8 p-8 sm:grid-cols-2 sm:p-12">
          {p.highlights.map((h) => (
            <div key={h.title}>
              <h4 className="text-lg font-semibold">{h.title}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{h.body}</p>
            </div>
          ))}
          <div className="rounded-lg bg-surface-2 p-5 sm:col-span-2">
            <p className="text-sm font-semibold">Real vs. simulated</p>
            <p className="mt-1 text-[15px] text-muted-foreground">{p.honesty}</p>
          </div>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Link href={`/work/${p.slug}`} className="btn-pill bg-primary text-primary-foreground hover:bg-primary/90">
              Full case study <ArrowRight size={16} aria-hidden />
            </Link>
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="btn-pill bg-surface-2 text-foreground hover:bg-border">
                <GitHubIcon /> Source <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Role switcher + pinned horizontal rail. Vertical scroll drives the rail; click a card to expand it. */
export function Explorer() {
  const params = useSearchParams();
  const fromUrl = getRole(params.get("role"))?.id ?? null;
  const [roleId, setRoleId] = useState<RoleId | null>(fromUrl);
  const [prevUrl, setPrevUrl] = useState(fromUrl);
  if (fromUrl !== prevUrl) {
    setPrevUrl(fromUrl);
    setRoleId(fromUrl);
  }
  const [open, setOpen] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const role = getRole(roleId);
  const list = role ? role.order.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => !!p) : projects.filter((p) => p.featured).concat(projects.filter((p) => !p.featured));

  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const measure = useCallback(() => {
    if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
  }, []);
  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, roleId]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "100%"]);

  const choose = (id: RoleId | null) => {
    setRoleId(id);
    window.history.replaceState(null, "", id ? `/?role=${id}#work` : "/#work");
  };
  const current = list.find((p) => p.slug === open);

  return (
    <section id="work" ref={section} className="relative scroll-mt-12" style={{ height: reduce ? "auto" : `calc(100vh + ${dist}px)` }}>
      <div className={reduce ? "" : "sticky top-0 flex h-dvh flex-col justify-center overflow-hidden"}>
        <div className="mx-auto w-full max-w-6xl px-4 pt-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Explore the work</p>
              <h2 className="headline-lg mt-1">Pick a role.</h2>
            </div>
            <div role="tablist" aria-label="View projects as a role" className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-card p-1 [scrollbar-width:none]">
              {[{ id: null, label: "All" }, ...roles.map((r) => ({ id: r.id, label: r.label }))].map((r) => {
                const on = roleId === r.id;
                return (
                  <button
                    key={r.label}
                    role="tab"
                    aria-selected={on}
                    onClick={() => choose(r.id)}
                    className="relative h-9 shrink-0 rounded-full px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {on && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span className={`relative ${on ? "text-background" : "text-muted-foreground hover:text-foreground"}`}>{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={role?.id ?? "all"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="text-lg text-muted-foreground">{role ? role.pitch : "Twelve projects. Each one states what it measured and what broke. Tap a card to open it."}</p>
              {role && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(`${window.location.origin}/?role=${role.id}#work`);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1600);
                    } catch {}
                  }}
                  className="link-arrow text-base"
                >
                  {copied ? <Check size={16} aria-hidden /> : <Link2 size={16} aria-hidden />}
                  {copied ? "Link copied" : `Copy link to the ${role.title} view`}
                </button>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div ref={track} style={reduce ? undefined : { x }} className={`mt-10 flex gap-5 px-4 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] ${reduce ? "overflow-x-auto pb-6" : ""}`}>
          {list.map((p) => (
            <Card key={`${role?.id ?? "all"}-${p.slug}`} p={p} role={role} onOpen={() => setOpen(p.slug)} />
          ))}
          <div className="w-4 shrink-0" aria-hidden />
        </motion.div>

        {!reduce && (
          <div className="mx-auto mt-8 h-1 w-40 overflow-hidden rounded-full bg-card" aria-hidden>
            <motion.div style={{ width: bar }} className="h-full rounded-full bg-foreground" />
          </div>
        )}
      </div>

      <AnimatePresence>{current && <Detail p={current} role={role} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
