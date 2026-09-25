import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const DOCK = [
  { to: "/", label: "RTE" },
  { to: "/sima", label: "SIMA" },
  { to: "/sandbox", label: "Sandbox" },
  { to: "/ice", label: "Ice" },
] as const;

export function DeskShell({
  badge,
  pill,
  title,
  lede,
  children,
  active,
}: {
  badge: string;
  pill?: string;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
  active: (typeof DOCK)[number]["to"];
}) {
  return (
    <div className="min-h-dvh bg-bg text-ink">
      <header className="mx-auto max-w-md px-4 pb-1 pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ice">{badge}</p>
          {pill ? (
            <span className="rounded-full border border-gold/35 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold">
              {pill}
            </span>
          ) : null}
        </div>
        <h1 className="mt-2 font-display text-[clamp(1.7rem,7vw,2.35rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
          {title}
        </h1>
        {lede ? <div className="mt-3 text-[1.05rem] leading-snug text-mute">{lede}</div> : null}
      </header>
      <main className="mx-auto max-w-md px-4 pb-24 pt-4">{children}</main>
      <nav
        className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-line bg-bg/95 pb-[calc(0.55rem+env(safe-area-inset-bottom))] pt-2 font-mono text-[0.68rem] uppercase tracking-[0.08em]"
        aria-label="RTE dock"
      >
        {DOCK.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              "flex h-11 min-w-14 items-center justify-center px-2 text-mute",
              active === item.to && "text-ice",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("mb-3.5 rounded-xl border border-line bg-card p-4", className)}>
      {children}
    </section>
  );
}

export function Seed({ children }: { children: ReactNode }) {
  return (
    <p className="mb-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-gold">{children}</p>
  );
}

export function Pull({ children }: { children: ReactNode }) {
  return (
    <p className="my-4 border-l-2 border-ice pl-3.5 font-display italic text-ink/85">{children}</p>
  );
}

export function FloorLink({
  to,
  title,
  note,
  pill,
}: {
  to: string;
  title: string;
  note: string;
  pill?: string;
}) {
  return (
    <Link
      to={to}
      className="block rounded-lg border border-line bg-card p-4 text-ink"
    >
      <span className="flex items-baseline justify-between gap-2">
        <b className="font-display text-base font-semibold">{title}</b>
        {pill ? (
          <span className="shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-gold">
            {pill}
          </span>
        ) : null}
      </span>
      <span className="mt-1 block text-sm text-mute">{note}</span>
    </Link>
  );
}
