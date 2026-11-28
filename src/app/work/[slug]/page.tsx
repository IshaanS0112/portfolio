import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { GitHubIcon } from "@/components/icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.claim };
}

const btn = "btn-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ProjectView params={params} />
    </Suspense>
  );
}

async function ProjectView({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const [hero, ...more] = p.images;

  return (
    <article>
      <header className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pt-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors duration-120 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden /> All work
        </Link>
        <div className="mt-10">
          <p className="eyebrow">{p.domain}</p>
        </div>
        <h1 className="headline-lg mt-2">{p.name}</h1>
        <p className="mt-4 max-w-3xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">{p.claim}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className={`${btn} bg-primary text-primary-foreground hover:bg-primary/90`}>
              <GitHubIcon /> Source on GitHub
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className={`${btn} border border-border-strong bg-surface-2 text-foreground hover:border-subtle`}>
              Live report <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
            </a>
          )}
        </div>
      </header>

      <div className="border-y border-border">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4">
          {p.metrics.map((m, i) => (
            <div key={m.label} className={`py-6 ${i % 2 ? "border-l border-border pl-4" : "pr-4"} ${i > 1 ? "border-t border-border md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-border md:pl-6" : ""}`}>
              <dd className="tabular-nums text-3xl font-semibold tracking-tight text-foreground">{m.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">{m.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {hero && (
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <figure className="overflow-hidden rounded-lg border border-border bg-surface-2">
            <Image src={hero.src} alt={hero.alt} width={1680} height={1050} priority sizes="(min-width: 1152px) 1104px, 100vw" className="h-auto w-full" />
          </figure>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-8">
          <h2 className="eyebrow">What it is</h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-foreground">{p.summary}</p>

          <h2 className="eyebrow mt-12">Why it matters for each role</h2>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {roles
              .filter((r) => p.roles[r.id])
              .map((r) => (
                <div key={r.id} id={`role-${r.id}`} className="scroll-mt-20 bg-background p-5 target:bg-brand-tint">
                  <dt className="font-mono text-2xs uppercase tracking-label text-primary">{r.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.roles[r.id]}</dd>
                </div>
              ))}
          </dl>

          <h2 className="eyebrow mt-12">What&apos;s inside</h2>
          <ol className="mt-4">
            {p.highlights.map((h, i) => (
              <li key={h.title} className="grid grid-cols-12 gap-3 border-t border-border py-6">
                <span className="col-span-2 text-sm tabular-nums text-subtle sm:col-span-1">0{i + 1}</span>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="text-xl font-semibold tracking-tight">{h.title}</h3>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-8 md:col-span-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheck size={16} strokeWidth={1.5} className="text-primary" aria-hidden /> Real vs. simulated
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.honesty}</p>
          </div>
          <div>
            <h2 className="eyebrow mb-3">Stack</h2>
            <ul className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-card px-3 py-1 text-sm text-muted-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-16 sm:px-6 md:grid-cols-2">
          {more.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-lg border border-border bg-surface-2">
              <Image src={img.src} alt={img.alt} width={1440} height={900} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
              <figcaption className="border-t border-border px-4 py-2 font-mono text-2xs text-subtle">{img.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <Link
        href={`/work/${next.slug}`}
        className="group block border-t border-border transition-colors duration-120 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-10 sm:px-6">
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-2 text-4xl font-bold tracking-tight">{next.name}</p>
            <p className="mt-1 hidden max-w-2xl text-sm text-muted-foreground sm:block">{next.claim}</p>
          </div>
          <ArrowRight size={24} strokeWidth={1.5} className="shrink-0 text-subtle transition-transform duration-120 group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
        </div>
      </Link>
    </article>
  );
}
