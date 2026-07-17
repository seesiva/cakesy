import { ImageResponse } from "next/og";

export const alt = "Cakesy — Artisan Patisserie, Coimbatore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded Open Graph card (design-system/06 · SEO). Brand palette; serif fallback. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FBF7F0",
          color: "#241F1B",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 12, color: "#5E7C9B", textTransform: "uppercase" }}>
          Artisan Patisserie
        </div>
        <div style={{ fontSize: 200, color: "#B7893F", marginTop: 8, marginBottom: 8 }}>
          cakesy
        </div>
        <div style={{ fontSize: 34, color: "#6B5F52" }}>
          Handcrafted cakes · Coimbatore · Since 2019
        </div>
      </div>
    ),
    { ...size },
  );
}
