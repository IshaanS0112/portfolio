import { ImageResponse } from "next/og";

export const alt = "Ishaan Singh — Ishaan Singh.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social cards can't read CSS variables; these are the Graphite token values.
const C = { bg: "#000000", text: "#F5F5F7", muted: "#A1A1A6", subtle: "#1D1D1F", accent: "#2997FF" };

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: C.bg, display: "flex", position: "relative", padding: 72, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, color: C.muted, fontSize: 22, letterSpacing: 2 }}>
          <div style={{ width: 4, height: 20, background: C.accent }} />
          BACKEND · AI · ML · CLOUD · PRODUCT
        </div>
        <div style={{ display: "flex", fontSize: 120, fontWeight: 700, color: C.text, lineHeight: 1, letterSpacing: -3, maxWidth: 900 }}>
          Ishaan Singh.
        </div>
        <div style={{ display: "flex", gap: 48, color: C.muted, fontSize: 24 }}>
          <span style={{ display: "flex", gap: 10 }}><span style={{ color: C.text }}>2,500+</span><span>tests</span></span>
          <span style={{ display: "flex", gap: 10 }}><span style={{ color: C.text }}>12</span><span>projects, every number measured</span></span>
          
        </div>
      </div>
    ),
    size,
  );
}
