import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// The social card shown when the site is shared. Generated once at build time.
export const alt = `${site.shortName}. ${site.headline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = await readFile(join(process.cwd(), "public/images/office-portrait.jpg"), "base64");

const name = site.shortName;
const footer = `${site.name} / isaacmvodo.com`;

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
  const [bold, medium] = await Promise.all([loadFont(700, name + site.headline.join("")), loadFont(500, footer)]);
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
          flexDirection: "column",
          padding: "28px 44px 0",
          background: "#c1b4fa",
          color: "#171421",
          fontFamily: fonts.length ? "Space Grotesk" : undefined,
        }}
      >
        <div style={{ display: "flex", fontSize: 190, fontWeight: 700, lineHeight: 1, letterSpacing: -9, whiteSpace: "nowrap" }}>{name}</div>
        <div style={{ display: "flex", height: 2, background: "#171421", marginTop: 26 }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 26, flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingBottom: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 52, fontWeight: 700, lineHeight: 1.2, letterSpacing: -2 }}>
              {site.headline.map((line) => (
                <div key={line} style={{ display: "flex" }}>
                  {line}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 500 }}>{footer}</div>
          </div>
          <div style={{ display: "flex", width: 380, height: 360, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>. */}
            <img src={`data:image/jpeg;base64,${portrait}`} width={380} height={472} alt="" />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
