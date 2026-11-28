import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Countdown } from "@/components/events/Countdown";
import { cn } from "@/lib/cn";
import type { UpcomingEvent as Ev } from "@/content/events";

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
const wa = (p: string, title: string) =>
  `https://wa.me/${p.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, I'd like to register for the ${title}.`)}`;

export function eventDateParts(date: string) {
  const d = new Date(`${date}T12:00:00+05:30`);
  return {
    day: d.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" }),
    month: d.toLocaleDateString("en-IN", { month: "long", timeZone: "Asia/Kolkata" }),
    year: d.toLocaleDateString("en-IN", { year: "numeric", timeZone: "Asia/Kolkata" }),
  };
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * The upcoming-event feature. `compact` is the homepage band (one poster, link to the events page);
 * the full version adds the second poster, agenda and audience.
 */
export function UpcomingEvent({ ev, compact = false }: { ev: Ev; compact?: boolean }) {
  const { day, month, year } = eventDateParts(ev.date);

  return (
    <Container
      data-cursor-invert
      className="relative isolate overflow-hidden rounded-[28px] bg-ink px-6 py-10 text-cream sm:px-12 sm:py-14"
    >
      <span aria-hidden className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-red/30 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-96 w-96 rounded-full bg-red/15 blur-3xl" />

      <div className="grid gap-10 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-14">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-red bg-red/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
            </span>
            Upcoming event
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-red-soft">{ev.region}</p>
          <h2 className="mt-3 font-display text-[clamp(2.1rem,5vw,4rem)] font-medium leading-[0.95] tracking-[-0.03em]">
            {ev.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">{ev.hook}</p>

          <div className="mt-8 grid gap-4 border-y border-cream/15 py-6 sm:grid-cols-[auto_1fr] sm:gap-10">
            <div className="flex items-center gap-4">
              <span className="font-display text-[3.6rem] font-medium leading-none text-red">{day}</span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold uppercase tracking-[0.12em]">{month}</span>
                <span className="block text-cream/60">
                  {ev.day}, {year}
                </span>
              </span>
            </div>
            <div className="flex items-start gap-3 sm:border-l sm:border-cream/15 sm:pl-10">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-red" />
              <span className="text-sm leading-relaxed">
                <span className="block text-base font-semibold text-white">
                  {ev.venue}, {ev.city}
                </span>
                <span className="block text-cream/60">{ev.address}</span>
              </span>
            </div>
          </div>

          <Countdown date={ev.date} className="mt-7" />

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={wa(ev.phones[0], ev.title)} target="_blank" rel="noopener noreferrer" data-cursor className="btn btn-accent [--sweep:var(--color-paper)] hover:text-ink!">
              Register on WhatsApp
              <Arrow />
            </a>
            {compact ? (
              <Link href="/events-media#upcoming" data-cursor className="btn border-paper bg-transparent text-paper [--sweep:var(--color-paper)] hover:text-ink">
                Event details
              </Link>
            ) : (
              <a href={tel(ev.phones[0])} data-cursor className="btn border-paper bg-transparent text-paper [--sweep:var(--color-paper)] hover:text-ink">
                Call to book
              </a>
            )}
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cream/60">
            <Icon name="phone" className="h-4 w-4 text-red" />
            {ev.phones.map((p) => (
              <a key={p} href={tel(p)} className="hoverline text-cream/85">
                {p}
              </a>
            ))}
          </p>
        </Reveal>

        <Reveal delay={120} className={cn("relative mx-auto w-full", compact ? "max-w-[420px]" : "max-w-[460px]")}>
          {!compact && ev.posters[1] && (
            <div className="absolute -right-2 top-8 hidden w-[62%] rotate-[5deg] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10 sm:block lg:-right-6">
              <Image src={ev.posters[1].src} alt={ev.posters[1].alt} width={1080} height={1350} sizes="280px" className="h-auto w-full" />
            </div>
          )}
          <div className={cn("relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10", !compact && "sm:w-[82%] sm:-rotate-[2deg]")}>
            <Image src={ev.posters[0].src} alt={ev.posters[0].alt} width={1080} height={1350} sizes="(max-width: 1024px) 90vw, 420px" className="h-auto w-full" />
          </div>
        </Reveal>
      </div>

      {!compact && (
        <div className="mt-14 grid gap-10 border-t border-cream/15 pt-12 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-soft">On the day</p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {ev.agenda.map((a, i) => (
                <li key={a.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <span className="font-display text-2xl font-medium text-red">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg text-white">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{a.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-red-soft">Who should come</p>
            <ul className="mt-6 flex flex-col gap-3">
              {ev.forWho.map((w) => (
                <li key={w} className="flex items-center gap-3 border-b border-cream/10 pb-3 text-base text-cream/85">
                  <Icon name="check" className="h-4 w-4 shrink-0 text-red" />
                  {w}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-cream/55">{ev.subtitle}</p>
          </div>
        </div>
      )}
    </Container>
  );
}
