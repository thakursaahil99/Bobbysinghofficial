"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { getLenis } from "@/components/fx/SmoothScroll";
import { cn } from "@/lib/cn";

type Photo = { src: string; alt: string; w: number; h: number };

/** Masonry photo wall with a keyboard-friendly lightbox. `limit` shows the first N only. */
export function EventGallery({ photos, limit, className }: { photos: Photo[]; limit?: number; className?: string }) {
  const shown = limit ? photos.slice(0, limit) : photos;
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)),
    [shown.length],
  );

  useEffect(() => {
    if (open === null) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.body.style.overflow = prev;
    };
  }, [open, close, step]);

  const cur = open === null ? null : shown[open];

  return (
    <>
      <div className={cn("columns-1 gap-3.5 sm:columns-2 lg:columns-3 [&>*]:mb-3.5", className)}>
        {shown.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            data-cursor="View"
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[16px] bg-paper-2"
            aria-label={`Open photo: ${p.alt}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 460px"
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {cur && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div className="relative flex max-h-full w-full max-w-6xl items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <Image
              src={cur.src}
              alt={cur.alt}
              width={cur.w}
              height={cur.h}
              sizes="100vw"
              className="h-auto max-h-[84vh] w-auto max-w-full rounded-xl object-contain"
            />
          </div>
          <p className="absolute bottom-5 left-1/2 w-[min(90vw,640px)] -translate-x-1/2 text-center text-sm text-cream/70">
            {cur.alt} · {(open ?? 0) + 1} / {shown.length}
          </p>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20">
            &times;
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-red">
            &larr;
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white hover:bg-red">
            &rarr;
          </button>
        </div>
      )}
    </>
  );
}
