import { PORTAL } from "@/lib/portal-gate";

const ROWS = [
  { ...PORTAL.v1, code: "200" },
  { ...PORTAL.paid, code: "402" },
  { ...PORTAL.finance, code: "402" },
  { ...PORTAL.private, code: "401" },
] as const;

export function PrivatePortal() {
  return (
    <section className="mt-8" aria-label="Desk matrix">
      <p className="font-mono text-xs uppercase tracking-widest text-ice">Desk matrix</p>
      <h2 className="mt-1 font-display text-3xl leading-none">Secure API access</h2>
      <p className="mt-2 text-mute">Card links are published only on the forty-nine and the one hundred twenty. A pass is not a key. Ledger earned is CAD $0.</p>
      <div className="mt-4 grid gap-2">
        {ROWS.map((row) => (
          <article key={row.path} className="glass rounded-xl border border-ice/25 px-4 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <strong>
                {row.tier} · {row.name}
              </strong>
              <span className="font-mono text-gold">
                CAD ${row.cad}
                {"term" in row && row.term ? ` · ${row.term}` : ""}
              </span>
            </div>
            <p className="mt-1 text-sm text-mute">{row.meaning}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {row.pay ? (
                <a
                  href={row.pay}
                  className="inline-flex min-h-11 items-center rounded-full border border-gold/50 px-4 font-mono text-xs uppercase tracking-widest text-gold"
                >
                  Card · ${row.cad}
                </a>
              ) : row.crypto ? (
                <span className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-widest text-gold">
                  Card link not published
                </span>
              ) : (
                <span className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-widest text-ice">
                  Open · no gate
                </span>
              )}
              {row.crypto ? (
                <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-ice/40 px-4 font-mono text-xs uppercase tracking-widest text-mute">
                  Crypto gate · shut
                </span>
              ) : null}
              <span className="ml-auto font-mono text-xs text-mute">
                {row.path} · {row.code}
              </span>
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-mute">
              {row.crypto ? "BTC · ETH · SOL · equal CAD · not a coin · no address" : "No crypto on a free look"}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
