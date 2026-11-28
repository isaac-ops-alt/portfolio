"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Photo } from "@/data/profile";
import { ArrowLeft, ArrowRight, Close, Expand } from "./Icons";

// Which photos appear in the grid, how much space each takes, and where to
// focus the crop. Every photo, shown or not, is reachable in the lightbox.
export type Tile = { index: number; className?: string; pos?: string; sizes: string };

// A bento grid of photos. Any tile opens a full-screen lightbox: ← / → or a
// swipe moves between photos, Esc or the backdrop closes it, and focus goes
// back to the tile that opened it.
export default function Gallery({ photos, label, tiles }: { photos: Photo[]; label: string; tiles: Tile[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const [current, setCurrent] = useState<number | null>(null);

  const open = (index: number, from: HTMLElement) => {
    opener.current = from;
    setCurrent(index);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (by: number) => setCurrent((i) => (i === null ? i : (i + by + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setCurrent(null);
      opener.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  // The page behind stays still while the lightbox is open.
  const isOpen = current !== null;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [isOpen]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    swiped.current = false;
    if (e.pointerType !== "mouse") swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) {
      swiped.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  const photo = current === null ? null : photos[current];
  const hidden = photos.length - tiles.length;

  return (
    <>
      {/* self-start: if a grid parent stretched this to the row's height, the
          aspect ratio would derive the width from it and overflow the column. */}
      <ul className="grid aspect-square w-full grid-cols-3 grid-rows-2 gap-2 self-start sm:aspect-[4/3] sm:gap-3 lg:sticky lg:top-24">
        {tiles.map((t, n) => {
          const p = photos[t.index];
          const showsMore = n === tiles.length - 1 && hidden > 0;
          return (
            <li key={p.src} className={t.className}>
              <button
                type="button"
                onClick={(e) => open(t.index, e.currentTarget)}
                aria-label={showsMore ? `View all ${photos.length} photos` : `Enlarge photo: ${p.caption}`}
                className="group/tile relative block size-full overflow-clip rounded-2xl border border-line bg-surface-2"
              >
                <Image
                  src={p.src}
                  alt=""
                  fill
                  sizes={t.sizes}
                  style={{ objectPosition: t.pos ?? "50% 50%" }}
                  className="object-cover transition-transform duration-1000 ease-expo group-hover/tile:scale-[1.05]"
                />
                {showsMore ? (
                  <span className="absolute inset-0 grid place-items-center bg-bg/65 font-mono text-sm text-fg transition-colors duration-300 group-hover/tile:bg-bg/50">
                    +{hidden} more
                  </span>
                ) : (
                  <span className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-bg/70 text-fg opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100">
                    <Expand className="size-3.5" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={photo ? `${label}: photo ${(current ?? 0) + 1} of ${photos.length}` : label}
        onKeyDown={onKeyDown}
        // A tap on the backdrop closes; the end of a swipe doesn't.
        onClick={(e) => e.target === e.currentTarget && !swiped.current && close()}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className="lightbox"
      >
        <button type="button" onClick={close} aria-label="Close" className="lightbox-btn right-4 top-4 sm:right-6 sm:top-6">
          <Close />
        </button>
        {photo && (
          <figure key={photo.src} className="lightbox-figure">
            <div className="relative min-h-0 flex-1">
              <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="flex items-baseline justify-between gap-6 px-1 pt-4 text-sm text-fg/80">
              <span>{photo.caption}</span>
              <span className="shrink-0 font-mono text-xs text-muted">
                {(current ?? 0) + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="lightbox-btn left-4 top-1/2 -translate-y-1/2 sm:left-6">
          <ArrowLeft />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className="lightbox-btn right-4 top-1/2 -translate-y-1/2 sm:right-6">
          <ArrowRight />
        </button>
      </dialog>
    </>
  );
}
