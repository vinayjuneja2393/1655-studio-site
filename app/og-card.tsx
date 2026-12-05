import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared share-card layout: black ground, the fox mark on its pink tile, one white line and one pink line. */
export async function ogCard({ white, pink, label }: { white: string; pink: string; label: string }) {
  const logo = await readFile(join(process.cwd(), "public/logo.svg"), "utf8");
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#000000",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={72} height={72} style={{ borderRadius: 16 }} />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>1655 STUDIO</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -2 }}>
          <div>{white}</div>
          <div style={{ color: "#FF1D67" }}>{pink}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
          <div>{label}</div>
          <div style={{ color: "#FEBB22" }}>1655.studio</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
