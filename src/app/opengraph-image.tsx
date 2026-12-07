import { ImageResponse } from "next/og";
import { markPaths, wordPaths } from "@/components/ui/logo-paths";

export const alt = "Pixiverse Technology. Software that holds up in production.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#FAFAF7",
          backgroundImage: "linear-gradient(to right, rgba(14,17,22,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,17,22,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          color: "#0E0F24",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="72" height="72" viewBox="0 0 161.2 161.2" fill="#0e0f24">
            {markPaths.map((p, i) => <path key={i} d={p.d} />)}
          </svg>
          <svg width="300" height="20" viewBox="0 0 250.8 16.8" fill="#0e0f24">
            {wordPaths.map((d, i) => <path key={i} d={d} />)}
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 500, letterSpacing: -3, lineHeight: 1.02 }}>Software that holds up</div>
          <div style={{ fontSize: 88, fontWeight: 500, color: "#9aa0a8", letterSpacing: -3, lineHeight: 1.06 }}>in production.</div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 24, color: "#6B7280" }}>
          <span>Product engineering</span>
          <span>Mobile</span>
          <span>Data and BI</span>
          <span>Cloud</span>
          <span>AI</span>
        </div>
      </div>
    ),
    size,
  );
}
