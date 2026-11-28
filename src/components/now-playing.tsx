"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const ARTISTS = ["Playboi Carti", "Drake"];

/** "Now playing" pill. Clicking pauses the character's head-bob and music notes (no audio plays). */
export function NowPlaying({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(true);
  const [i, setI] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.music = on ? "on" : "off";
  }, [on]);

  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setI((x) => (x + 1) % ARTISTS.length), 3200);
    return () => clearInterval(t);
  }, [on]);

  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      aria-label={on ? "Pause the music animation" : "Play the music animation"}
      className={`group inline-flex h-12 items-center gap-3 rounded-full border border-border bg-card/80 pl-2 pr-5 text-left backdrop-blur-xl transition-colors duration-180 hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      <span className="grid size-8 place-items-center rounded-full bg-foreground text-background">
        {on ? <Pause size={14} fill="currentColor" aria-hidden /> : <Play size={14} fill="currentColor" aria-hidden />}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-2xs uppercase tracking-label text-subtle">{on ? "Now playing" : "Paused"}</span>
        <span key={i} className="rise text-sm font-medium text-foreground">
          {ARTISTS[i]}
        </span>
      </span>
      <span className="ml-1 flex h-4 items-end gap-0.5" aria-hidden>
        {[0, 1, 2, 3].map((b) => (
          <span
            key={b}
            className="eq-bar w-[3px] rounded-full bg-primary"
            style={{ animationDelay: `${b * 0.15}s`, animationPlayState: on ? "running" : "paused" }}
          />
        ))}
      </span>
    </button>
  );
}
