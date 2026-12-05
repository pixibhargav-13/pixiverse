import { ImageResponse } from "next/og";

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
          color: "#0E1116",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0E1116", display: "flex", flexWrap: "wrap", padding: 12, gap: 6 }}>
            <div style={{ width: 13, height: 13, borderRadius: 4, background: "#fff" }} />
            <div style={{ width: 13, height: 13, borderRadius: 4, background: "#2F5BFF" }} />
            <div style={{ width: 13, height: 13, borderRadius: 4, background: "rgba(255,255,255,0.55)" }} />
          </div>
          <div style={{ fontSize: 36, fontWeight: 600, display: "flex" }}>
            pixiverse<span style={{ color: "#2F5BFF" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 500, letterSpacing: -3, lineHeight: 1.02 }}>Software that holds up</div>
          <div style={{ fontSize: 88, fontStyle: "italic", color: "#2F5BFF", letterSpacing: -2, lineHeight: 1.1 }}>in production.</div>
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
