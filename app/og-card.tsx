import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

type Face = { name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" };

/** One face with only the letters a card needs, from Google Fonts. Throws if it can't be fetched. */
async function face(name: string, family: string, weight: Face["weight"], letters: string): Promise<Face> {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(letters)}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  const file = url ? await fetch(url) : null;
  if (!file?.ok) throw new Error(`No font file for ${name}`);
  return { name, data: await file.arrayBuffer(), weight, style: "normal" };
}

/**
 * The site's own faces for a share card. All or none: a missing face borrows letters from the others and mixes them inside a word.
 * The cards are drawn at build time, and use the built-in font if Google can't be reached.
 */
async function faces(headline: string, rest: string) {
  try {
    return await Promise.all([
      face("Head", "Dela+Gothic+One", 400, headline),
      face("Text", "Figtree:wght@400", 400, rest),
      face("Text", "Figtree:wght@700", 700, rest),
    ]);
  } catch {
    return undefined;
  }
}

/** Shared share-card layout: black ground, the fox mark on its pink tile, one white line and one pink line. */
export async function ogCard({ white, pink, label }: { white: string; pink: string; label: string }) {
  const fonts = await faces(white + pink, `1655 STUDIO 1655.studio ${label}`);
  // Both lines are kept to one row each: 1056px of card, and about 0.64 of the size for each wide letter.
  const size = Math.max(48, Math.min(82, Math.floor(1056 / (0.64 * Math.max(white.length, pink.length)))));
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
          fontFamily: fonts ? "Text" : undefined,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={72} height={72} style={{ borderRadius: 16 }} />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>1655 STUDIO</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: size,
            fontFamily: fonts ? "Head" : undefined,
            fontWeight: fonts ? 400 : 700,
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
          }}
        >
          <div>{white}</div>
          <div style={{ color: "#FF1D67" }}>{pink}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
          <div>{label}</div>
          <div style={{ color: "#FEBB22" }}>1655.studio</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
