"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Avatar } from "./avatar";
import { NowPlaying } from "./now-playing";

const STORY =
  "I build backend systems, AI features and ML pipelines, ship them on cloud infrastructure, and decide what is worth building in the first place. Every number on this site was measured.";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = 0.38 + (i / n) * 0.42;
  const opacity = useTransform(p, [start, start + 0.04], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {w}{" "}
    </motion.span>
  );
}

/** Pinned hero: name, then the character slides aside while the story lights up word by word. */
export function HeroScroll() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const titleOpacity = useTransform(p, [0, 0.22], [1, 0]);
  const titleScale = useTransform(p, [0, 0.22], [1, 0.92]);
  const titleY = useTransform(p, [0, 0.22], [0, -60]);
  const avX = useTransform(p, [0.12, 0.38], ["0vw", wide ? "-24vw" : "0vw"]);
  const avY = useTransform(p, [0.12, 0.38], [0, wide ? 0 : -140]);
  const avScale = useTransform(p, [0, 0.38], [1, wide ? 0.92 : 0.62]);
  const storyOpacity = useTransform(p, [0.3, 0.4], [0, 1]);
  const storyY = useTransform(p, [0.3, 0.4], [40, 0]);
  const cue = useTransform(p, [0, 0.06], [1, 0]);

  const words = STORY.split(" ");

  if (reduce) {
    return (
      <section className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 pb-24 pt-24 text-center">
        <p className="eyebrow">Hi, I&apos;m</p>
        <h1 className="headline-xl">Ishaan Singh.</h1>
        <Avatar className="w-72" />
        <NowPlaying />
        <p className="max-w-2xl text-2xl font-semibold leading-snug">{STORY}</p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260vh]" aria-label="Introduction">
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-center overflow-hidden px-4">
        <motion.div style={{ opacity: titleOpacity, scale: titleScale, y: titleY }} className="pointer-events-none absolute top-[11vh] z-10 text-center">
          <p className="eyebrow rise">Hi, I&apos;m</p>
          <h1 className="headline-xl rise mt-2 [animation-delay:80ms]">Ishaan Singh.</h1>
          <p className="rise mt-4 text-lg text-muted-foreground sm:text-2xl [animation-delay:160ms]">
            Backend. AI. ML. Cloud. Product.
          </p>
        </motion.div>

        <motion.div style={{ x: avX, y: avY, scale: avScale }} className="relative mt-[22vh] flex flex-col items-center sm:mt-[26vh]">
          <div className="pointer-events-none absolute inset-x-[-20%] bottom-0 top-[30%] rounded-full bg-primary/10 blur-3xl" aria-hidden />
          <Avatar className="relative h-[46vh] max-h-[520px] w-auto" />
          <NowPlaying className="relative -mt-6" />
        </motion.div>

        <motion.div
          style={{ opacity: storyOpacity, y: storyY }}
          className="absolute bottom-[10vh] left-4 right-4 mx-auto max-w-xl lg:bottom-auto lg:left-auto lg:right-[8vw] lg:top-1/2 lg:-translate-y-1/2"
        >
          <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">
            {words.map((w, i) => (
              <Word key={i} w={w} i={i} n={words.length} p={p} />
            ))}
          </p>
        </motion.div>

        <motion.div style={{ opacity: cue }} className="absolute bottom-6 flex flex-col items-center text-xs text-subtle">
          Scroll
          <ChevronDown size={18} className="mt-1 animate-bounce" aria-hidden />
        </motion.div>
      </div>
    </section>
  );
}
