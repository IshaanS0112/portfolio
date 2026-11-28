"use client";

import { useEffect, useState } from "react";
import { ago } from "@/lib/time";

/** Server renders the date; the client swaps in relative time after mount. */
export function Ago({ iso }: { iso: string }) {
  const [text, setText] = useState(() =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
  );
  useEffect(() => {
    const id = requestAnimationFrame(() => setText(ago(iso)));
    return () => cancelAnimationFrame(id);
  }, [iso]);
  return <time dateTime={iso} suppressHydrationWarning>{text}</time>;
}
