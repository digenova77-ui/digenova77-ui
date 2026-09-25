import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { IrisSeat } from "@/components/iris-seat";
import { FINANCE_MATRIX, PORTAL } from "@/lib/portal-gate";

const SITE = "https://dualiscapax.ai";

const ROOMS = [
  { id: "Unity", href: "/unity", note: "You. The center. Free to open.", telem: "The center is you." },
  { id: "SIMA", href: "/rte/sima-dclm/", note: "Biosynthetic. Not our clinic.", telem: "Built for biosynthetic operation." },
  { id: "Hockey", href: "/hockey/", note: "Your league door.", telem: "Your league." },
  { id: "Ice", href: "/rte/ice/", note: "Your sheet. Not flattened.", telem: "Your sheet." },
  { id: "Easthill", href: "/rte/easthill/", note: "One child. Your family.", telem: "One child." },
  { id: "Encycl", href: "/encyclopedia.html", note: "The hall a stranger can check.", telem: "A stranger can check." },
] as const;

const PAIRS = ["USD", "EUR", "GBP", "JPY", "CNY"] as const;

type Day = { clock: string; phase: string; zone: string };
type Book = { date: string; rates: Record<string, number> };

function pulse() {
  navigator.vibrate?.(12);
}

function readDay(now = new Date()): Day {
  const h = now.getHours();
  const phase =
    h < 5 ? "Night" : h < 8 ? "Dawn" : h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 20 ? "Evening" : "Night";
  let zone = "";
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    zone = "";
  }
  return {
    clock: now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
    phase,
    zone,
  };
}

function Figure({ hero = false }: { hero?: boolean }) {
  return (
    <span className={hero ? "deck-pad is-hero" : "deck-pad"} aria-hidden>
      <span className="deck-disc" />
      <span className="deck-figure">
        <span className="fig-head" />
        <span className="fig-body" />
        <span className="fig-legs">
          <span />
          <span />
        </span>
      </span>
    </span>
  );
}

function GlassDoc({ kind }: { kind: "medical" | "engineering" }) {
  const medical = kind === "medical";
  const lines = medical
    ? [
        "Built for biosynthetic operation.",
        "The host stays safe.",
        "This desk is not the lab.",
        "Not a clinic. Not a cure.",
      ]
    : [
        "The hall a stranger can check.",
        "No force. Host safe. Cleanup first. Truth or nothing.",
        "No center but you.",
        "The structure is a model, not a machine.",
      ];
  return (
    <div className="glass-doc" aria-label={medical ? "Biosynthetic doc" : "Engineering doc"}>
      <div className="glass-pane">
        <div className="glass-write">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="glass-model" aria-hidden>
          {medical ? (
            <div className="helix">
              {Array.from({ length: 14 }, (_, n) => (
                <span key={n} className="bead" style={{ ["--n" as string]: n }} />
              ))}
            </div>
          ) : (
            <div className="lattice">
              <span className="cube">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          )}
        </div>
        <p className="glass-caption">{medical ? "A helix model. Not a body." : "A lattice model. Not the machine."}</p>
      </div>
    </div>
  );
}

const TABLE = ["day", "rooms", "markets", "iris", "prices", "SIMA"] as const;

function flySequence(stack: string[]): readonly string[] | null {
  const here = stack.at(-1);
  const parent = stack.at(-2);
  if (!here) return null;
  if (parent === "rooms") return ROOMS.map((r) => r.id);
  if (parent === "markets") return PAIRS;
  if (parent === "finance") return FINANCE_MATRIX.map((r) => r.id);
  if (!parent && (TABLE as readonly string[]).includes(here)) return TABLE;
  return null;
}

function Tile({ label, telem, onOpen }: { label: string; telem: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onPointerDown={pulse}
      onClick={onOpen}
      className="glass rounded-2xl border border-ice/25 px-3 pb-3 pt-2 text-left"
    >
      <Figure />
      <span className="mt-1 block font-mono text-xs uppercase tracking-widest text-ice">{label}</span>
      <span className="mt-1 block text-sm text-mute">{telem}</span>
    </button>
  );
}

function Card({
  title,
  data,
  onOpen,
  href,
}: {
  title: string;
  data: string;
  onOpen?: () => void;
  href?: string;
}) {
  const body = (
    <>
      <strong className="block">{title}</strong>
      <span className="mt-1 block text-sm text-mute">{data}</span>
      {onOpen ? <span className="mt-2 block font-mono text-[10px] uppercase tracking-widest text-ice">Opens a deck</span> : null}
    </>
  );
  const className = "glass block w-full rounded-xl border border-ice/25 px-4 py-3 text-left";
  if (href) {
    return (
      <a href={href} className={className} onPointerDown={pulse}>
        {body}
      </a>
    );
  }
  if (onOpen) {
    return (
      <button type="button" className={className} onPointerDown={pulse} onClick={onOpen}>
        {body}
      </button>
    );
  }
  return <article className={className}>{body}</article>;
}

export function RteTable() {
  const [stack, setStack] = useState<string[]>([]);
  const [day, setDay] = useState<Day | null>(null);
  const [book, setBook] = useState<Book | null>(null);
  const [down, setDown] = useState(false);
  const [fly, setFly] = useState(0);
  const [mobile, setMobile] = useState(false);
  const drag = useRef<{ x: number; y: number; id: number; axis: "x" | "y" | null } | null>(null);
  const suppress = useRef(false);

  useEffect(() => {
    const tick = () => setDay(readDay());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ac = new AbortController();
    async function load() {
      try {
        const res = await fetch("/api/markets", { signal: ac.signal, cache: "no-store" });
        const body = (await res.json()) as { ok?: boolean; date?: string; rates?: Record<string, number> };
        if (!res.ok || !body.ok || !body.date || !body.rates) {
          setDown(true);
          return;
        }
        setBook({ date: body.date, rates: body.rates });
        setDown(false);
      } catch {
        if (!ac.signal.aborted) setDown(true);
      }
    }
    load();
    const timer = window.setInterval(load, 30 * 60 * 1000);
    return () => {
      ac.abort();
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    const apply = () => setMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  function open(id: string) {
    setStack((s) => [...s, id]);
  }
  function back() {
    setStack((s) => s.slice(0, -1));
  }

  function onFlyDown(event: ReactPointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea")) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, axis: null };
  }

  function onFlyMove(event: ReactPointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.axis && Math.hypot(dx, dy) > 10) start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (start.axis !== "x") return;
    suppress.current = true;
    setFly(dx);
  }

  function onFlyUp(event: ReactPointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    drag.current = null;
    setFly(0);
    if (start.axis !== "x" || Math.abs(dx) < 72) {
      suppress.current = false;
      return;
    }
    const seq = flySequence(stack);
    const here = stack.at(-1);
    if (!here) {
      if (dx < -72) {
        setStack(["day"]);
        pulse();
      }
      return;
    }
    if (dx > 0) {
      const i = seq ? seq.indexOf(here) : -1;
      if (seq && i > 0) setStack((s) => [...s.slice(0, -1), seq[i - 1]]);
      else setStack((s) => s.slice(0, -1));
      pulse();
      return;
    }
    const i = seq ? seq.indexOf(here) : -1;
    if (seq && i >= 0 && i < seq.length - 1) {
      setStack((s) => [...s.slice(0, -1), seq[i + 1]]);
      pulse();
    }
  }

  function onFlyClick(event: { preventDefault(): void; stopPropagation(): void }) {
    if (!suppress.current) return;
    suppress.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  const here = stack.at(-1);
  const parent = stack.at(-2);
  const room = ROOMS.find((r) => r.id === here);
  const pair = PAIRS.find((p) => p === here);
  const tier = FINANCE_MATRIX.find((r) => r.id === here);

  let body: ReactNode = (
    <div className="mt-4 grid grid-cols-2 gap-3 landscape:grid-cols-3">
      <Tile label="Day" telem={day ? `${day.phase}` : "Your clock"} onOpen={() => open("day")} />
      <Tile label="Rooms" telem="Six that exist" onOpen={() => open("rooms")} />
      <Tile label="Markets" telem={book ? `USD ${book.rates.USD}` : down ? "No rate" : "Reading"} onOpen={() => open("markets")} />
      <Tile label="Iris" telem="The floor watches her" onOpen={() => open("iris")} />
      <Tile label="Prices" telem="Two matrices" onOpen={() => open("prices")} />
      <Tile label="SIMA" telem="Biosynthetic" onOpen={() => open("SIMA")} />
    </div>
  );

  if (here === "day") {
    body = (
      <Deck name="Day" telem={day ? `${day.clock} · ${day.phase}` : "Your clock"} onBack={back}>
        <Card title="Clock" data={day?.clock ?? "Reading your clock."} />
        <Card title="Phase" data={day?.phase ?? "—"} />
        <Card title="Zone" data={day?.zone || "Your device."} />
        <Card title="Model" data="A model of this day. Not the sky above you." />
      </Deck>
    );
  } else if (here === "rooms") {
    body = (
      <Deck name="Rooms" telem="Six rooms. Empty sky is not a room." onBack={back}>
        {ROOMS.map((r) => (
          <Card key={r.id} title={r.id} data={r.note} onOpen={() => open(r.id)} />
        ))}
        <Card title="Look" data="HOLE · stays a hole" />
      </Deck>
    );
  } else if (here === "SIMA" || (parent === "rooms" && room)) {
    const r = here === "SIMA" ? ROOMS[1] : room!;
    body = (
      <Deck name={r.id} telem={r.telem} onBack={back} bare={r.id === "SIMA" || r.id === "Encycl"}>
        {r.id === "SIMA" ? <GlassDoc kind="medical" /> : null}
        {r.id === "Encycl" ? <GlassDoc kind="engineering" /> : null}
        <Card title="Data" data={r.note} />
        {r.id === "SIMA" ? (
          <>
            <Card title="Host" data="The host stays safe. This desk is not the lab." />
            <Card title="Clinic" data="Not our clinic. Not a cure." />
          </>
        ) : null}
        <Card title="Door" data="Leaves this table." href={`${SITE}${r.href}`} />
      </Deck>
    );
  } else if (here === "markets") {
    body = (
      <Deck name="Markets" telem="One Canadian dollar. Not a live book." onBack={back}>
        <Card title="As of" data={book?.date ?? (down ? "No rate. Nothing invented." : "Reading the reference.")} />
        {PAIRS.map((code) => (
          <Card
            key={code}
            title={code}
            data={typeof book?.rates[code] === "number" ? String(book.rates[code]) : "—"}
            onOpen={() => open(code)}
          />
        ))}
      </Deck>
    );
  } else if (parent === "markets" && pair) {
    const rate = book?.rates[pair];
    body = (
      <Deck name={pair} telem={typeof rate === "number" ? `CAD 1 → ${rate}` : "No rate"} onBack={back}>
        <Card title="Rate" data={typeof rate === "number" ? String(rate) : "Nothing invented."} />
        <Card title="As of" data={book?.date ?? "—"} />
        <Card title="Source" data="Daily central-bank reference. Not a live book. No shares." />
      </Deck>
    );
  } else if (here === "iris") {
    body = (
      <Deck name="Iris" telem="The floor watches her too. She does not get a pass." onBack={back}>
        <IrisSeat />
      </Deck>
    );
  } else if (here === "prices") {
    body = (
      <Deck name="Prices" telem="Card links only on 49 and 120." onBack={back}>
        <Card title="Free look" data={`CAD $${PORTAL.v1.cad}. Open. No crypto gate.`} />
        <Card title="Paid look" data={`CAD $${PORTAL.paid.cad} · twelve months. Card link published.`} href={PORTAL.paid.pay ?? undefined} />
        <Card title="Private" data={`CAD $${PORTAL.private.cad}. Card link published. A pass is not a key.`} href={PORTAL.private.pay ?? undefined} />
        <Card title="Financial matrix" data="Reference, seat, desk, floor." onOpen={() => open("finance")} />
      </Deck>
    );
  } else if (here === "finance") {
    body = (
      <Deck name="Financial RTE" telem="Posted. Shut. Not a live book." onBack={back}>
        {FINANCE_MATRIX.map((row) => (
          <Card
            key={row.id}
            title={row.name}
            data={`CAD $${row.cad}${row.term ? ` · ${row.term}` : ""}. ${row.delivers}`}
            onOpen={() => open(row.id)}
          />
        ))}
      </Deck>
    );
  } else if (parent === "finance" && tier) {
    body = (
      <Deck
        name={tier.name}
        telem={tier.cad === 0 ? "Open. No gate." : `CAD $${tier.cad}. Card link not published.`}
        onBack={back}
      >
        <Card title="Seats" data={tier.seats} />
        <Card title="Delivers" data={tier.delivers} />
        <Card title="Term" data={tier.term ?? "None."} />
        <Card
          title="Gate"
          data={tier.cad === 0 ? "No crypto on a free look." : "Crypto gate shut. BTC, ETH, SOL. No address. Not a coin."}
        />
      </Deck>
    );
  }

  const guide = mobile || stack.length > 0;

  return (
    <>
      {stack.length === 0 ? <p className="mt-3 text-sm text-mute">The table. A deck is the model. A card is the data.</p> : null}
      {guide ? (
        <div
          className="fly-deck"
          onPointerDown={onFlyDown}
          onPointerMove={onFlyMove}
          onPointerUp={onFlyUp}
          onPointerCancel={onFlyUp}
          onClickCapture={onFlyClick}
          style={{
            transform: `translate3d(${fly}px, 0, 0) rotateY(${mobile ? fly / -40 : 0}deg)`,
            transition: fly === 0 ? "transform 180ms ease" : "none",
          }}
        >
          {mobile ? <Powder hot={fly !== 0} /> : null}
          <p className="powder-hint">Drag to fly. Right goes back.</p>
          {body}
        </div>
      ) : (
        body
      )}
    </>
  );
}

function Powder({ hot }: { hot: boolean }) {
  return (
    <div className={hot ? "powder is-hot" : "powder"} aria-hidden>
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} className="mote" style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}

function Deck({
  name,
  telem,
  onBack,
  bare = false,
  children,
}: {
  name: string;
  telem: string;
  onBack: () => void;
  bare?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="mt-4">
      <button type="button" onClick={onBack} onPointerDown={pulse} className="font-mono text-xs uppercase tracking-widest text-ice">
        Back
      </button>
      {bare ? (
        <h2 className="mt-3 font-display text-3xl leading-none">{name}</h2>
      ) : (
        <div className="glass mt-3 rounded-2xl border border-ice/25 px-4 pb-4 pt-2 text-center">
          <Figure hero />
          <h2 className="font-display text-3xl leading-none">{name}</h2>
          <p className="mt-2 text-sm text-mute">{telem}</p>
        </div>
      )}
      <div className="mt-3 grid gap-2">{children}</div>
    </div>
  );
}
