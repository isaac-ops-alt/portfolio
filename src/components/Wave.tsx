"use client";

import { useRef, type CSSProperties } from "react";

const REACH = 1.15; // how far the cursor is felt, in letter heights
const HEAVY = 700;
const LIGHT = 300;

type Letter = { el: HTMLElement; x: number; now: number; to: number };

// Large type that rises letter by letter, then thins and lifts under a mouse:
// the structure giving way where it is pressed. Read aloud, it is plain text.
export default function Wave({ text }: { text: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const letters = useRef<Letter[]>([]);
  const raf = useRef(0);

  const draw = () => {
    let moving = false;
    for (const l of letters.current) {
      l.now += (l.to - l.now) * 0.16;
      if (Math.abs(l.to - l.now) > 0.004) moving = true;
      else l.now = l.to;
      l.el.style.fontWeight = String(Math.round(HEAVY - (HEAVY - LIGHT) * l.now));
      l.el.style.translate = `0 ${(-0.055 * l.now).toFixed(4)}em`;
    }
    if (moving) {
      raf.current = requestAnimationFrame(draw);
      return;
    }
    raf.current = 0;
    // At rest: hand the letters back to the stylesheet.
    if (letters.current.every((l) => l.to === 0)) {
      letters.current.forEach((l) => l.el.removeAttribute("style"));
      letters.current = [];
    }
  };
  const wake = () => {
    if (!raf.current) raf.current = requestAnimationFrame(draw);
  };

  const measure = () => {
    if (letters.current.length || !box.current) return;
    if (!document.documentElement.classList.contains("motion")) return;
    letters.current = [...box.current.querySelectorAll<HTMLElement>(".ch > span")].map((el) => {
      const r = el.getBoundingClientRect();
      // Hold each letter's full-weight width, so the word never changes length.
      el.style.width = `${r.width / parseFloat(getComputedStyle(el).fontSize)}em`;
      return { el, x: r.left + r.width / 2, now: 0, to: 0 };
    });
  };

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={box}
        aria-hidden
        className="wave"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          measure();
          const reach = REACH * parseFloat(getComputedStyle(e.currentTarget).fontSize);
          for (const l of letters.current) {
            const d = Math.min(1, Math.abs(e.clientX - l.x) / reach);
            l.to = (1 - d) ** 2 * (1 + 2 * d);
          }
          wake();
        }}
        onPointerLeave={() => {
          letters.current.forEach((l) => (l.to = 0));
          wake();
        }}
      >
        {[...text].map((c, i) =>
          c === " " ? (
            " "
          ) : (
            <span key={i} className="ch" style={{ "--i": i } as CSSProperties}>
              <span>{c}</span>
            </span>
          ),
        )}
      </span>
    </>
  );
}
