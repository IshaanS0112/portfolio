"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Apple-style product reveal: the screenshot opens from a rounded inset to full width as you scroll. */
export function RevealShot({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 22]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}% round 28px)`);

  return (
    <div ref={ref} className="relative">
      <motion.div style={reduce ? undefined : { clipPath, scale, borderRadius: radius }} className="overflow-hidden rounded-xl">
        <Image src={src} alt={alt} width={2880} height={1800} sizes="(min-width: 1200px) 1152px, 100vw" className="h-auto w-full" />
      </motion.div>
    </div>
  );
}
