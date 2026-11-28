"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className={`inline-flex h-11 items-center gap-2 rounded-md border border-border-strong bg-surface-2 px-4 text-sm text-foreground transition-colors duration-120 hover:border-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px ${className}`}
      aria-live="polite"
    >
      {done ? <Check size={16} strokeWidth={1.5} className="text-primary" aria-hidden /> : <Copy size={16} strokeWidth={1.5} aria-hidden />}
      {done ? "Copied to clipboard" : "Copy email"}
    </button>
  );
}
