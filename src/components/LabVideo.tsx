"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/work";

// A short silent explainer. It plays once when it is mostly in view and waits
// on its last frame. Readers who prefer less motion get that frame as a still
// and press play themselves.
export default function LabVideo({ video }: { video: NonNullable<Project["video"]> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "paused" | "ended">("idle");
  // Once someone has pressed the button, scrolling no longer decides.
  const manual = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !document.documentElement.classList.contains("motion")) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (manual.current || v.ended) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.55 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // A smooth progress line: timeupdate only fires a few times a second.
  useEffect(() => {
    if (state !== "playing") return;
    let raf = 0;
    const tick = () => {
      const v = ref.current;
      if (v?.duration && bar.current) bar.current.style.scale = `${v.currentTime / v.duration} 1`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [state]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    manual.current = true;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure>
      <div className="relative border border-line-strong">
        <video
          ref={ref}
          muted
          playsInline
          preload="none"
          poster={video.poster}
          width={1920}
          height={1080}
          aria-label={video.description}
          onPlay={() => setState("playing")}
          onPause={(e) => setState(e.currentTarget.ended ? "ended" : "paused")}
          onEnded={() => {
            setState("ended");
            if (bar.current) bar.current.style.scale = "1 1";
          }}
          onClick={toggle}
          className="block h-auto w-full cursor-pointer"
        >
          <source src={video.src} type="video/mp4" />
        </video>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 overflow-hidden">
          <span ref={bar} className="block h-full origin-left bg-violet [scale:0_1]" />
        </span>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-start justify-between gap-x-10 gap-y-3">
        <span className="max-w-[44rem] text-muted">{video.title}</span>
        <button type="button" onClick={toggle} className="link !py-0 text-accent">
          <span>{state === "playing" ? "Pause" : state === "ended" ? "Watch again" : "Play video"}</span>
        </button>
      </figcaption>
    </figure>
  );
}
