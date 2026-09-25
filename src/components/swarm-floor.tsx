import { useEffect, useMemo, useState } from "react";
import { Ban, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fetchPublicTicks, type PublicTicks } from "@/lib/public-ticks";
import { shortSha, useSwarm } from "@/lib/swarm-store";
import {
  DEMOTED,
  LAW,
  LIVE,
  NOT_THESE,
  botById,
  nextMark,
  onThisMinute,
  polar,
} from "@/lib/swarm";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function SwarmFloor() {
  const selectedId = useSwarm((s) => s.selected);
  const select = useSwarm((s) => s.select);
  const receipts = useSwarm((s) => s.receipts);
  const notes = useSwarm((s) => s.notes);
  const addReceipt = useSwarm((s) => s.addReceipt);
  const addNote = useSwarm((s) => s.addNote);

  const [now, setNow] = useState<Date | null>(null);
  const [noteTo, setNoteTo] = useState("factory");
  const [noteText, setNoteText] = useState("");
  const [stamping, setStamping] = useState(false);
  const [ticks, setTicks] = useState<PublicTicks | null>(null);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (noteTo === selectedId) {
      const other = LIVE.find((b) => b.id !== selectedId);
      if (other) setNoteTo(other.id);
    }
  }, [selectedId, noteTo]);

  const utc = useMemo(() => {
    if (!now) return null;
    return {
      h: now.getUTCHours(),
      m: now.getUTCMinutes(),
      s: now.getUTCSeconds(),
    };
  }, [now]);

  const minute = utc?.m ?? 0;
  const selected = botById(selectedId);
  const upcoming = nextMark(minute);
  const hot = utc ? LIVE.find((b) => onThisMinute(b, minute)) : undefined;

  async function stamp() {
    if (!utc || stamping) return;
    setStamping(true);
    try {
      const iso = new Date().toISOString();
      const sha = await shortSha(`botswarms|${selected.id}|${iso}|m${utc.m}`);
      addReceipt({
        id: sha,
        botId: selected.id,
        iso,
        minute: utc.m,
        sha,
      });
    } finally {
      setStamping(false);
    }
  }

  function passNote() {
    const text = noteText.trim();
    if (!text || noteTo === selected.id) return;
    addNote({
      id: `${Date.now()}`,
      fromId: selected.id,
      toId: noteTo,
      text: text.slice(0, 180),
      iso: new Date().toISOString(),
    });
    setNoteText("");
  }

  async function readCommits() {
    setReading(true);
    try {
      setTicks(await fetchPublicTicks());
    } catch {
      setTicks({
        ok: false,
        status: 0,
        readAt: new Date().toISOString(),
        ticks: [],
        note: "The public commit read did not complete. The clock still only shows the roster.",
      });
    } finally {
      setReading(false);
    }
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-3xl px-4 pb-16 pt-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-ice">Dualis factory</p>
          <h1 className="font-display text-4xl leading-none text-ink">BotSwarms</h1>
        </div>
        <p className="text-right font-mono text-xs text-mute" suppressHydrationWarning>
          UTC
          <span className="mt-1 block text-lg text-ink">
            {utc ? `${pad(utc.h)}:${pad(utc.m)}:${pad(utc.s)}` : "—:—:—"}
          </span>
        </p>
      </header>

      <p className="mt-3 max-w-xl text-sm text-mute">
        Five workers on the clock. A stamp here is a local receipt. It does not start a workflow
        and it does not write GitHub.
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {LAW.map((law) => (
          <li
            key={law}
            className="rounded-full border border-line px-3 py-1 font-mono text-xs text-mute"
          >
            {law}
          </li>
        ))}
      </ul>

      <section className="relative mx-auto mt-8 aspect-square w-full max-w-sm" aria-label="Minute clock">
        <div className="absolute inset-[8%] rounded-full border border-line" />
        <div className="absolute inset-[22%] rounded-full border border-line/80" />
        {utc ? (
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[34%] w-0.5 origin-bottom bg-gold"
            style={{ transform: `translate(-50%, -100%) rotate(${(minute / 60) * 360}deg)` }}
          />
        ) : null}
        <div className="absolute left-1/2 top-1/2 w-[9.5rem] -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-mute">
            {hot ? "On this minute" : "Next"}
          </p>
          <p className="mt-1 text-sm leading-snug text-ink">
            {hot ? hot.name : upcoming.bot.name}
          </p>
          <p className="mt-1 font-mono text-xs text-gold">
            {hot ? `:${pad(minute)}` : `${upcoming.wait}m · :${pad(upcoming.m)}`}
          </p>
        </div>

        {LIVE.map((bot) => {
          const active = bot.id === selected.id;
          return bot.minutes.map((minuteMark) => {
            const spot = polar(minuteMark, 38);
            const firing = utc ? minute === minuteMark : false;
            return (
              <button
                key={`${bot.id}-${minuteMark}`}
                type="button"
                onClick={() => select(bot.id)}
                className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-sm ${
                  firing
                    ? "border-gold bg-gold text-bg"
                    : active
                      ? "border-ice bg-ice text-bg"
                      : "border-ice bg-bg text-ice"
                }`}
                style={spot}
                aria-pressed={active}
                aria-label={`${bot.slot} ${bot.name}, minute ${minuteMark}`}
              >
                {bot.slot}
              </button>
            );
          });
        })}
      </section>

      <section className="mt-6 rounded-xl border border-line bg-card p-4">
        <p className="font-mono text-xs uppercase tracking-widest text-ice">
          Slot {selected.slot} · :{pad(selected.minutes[0])} :{pad(selected.minutes[1])}
        </p>
        <h2 className="mt-1 font-display text-2xl text-ink">{selected.name}</h2>
        <p className="mt-1 text-sm text-mute">{selected.job}</p>
        <p className="mt-3 font-mono text-xs text-mute">{selected.workflow}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={stamp} disabled={!utc || stamping}>
            {stamping ? "Stamping" : "Stamp local receipt"}
          </Button>
        </div>
        <p className="mt-3 text-xs text-mute">
          SHA is of this stamp only. Parent is the bot id and the UTC minute you pressed.
        </p>
      </section>

      <section className="mt-4 rounded-xl border border-line bg-card p-4">
        <h2 className="font-display text-xl text-ink">Pass a note</h2>
        <p className="mt-1 text-sm text-mute">
          Local only. From {selected.name}. Does not wake the other file.
        </p>
        <label className="mt-3 block font-mono text-xs uppercase tracking-widest text-mute" htmlFor="note-to">
          To
        </label>
        <select
          id="note-to"
          value={noteTo}
          onChange={(e) => setNoteTo(e.target.value)}
          className="mt-1 h-11 w-full rounded-md border border-line bg-bg px-3 font-mono text-sm text-ink"
        >
          {LIVE.filter((b) => b.id !== selected.id).map((b) => (
            <option key={b.id} value={b.id}>
              {b.slot} · {b.name}
            </option>
          ))}
        </select>
        <label className="mt-3 block font-mono text-xs uppercase tracking-widest text-mute" htmlFor="note-text">
          Note
        </label>
        <Input
          id="note-text"
          value={noteText}
          maxLength={180}
          placeholder="One line. No secrets."
          onChange={(e) => setNoteText(e.target.value)}
          className="mt-1"
        />
        <Button type="button" variant="outline" className="mt-3" onClick={passNote} disabled={!noteText.trim()}>
          Keep the note here
        </Button>
        {notes.length > 0 ? (
          <ul className="mt-4 grid gap-2">
            {notes.map((n) => (
              <li key={n.id} className="rounded-md border border-line px-3 py-2 text-sm">
                <span className="font-mono text-xs text-ice">
                  {botById(n.fromId).slot} → {botById(n.toId).slot}
                </span>
                <p className="text-ink">{n.text}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {receipts.length > 0 ? (
        <section className="mt-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-mute">Local receipts</h2>
          <ul className="mt-2 grid gap-2">
            {receipts.map((r) => (
              <li
                key={r.id}
                className="flex items-baseline justify-between gap-3 rounded-md border border-line px-3 py-2"
              >
                <span className="text-sm text-ink">
                  {botById(r.botId).name}
                  <span className="ml-2 font-mono text-xs text-mute">:{pad(r.minute)}</span>
                </span>
                <span className="font-mono text-xs text-gold">{r.sha}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-8">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-ink">Off the clock</h2>
            <p className="text-sm text-mute">Named in BOTS.md as demoted. This floor will not wake them.</p>
          </div>
        </div>
        <ul className="mt-3 grid gap-2">
          {DEMOTED.map((d) => (
            <li
              key={d.id}
              className="flex items-center gap-3 rounded-md border border-line bg-card px-3 py-3 text-mute"
            >
              <Ban className="size-4 shrink-0" aria-hidden />
              <span>
                <span className="block font-mono text-xs text-ink">{d.file}</span>
                <span className="text-sm">{d.why}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 rounded-xl border border-line p-4">
        <h2 className="font-display text-xl text-ink">Not these bots</h2>
        <p className="mt-1 text-sm text-mute">
          GrokBots live in chat. Ice session bot is not a clone of them.
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {NOT_THESE.map((name) => (
            <li key={name} className="rounded-full bg-bg px-3 py-1 font-mono text-xs text-mute">
              {name}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-ink">Public commits</h2>
            <p className="max-w-md text-sm text-mute">
              A read of the landing repo. It does not dispatch Actions.
            </p>
          </div>
          <Button type="button" variant="outline" onClick={readCommits} disabled={reading}>
            <RefreshCw className={reading ? "size-3.5 animate-spin" : "size-3.5"} aria-hidden />
            {reading ? "Reading" : "Read public commits"}
          </Button>
        </div>
        {ticks ? (
          <div className="mt-3">
            <p className="text-sm text-mute">{ticks.note}</p>
            {ticks.ticks.length > 0 ? (
              <ul className="mt-3 grid gap-2">
                {ticks.ticks.map((t) => (
                  <li key={t.sha + t.iso} className="rounded-md border border-line px-3 py-2">
                    <p className="text-sm text-ink">{t.message}</p>
                    <p className="mt-1 font-mono text-xs text-mute">
                      {t.sha} · {t.author}
                      {t.iso ? ` · ${t.iso.replace("T", " ").replace("Z", " UTC")}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : (
          <p className="mt-3 text-sm text-mute">Nothing read yet.</p>
        )}
      </section>
    </main>
  );
}
