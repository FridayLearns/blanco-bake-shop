import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data/site";

export const runtime = "edge";

export const alt = `${siteConfig.name} — Artisan Bakery in Wah Cantt`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background:
            "radial-gradient(circle at 25% 20%, #FBF7EF 0%, #F3EBDB 60%, #E5DDD0 100%)",
          padding: 72,
          position: "relative",
          fontFamily: "serif",
        }}
      >
        <div style={{ position: "absolute", top: 40, left: 40, right: 40, bottom: 40, border: "2px solid #D4AF37", borderRadius: 24, display: "flex" }} />
        <div style={{ position: "absolute", top: 52, left: 52, right: 52, bottom: 52, border: "1px solid rgba(212,175,55,0.4)", borderRadius: 18, display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24, marginLeft: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", border: "3px solid #D4AF37", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800, color: "#D4AF37", background: "rgba(212,175,55,0.08)" }}>B</div>
          <span style={{ fontSize: 20, letterSpacing: 8, color: "#B8941F", fontWeight: 600 }}>EST. 2011 · WAH CANTT</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 40, marginLeft: 24, flex: 1, justifyContent: "center" }}>
          <span style={{ fontSize: 116, fontWeight: 900, lineHeight: 1, color: "#2A1F16", letterSpacing: -2 }}>Blanco</span>
          <span style={{ fontSize: 44, fontWeight: 600, color: "#D4AF37", letterSpacing: 12, marginTop: 8, textTransform: "uppercase" }}>Bake Shop</span>
          <span style={{ fontSize: 30, color: "#6B5238", marginTop: 28, maxWidth: 820, fontStyle: "italic" }}>Handcrafted breads, croissants & celebration cakes — baked fresh every dawn with stone-milled flour & zero shortcuts.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginLeft: 24, marginRight: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 28 }}>
            {["Sourdough", "Croissants", "Cakes", "Jams"].map((t) => (
              <span key={t} style={{ fontSize: 22, color: "#4A3728", fontWeight: 600, letterSpacing: 1 }}>{t}</span>
            ))}
          </div>
          <span style={{ fontSize: 22, color: "#D4AF37", fontWeight: 700, letterSpacing: 2 }}>★ 4.9 · 2,847 reviews</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
