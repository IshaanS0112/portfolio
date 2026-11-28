import { skills, visibleHex, type Skill } from "@/content/skills";

function Tile({ k }: { k: Skill }) {
  const color = visibleHex(k.hex);
  return (
    <li
      className="group mx-1.5 flex h-16 shrink-0 items-center gap-3 rounded-full border border-border bg-card px-5 transition-colors duration-180 hover:border-border-strong"
      style={{ ["--c" as string]: color }}
    >
      {k.path ? (
        <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden className="shrink-0 fill-muted-foreground transition-[fill] duration-180 group-hover:fill-[var(--c)]">
          <path d={k.path} />
        </svg>
      ) : (
        <span className="grid size-6 place-items-center rounded-sm bg-muted-foreground font-mono text-2xs font-semibold text-background transition-colors duration-180 group-hover:bg-[var(--c)]">
          {k.name.slice(0, 3)}
        </span>
      )}
      <span className="whitespace-nowrap text-sm text-muted-foreground transition-colors duration-180 group-hover:text-foreground">{k.name}</span>
    </li>
  );
}

function Row({ items, reverse, dur }: { items: Skill[]; reverse?: boolean; dur: string }) {
  return (
    <div className={`marquee overflow-hidden py-1.5 ${reverse ? "marquee-reverse" : ""}`}>
      <ul className="marquee-track" style={{ ["--dur" as string]: dur }}>
        {[...items, ...items].map((k, i) => (
          <Tile key={`${k.name}-${i}`} k={k} />
        ))}
      </ul>
    </div>
  );
}

/** Two rows of brand-coloured skill tiles scrolling in opposite directions. Pauses on hover. */
export function SkillsMarquee() {
  const half = Math.ceil(skills.length / 2);
  return (
    <div aria-label="Skills" role="region">
      <ul className="sr-only">
        {skills.map((k) => (
          <li key={k.name}>{k.name}</li>
        ))}
      </ul>
      <div aria-hidden>
        <Row items={skills.slice(0, half)} dur="55s" />
        <Row items={skills.slice(half)} dur="48s" reverse />
      </div>
    </div>
  );
}
