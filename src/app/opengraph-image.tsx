import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The social card shown when the site is shared. Generated once at build time.
export const alt = `${site.name} — ${site.eyebrow}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = await readFile(join(process.cwd(), "public/images/headshot.jpg"), "base64");

const name = site.name.toUpperCase();
const kicker = site.eyebrow.toUpperCase();
const headline = `${site.headline[0]} ${site.headline[1]}`;
const footer = "isaacmvodo.com · London";

// Satori needs TTF/OTF, so ask Google Fonts for just the glyphs used here.
// If that fails the card still renders, in the default font.
async function loadFont(weight: number, text: string) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image() {
  const [bold, medium] = await Promise.all([loadFont(700, name), loadFont(500, kicker + headline + footer)]);
  const fonts = [
    ...(bold ? [{ name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const }] : []),
    ...(medium ? [{ name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#08090b",
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(124,92,255,0.28), transparent 52%), radial-gradient(circle at 92% 96%, rgba(124,92,255,0.16), transparent 45%)",
          color: "#f4f4f5",
          fontFamily: fonts.length ? "Space Grotesk" : undefined,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ display: "flex", fontSize: 16, fontWeight: 500, letterSpacing: 2, color: "#a99bff", whiteSpace: "nowrap" }}>
            {kicker}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: -2,
            }}
          >
            {name}
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 32, fontWeight: 500, lineHeight: 1.25 }}>
            {headline}
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 44, fontSize: 22, fontWeight: 500, color: "#8a8f98" }}>
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#34d399", marginRight: 14 }} />
            {footer}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 340,
            height: 425,
            borderRadius: 28,
            border: "2px solid rgba(169,155,255,0.6)",
            overflow: "hidden",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
          <img src={`data:image/jpeg;base64,${portrait}`} width={340} height={425} alt="" style={{ objectFit: "cover" }} />
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
