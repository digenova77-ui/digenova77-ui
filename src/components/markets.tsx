import { useEffect, useState } from "react";
import { FINANCE_MATRIX } from "@/lib/portal-gate";

const ORDER = ["USD", "EUR", "GBP", "JPY", "CNY"] as const;

type Book = { ok: true; date: string; rates: Record<string, number>; source: string };
type State = { kind: "wait" } | { kind: "down" } | { kind: "up"; book: Book };

export function Markets() {
  const [state, setState] = useState<State>({ kind: "wait" });

  useEffect(() => {
    const ac = new AbortController();
    let timer = 0;

    async function load() {
      try {
        const res = await fetch("/api/markets", { signal: ac.signal, cache: "no-store" });
        const body = (await res.json()) as Book & { ok?: boolean };
        if (!res.ok || !body.ok || !body.date || !body.rates) {
          setState({ kind: "down" });
          return;
        }
        setState({ kind: "up", book: body });
      } catch {
        if (!ac.signal.aborted) setState({ kind: "down" });
      }
    }

    load();
    timer = window.setInterval(load, 30 * 60 * 1000);
    return () => {
      ac.abort();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="mt-6" aria-label="Markets">
      <p className="font-mono text-xs uppercase tracking-widest text-ice">Financial RTE</p>
      <h2 className="mt-1 font-display text-3xl leading-none">One Canadian dollar</h2>
      <p className="mt-2 text-sm text-mute">
        Daily central-bank reference. Not a live book. No shares. Card links for this matrix are not published.
      </p>
      {state.kind === "wait" ? <p className="mt-3 text-sm text-mute">Reading the reference.</p> : null}
      {state.kind === "down" ? <p className="mt-3 text-sm text-mute">No rate. Nothing invented.</p> : null}
      {state.kind === "up" ? (
        <>
          <p className="mt-3 font-mono text-xs text-mute">As of {state.book.date}</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 landscape:grid-cols-5">
            {ORDER.map((code) =>
              typeof state.book.rates[code] === "number" ? (
                <li key={code} className="glass rounded-xl border border-ice/25 px-3 py-3">
                  <span className="block font-mono text-xs text-mute">{code}</span>
                  <span className="mt-1 block font-mono text-lg tabular-nums text-gold">{state.book.rates[code]}</span>
                </li>
              ) : null,
            )}
          </ul>
        </>
      ) : null}
      <ul className="mt-4 grid gap-2" aria-label="Financial RTE matrix">
        {FINANCE_MATRIX.map((row) => (
          <li key={row.id} className="glass rounded-xl border border-ice/25 px-4 py-3">
            <div className="flex items-baseline justify-between gap-3">
              <strong>{row.name}</strong>
              <span className="font-mono text-gold">
                CAD ${row.cad}
                {row.term ? ` · ${row.term}` : ""}
              </span>
            </div>
            <p className="mt-1 text-sm text-mute">
              {row.seats} · {row.delivers}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-mute">
              {row.cad === 0 ? "Open · no gate" : "Card link not published · crypto gate shut"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
