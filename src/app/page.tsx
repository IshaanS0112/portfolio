import { Suspense } from "react";
import { ArrowUpRight, GitPullRequest } from "lucide-react";
import { HeroScroll } from "@/components/hero-scroll";
import { Explorer } from "@/components/explorer";
import { RevealShot } from "@/components/reveal-shot";
import { SkillsMarquee } from "@/components/skills-marquee";
import { CopyEmail } from "@/components/copy-email";
import { CountUp, Reveal } from "@/components/motion-bits";
import { Avatar } from "@/components/avatar";
import { Ago } from "@/components/ago";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { experience, leadership, openSource, principles, site } from "@/content/site";
import { getRecentRepos } from "@/lib/github";
import { getProject } from "@/content/projects";
import Link from "next/link";

const stats = [
  { value: "2,500+", label: "automated tests across eight repositories." },
  { value: "0.6 km/h", label: "median speed error, measured from drone video." },
  { value: "2,852", label: "API reads per second at a p99 of 20 ms." },
  { value: "0 s", label: "of downtime when a broken deploy rolled itself back." },
];

export default async function Home() {
  const repos = await getRecentRepos(6);
  const vigil = experience[0];
  const taco = getProject("taco")!;

  return (
    <>
      <HeroScroll />

      {/* Numbers: light band, big type */}
      <section className="section-light">
        <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 md:py-40">
          <Reveal>
            <p className="eyebrow">By the numbers</p>
            <h2 className="headline-lg mt-1 max-w-3xl">Measured, not claimed.</h2>
          </Reveal>
          <dl className="mt-16 grid gap-x-12 gap-y-16 sm:grid-cols-2">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <dd className="tabular-nums text-6xl font-bold tracking-tight sm:text-7xl">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-3 max-w-sm text-xl text-muted-foreground">{s.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <Suspense fallback={<div className="h-dvh" />}>
        <Explorer />
      </Suspense>

      {/* VIGIL: product-style reveal */}
      <section id="experience" className="scroll-mt-12 border-t border-border">
        <div className="mx-auto max-w-6xl px-4 pt-28 text-center sm:px-6 md:pt-40">
          <Reveal>
            <p className="eyebrow">
              {vigil.role} · {vigil.period}
            </p>
            <h2 className="headline-lg mx-auto mt-1 max-w-4xl">A whole campus, watched by software I wrote.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">{vigil.summary}</p>
          </Reveal>
        </div>
        <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <RevealShot src="/work/vigil/speed-console.jpg" alt="VIGIL speed console: vehicles tracked from drone video with live speeds" />
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-3 md:py-28">
          {vigil.points.map((pt, i) => {
            const [head, ...rest] = pt.split(": ");
            return (
              <Reveal key={pt} delay={i * 0.08}>
                <p className="text-2xl font-semibold tracking-tight">{head}</p>
                <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{rest.join(": ").replace(/^./, (c) => c.toUpperCase())}</p>
              </Reveal>
            );
          })}
          <div className="md:col-span-3">
            <a href={vigil.link} target="_blank" rel="noreferrer" className="link-arrow">
              See the team repository <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* TACO: its own showcase, on a light band to contrast with VIGIL */}
      <section id="taco" className="section-light scroll-mt-12">
        <div className="mx-auto max-w-6xl px-4 pt-28 text-center sm:px-6 md:pt-40">
          <Reveal>
            <p className="eyebrow">ICMR-funded · Biomedical IoT</p>
            <h2 className="headline-lg mx-auto mt-1 max-w-4xl">Catching a blocked airway before the oxygen drops.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">{taco.summary}</p>
          </Reveal>
        </div>
        <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <RevealShot src="/work/taco/pari.svg" alt={taco.images[0].alt} />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {taco.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.06}>
                <dd className="tabular-nums text-5xl font-bold tracking-tight">{m.value}</dd>
                <dt className="mt-2 text-[17px] text-muted-foreground">{m.label}</dt>
              </Reveal>
            ))}
          </dl>
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-3 md:py-28">
          {taco.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <p className="text-2xl font-semibold tracking-tight">{h.title}</p>
              <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{h.body}</p>
            </Reveal>
          ))}
          <div className="md:col-span-3">
            <p className="max-w-3xl text-[15px] text-muted-foreground">{taco.honesty}</p>
            <Link href="/work/taco" className="link-arrow mt-6">
              Read the TACO case study <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Toolbox */}
      <section>
        <div className="mx-auto max-w-6xl px-4 pt-28 sm:px-6 md:pt-36">
          <Reveal>
            <p className="eyebrow">The toolbox</p>
            <h2 className="headline-lg mt-1">Thirty-nine tools. Hover for colour.</h2>
          </Reveal>
        </div>
        <div className="pb-28 pt-12 md:pb-36">
          <SkillsMarquee />
        </div>
      </section>

      {/* Approach */}
      <section id="principles" className="scroll-mt-12 border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 md:py-40">
          <Reveal>
            <p className="eyebrow">How I work</p>
            <h2 className="headline-lg mt-1">With the receipts.</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="h-full rounded-xl bg-card p-8 md:p-10">
                  <p className="num text-sm text-subtle">0{i + 1}</p>
                  <h3 className="mt-4 text-3xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-2">
            <Reveal>
              <p className="eyebrow">Open source</p>
              {openSource.map((o) => (
                <a key={o.title} href={o.link} target="_blank" rel="noreferrer" className="mt-4 block rounded-xl bg-card p-6 transition-colors duration-180 hover:bg-surface-2">
                  <p className="flex items-center gap-2 font-mono text-sm">
                    <GitPullRequest size={16} className="text-success" aria-hidden /> {o.title}
                  </p>
                  <p className="mt-2 text-[17px] text-muted-foreground">{o.body}</p>
                  <span className="mt-4 inline-flex rounded-full bg-warning/15 px-3 py-1 text-xs font-medium text-warning">{o.status}</span>
                </a>
              ))}
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow">Leadership</p>
              <ul className="mt-4 space-y-6">
                {leadership.map((l) => (
                  <li key={l.role}>
                    <p className="text-lg font-semibold">{l.role}</p>
                    <p className="text-sm text-subtle">{l.period}</p>
                    <p className="mt-1 text-[17px] leading-relaxed text-muted-foreground">{l.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Activity */}
      <section id="activity" className="section-light scroll-mt-12">
        <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 md:py-36">
          <Reveal>
            <p className="eyebrow">Live from GitHub</p>
            <h2 className="headline-lg mt-1">Recently shipped.</h2>
          </Reveal>
          {repos && repos.length > 0 ? (
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((r, i) => (
                <li key={r.name}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <a href={r.html_url} target="_blank" rel="noreferrer" className="flex h-full flex-col gap-3 rounded-xl bg-card p-6 transition-transform duration-180 hover:-translate-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{r.name}</span>
                        <span className="text-xs text-muted-foreground">
                          <Ago iso={r.pushed_at} />
                        </span>
                      </div>
                      <p className="line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{r.description}</p>
                      {r.language && <span className="mt-auto text-xs font-medium text-muted-foreground">{r.language}</span>}
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-muted-foreground">
              GitHub didn&apos;t answer this time.{" "}
              <a className="link-arrow" href={site.github}>
                Open the profile
              </a>
            </p>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-28 text-center sm:px-6 md:py-40">
          <Reveal className="flex flex-col items-center">
            <Avatar className="h-56 w-auto" />
            <h2 className="headline-lg mt-6 max-w-3xl">Let&apos;s build something that holds up.</h2>
            <p className="mt-5 max-w-xl text-xl text-muted-foreground">Open to backend, AI/ML, cloud and product roles: internships and graduate positions.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.email}`} className="btn-pill bg-primary text-primary-foreground hover:bg-primary/90">
                Email me
              </a>
              <CopyEmail email={site.email} className="!h-11 !rounded-full" />
            </div>
            <div className="mt-8 flex gap-6">
              <a href={site.github} target="_blank" rel="noreferrer" className="link-arrow">
                <GitHubIcon /> GitHub
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="link-arrow">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-subtle sm:px-6">
            <span>© 2026 {site.name}. Built with Next.js, deployed on Vercel.</span>
            <span>Press ⌘K to jump anywhere.</span>
          </div>
        </footer>
      </section>
    </>
  );
}
