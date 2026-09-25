import { RteTable } from "@/components/rte-table";

export function GalacticRte() {
  return (
    <main className="holo-field mx-auto min-h-dvh max-w-xl bg-[#05070c] px-4 pb-24 pt-6 text-ink landscape:max-w-5xl">
      <div className="holo-stars" aria-hidden />
      <div className="holo-scan" aria-hidden />
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-ice">AI watchdog</p>
          <h1 className="mt-1 font-display text-5xl leading-none">RTE desk</h1>
          <p className="mt-2 max-w-sm text-mute">Built for biosynthetic operation. The host stays safe.</p>
        </div>
        <p className="shrink-0 rounded-full border border-gold/50 px-3 py-2 font-mono text-xs tracking-widest text-gold">
          HOLD
        </p>
      </header>
      <RteTable />
      <p className="mt-4 text-sm text-mute">A deck is the model. A card is the data. A card can open another deck. The front door stays the cafe.</p>
      <nav className="dock inset-x-0 bottom-0 flex justify-around border-t border-ice/25 bg-[#070b12] px-2 py-3 font-mono text-xs uppercase tracking-widest">
        <a href="https://dualiscapax.ai" className="px-3 py-2 text-mute">Cafe</a>
        <a href="https://dualiscapax.ai/rte/" className="px-3 py-2 text-ice">RTE</a>
        <a href="https://dualiscapax.ai/unity" className="px-3 py-2 text-mute">Unity</a>
        <a href="https://dualiscapax.ai/hockey/" className="px-3 py-2 text-mute">Hockey</a>
      </nav>
    </main>
  );
}
