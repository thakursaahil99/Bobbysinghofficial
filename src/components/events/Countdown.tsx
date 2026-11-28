"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Days / hours / minutes until the event day starts (IST). Renders nothing until mounted, so SSG output stays stable. */
export function Countdown({
  date,
  className,
  tone = "dark",
}: {
  date: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className={cn("h-[74px]", className)} aria-hidden />;

  const start = new Date(`${date}T09:00:00+05:30`).getTime();
  const end = new Date(`${date}T23:59:59+05:30`).getTime();
  const box =
    tone === "dark"
      ? "bg-white/10 text-white ring-1 ring-white/15"
      : "bg-card text-ink ring-1 ring-line";
  const sub = tone === "dark" ? "text-white/60" : "text-mute";

  if (now > end) {
    return (
      <p className={cn("text-sm font-semibold uppercase tracking-[0.14em]", sub, className)}>
        This event has taken place
      </p>
    );
  }
  if (now >= start) {
    return (
      <p className={cn("inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em]", className)}>
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red" />
        Happening today
      </p>
    );
  }

  const diff = start - now;
  const parts = [
    { v: Math.floor(diff / 86_400_000), l: "Days" },
    { v: Math.floor((diff / 3_600_000) % 24), l: "Hours" },
    { v: Math.floor((diff / 60_000) % 60), l: "Mins" },
  ];

  return (
    <div className={cn("flex gap-2.5", className)} role="timer" aria-label={`${parts[0].v} days to go`}>
      {parts.map((p) => (
        <div key={p.l} className={cn("min-w-[68px] rounded-xl px-3 py-2.5 text-center", box)}>
          <span className="block font-display text-[1.7rem] font-medium leading-none tabular-nums">
            {String(p.v).padStart(2, "0")}
          </span>
          <span className={cn("mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.16em]", sub)}>
            {p.l}
          </span>
        </div>
      ))}
    </div>
  );
}
