"use client";

import { DM_Sans, Poppins } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { ArrowUpRight } from "./Icons";
import { nth } from "./ui";
import "./stages.css";

// The openings of orvexalab.tech and of Skalen, rebuilt here with Orvexa's own
// film, logo, words and app previews. They are live pages rather than a screen
// recording, so they stay sharp at any size. When the company's site changes,
// change them here too.
//
// `card` is a picture inside a link; `full` is a band across a case study.
// Nothing moves until a stage is on screen, and it rests whenever it isn't.

// Orvexa's typefaces, fetched only where a stage is shown.
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm", preload: false });
const poppins = Poppins({ subsets: ["latin"], weight: "700", variable: "--font-poppins", preload: false });

export type StageName = "orvexa" | "skalen";
type Size = "card" | "full";
type Scene = { size: Size; on: boolean; live: boolean };

export default function Stage({
  name,
  size = "card",
  active = true,
  held = false,
}: {
  name: StageName;
  size?: Size;
  // False while something else is being shown in its place.
  active?: boolean;
  // True once someone has pressed pause.
  held?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);
  if (near && active && !on) setOn(true);

  useEffect(() => {
    const el = box.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const io = new IntersectionObserver(([e]) => setNear(e.intersectionRatio >= 0.35), { threshold: [0, 0.35] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const live = near && active && !held;
  const Show = name === "orvexa" ? Orvexa : Skalen;
  return (
    <div
      ref={box}
      className={`stage stage-${name} stage-${size} ${dmSans.variable} ${poppins.variable}`}
      data-on={on ? "" : undefined}
      data-live={live ? "" : undefined}
      // Inside a link the caption already says what this is.
      aria-hidden={size === "card" || undefined}
    >
      <Show size={size} on={on} live={live} />
    </div>
  );
}

export function StageBand({ name }: { name: StageName }) {
  const [held, setHeld] = useState(false);
  return (
    <section
      aria-label={name === "orvexa" ? "The opening of orvexalab.tech" : "Skalen, design preview"}
      data-tone={name === "orvexa" ? "ink" : "paper"}
      className="relative"
    >
      <Stage name={name} size="full" held={held} />
      <HoldButton name={name} held={held} onChange={setHeld} />
    </section>
  );
}

// Shown only when things move; see `.hold` in stages.css.
export function HoldButton({ name, held, onChange }: { name: StageName; held: boolean; onChange: (held: boolean) => void }) {
  return (
    <button
      type="button"
      className={`hold hold-${name}`}
      aria-label={held ? "Play animation" : "Pause animation"}
      onClick={() => onChange(!held)}
    >
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="size-4">
        {held ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
      </svg>
    </button>
  );
}

/* ---------------------------------------------------------------- Orvexa */

function Orvexa({ size, on, live }: Scene) {
  const orbit = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [rolling, setRolling] = useState(false);

  // The film is only asked for once the stage is on, and never on a metered or
  // very slow connection: the still underneath is its first frame.
  useEffect(() => {
    if (!on) return;
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (net?.saveData || /2g/.test(net?.effectiveType ?? "")) return;
    const large = size === "full" && window.innerWidth >= 900;
    const id = setTimeout(() => setSrc(large ? "/video/orvexa-orbit.mp4" : "/video/orvexa-orbit-small.mp4"));
    return () => clearTimeout(id);
  }, [on, size]);

  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (live) v.play().catch(() => {});
    else v.pause();
  }, [live, src]);

  useLean(orbit, film, live);

  return (
    <>
      <div className={size === "full" ? "wrap orx" : "orx"}>
        <div className="orx-copy">
          {size === "card" && <Brand />}
          <p className="orx-title">
            {["Software built", "around how", "you work"].map((line, i) => (
              <span key={line} className="orx-line" style={nth(i)}>
                <span>
                  {line}
                  {i === 2 && <span className="orx-dot">.</span>}
                </span>{" "}
              </span>
            ))}
          </p>
          <p className="orx-lede">We build custom applications, connect your tools and automate repetitive tasks.</p>
          {size === "full" && (
            <a href="https://orvexalab.tech/" target="_blank" rel="noopener noreferrer" className="orx-button">
              <span>Open the live site</span>
              <ArrowUpRight className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
        <div ref={orbit} aria-hidden className="orx-orbit" data-rolling={rolling ? "" : undefined}>
          <Image src="/images/work/orvexa/orbit.webp" alt="" width={1056} height={896} sizes={size === "full" ? "(min-width: 64rem) 50vw, 96vw" : "(min-width: 64rem) 28vw, 96vw"} />
          {src && (
            <video ref={film} src={src} muted loop playsInline preload="auto" tabIndex={-1} disablePictureInPicture onPlaying={() => setRolling(true)} />
          )}
        </div>
      </div>
      <div aria-hidden className="orx-intro">
        <Brand intro />
      </div>
    </>
  );
}

function Brand({ intro = false }: { intro?: boolean }) {
  return (
    <span className={`orx-brand ${intro ? "orx-brand-intro" : ""}`}>
      <span className="orx-mark" />
      <span className="orx-bar" />
      <span className="orx-word">
        <span className="orx-name">
          {[..."ORVEXA"].map((c, i) => (
            <span key={i} style={nth(i)}>
              {c}
            </span>
          ))}
        </span>
        <span className="orx-labs">LABS</span>
      </span>
    </span>
  );
}

// As on Orvexa's own site: the orbit leans towards a mouse, and turns faster
// while the page is being scrolled.
function useLean(orbit: RefObject<HTMLDivElement | null>, film: RefObject<HTMLVideoElement | null>, live: boolean) {
  useEffect(() => {
    const el = orbit.current;
    if (!el || !live) return;
    let raf = 0;
    let toX = 0;
    let toY = 0;
    let x = 0;
    let y = 0;
    let rush = 0;
    let last = window.scrollY;
    const frame = () => {
      raf = 0;
      const now = window.scrollY;
      rush += (Math.min(1, Math.abs(now - last) / 40) - rush) * 0.09;
      last = now;
      x += (toX - x) * 0.07;
      y += (toY - y) * 0.07;
      el.style.setProperty("--lean-x", `${(x * 9).toFixed(2)}deg`);
      el.style.setProperty("--lean-y", `${(-y * 7).toFixed(2)}deg`);
      const v = film.current;
      const rate = 1 + Math.round(rush * 25) / 10;
      if (v && v.playbackRate !== rate) v.playbackRate = rate;
      if (rush > 0.01 || Math.abs(toX - x) + Math.abs(toY - y) > 0.004) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      toX = (e.clientX / window.innerWidth) * 2 - 1;
      toY = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", wake);
    };
  }, [orbit, film, live]);
}

/* ---------------------------------------------------------------- Skalen */

const screens = [
  { tab: "Today", src: "/images/work/skalen/today.webp", alt: "Skalen home screen: time spent in chosen apps today, pause moments and focus time." },
  { tab: "A pause", src: "/images/work/skalen/pause.webp", alt: "Skalen prompt: Pause for a second. You've opened Instagram several times in the last half hour. Do you want to keep going?" },
  { tab: "Focus", src: "/images/work/skalen/focus.webp", alt: "Skalen study session: a timer with 1 hour 16 minutes left, during which chosen apps ask before they open." },
];

function Skalen({ size, on }: Scene) {
  const [front, setFront] = useState(1);
  // Someone who picks a screen keeps it.
  const [chosen, setChosen] = useState(false);
  const full = size === "full";

  return (
    <div className={full ? "wrap skl" : "skl"}>
      <div className="skl-copy">
        {full && <p className="skl-kick">Orvexa Labs product</p>}
        <p className="skl-word" role="img" aria-label="Skalen" />
        <p className="skl-status">In development · Not yet released</p>
        <p className="skl-ask">
          {"What if you paused before reopening an app?".split(" ").map((w, i) => (
            <span key={i} className="skl-w" style={nth(i)}>
              <span>{w}</span>{" "}
            </span>
          ))}
        </p>
      </div>
      <div className="skl-trio">
        <div className="skl-phones">
          <span aria-hidden className="skl-arc" />
          <span aria-hidden className="skl-arc skl-bead" />
          {screens.map((s, i) => (
            <div key={s.tab} className="skl-phone" data-pos={["front", "right", "left"][(i - front + 3) % 3]}>
              <Image src={s.src} alt={full ? `${s.alt} Design preview.` : ""} width={600} height={1298} sizes={full ? "(min-width: 64rem) 19vw, 44vw" : "(min-width: 64rem) 11vw, 44vw"} />
            </div>
          ))}
        </div>
        <div className="skl-tabs" role={full ? "group" : undefined} aria-label={full ? "App screens" : undefined}>
          {screens.map((s, i) => {
            const current = i === front;
            const inner = (
              <>
                {s.tab}
                {/* The line fills while a screen is up; when it is full, the next one comes forward. */}
                {current && (
                  <span
                    aria-hidden
                    className="skl-line"
                    data-run={on && !chosen ? "" : undefined}
                    onAnimationEnd={() => setFront((i + 1) % screens.length)}
                  />
                )}
              </>
            );
            return full ? (
              <button
                key={s.tab}
                type="button"
                aria-pressed={current}
                className="skl-tab"
                onClick={() => {
                  setFront(i);
                  setChosen(true);
                }}
              >
                {inner}
              </button>
            ) : (
              <span key={s.tab} className="skl-tab" data-current={current ? "" : undefined}>
                {inner}
              </span>
            );
          })}
        </div>
        {full && <p className="skl-note">Design preview</p>}
      </div>
    </div>
  );
}
