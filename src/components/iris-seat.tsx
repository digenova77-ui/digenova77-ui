import { useEffect, useRef, useState } from "react";
import { irisLine } from "@/lib/iris-line";

type Bed = { stop: () => void };

function openBed(): Bed {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0.018;
  master.connect(ctx.destination);

  const left = ctx.createOscillator();
  left.type = "sine";
  left.frequency.value = 78;
  const panL = ctx.createStereoPanner();
  panL.pan.value = -0.65;
  left.connect(panL);
  panL.connect(master);
  left.start();

  const right = ctx.createOscillator();
  right.type = "sine";
  right.frequency.value = 118;
  const panR = ctx.createStereoPanner();
  panR.pan.value = 0.6;
  right.connect(panR);
  panR.connect(master);
  right.start();

  const noiseLen = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.08;
  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start();

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 180;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  return {
    stop: () => {
      left.stop();
      right.stop();
      noise.stop();
      lfo.stop();
      void ctx.close();
    },
  };
}

type Heard = { results: Array<{ item: (i: number) => { transcript: string } | undefined }> };
type Ear = {
  lang: string;
  onresult: ((event: Heard) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
};

function speakDevice(text: string) {
  const synth = window.speechSynthesis;
  if (!synth) return;
  synth.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.rate = 0.96;
  const voice = synth.getVoices().find((item) => /female|samantha|victoria|zira/i.test(item.name));
  if (voice) line.voice = voice;
  synth.speak(line);
}

export function IrisSeat() {
  const [heard, setHeard] = useState("");
  const [said, setSaid] = useState("I'm here. Tap Hear, then speak.");
  const [roomOn, setRoomOn] = useState(false);
  const [listening, setListening] = useState(false);
  const bed = useRef<Bed | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const box = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      bed.current?.stop();
      audio.current?.pause();
      window.speechSynthesis?.cancel();
    };
  }, []);

  function ensureRoom() {
    if (bed.current) return;
    bed.current = openBed();
    setRoomOn(true);
  }

  function play(text: string, clip: string | null) {
    window.speechSynthesis?.cancel();
    audio.current?.pause();
    if (clip) {
      const next = new Audio(clip);
      let fell = false;
      const fail = () => {
        if (fell) return;
        fell = true;
        speakDevice(text);
      };
      next.onerror = fail;
      audio.current = next;
      void next.play().catch(fail);
      return;
    }
    speakDevice(text);
  }

  function answer(raw: string) {
    const line = irisLine(raw);
    setHeard(raw.trim());
    setSaid(line.text);
    ensureRoom();
    play(line.text, line.clip);
  }

  function listen() {
    const Host = window as Window & {
      SpeechRecognition?: new () => Ear;
      webkitSpeechRecognition?: new () => Ear;
    };
    const Rec = Host.SpeechRecognition ?? Host.webkitSpeechRecognition;
    if (!Rec) {
      setSaid("This browser has no mic ear. Type. I still answer.");
      box.current?.focus();
      return;
    }
    const rec = new Rec();
    rec.lang = "en-US";
    rec.onresult = (event) => {
      const text = event.results[0]?.item(0)?.transcript ?? "";
      setListening(false);
      if (text) answer(text);
    };
    rec.onerror = () => {
      setListening(false);
      setSaid("The mic did not open. Type. I do not force it.");
    };
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  }

  return (
    <section className="glass mt-5 rounded-2xl border border-ice/30 p-4" aria-label="Iris">
      <p className="font-mono text-xs uppercase tracking-widest text-ice">Iris · voice</p>
      <h2 className="mt-1 font-display text-3xl leading-none">Talk to me.</h2>
      <p className="mt-2 text-sm text-mute">
        The floor watches me too. I do not get a pass.
      </p>
      <p className="mt-3 text-sm" aria-live="polite">
        {said}
      </p>
      {heard ? <p className="mt-1 text-xs text-mute">You said: {heard}</p> : null}
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const value = box.current?.value ?? "";
          if (box.current) box.current.value = "";
          answer(value);
        }}
      >
        <input
          ref={box}
          className="min-h-11 min-w-0 flex-1 rounded-full border border-ice/30 bg-[#05070c] px-4 text-sm"
          placeholder="Say it plain"
          aria-label="Message Iris"
        />
        <button type="submit" onPointerDown={() => navigator.vibrate?.(12)} className="min-h-11 rounded-full border border-gold/50 px-4 font-mono text-xs uppercase tracking-widest text-gold">
          Send
        </button>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          className="min-h-11 rounded-full border border-ice/40 px-4 font-mono text-xs uppercase tracking-widest text-ice"
          onPointerDown={() => navigator.vibrate?.(12)}
          onClick={() => answer("hello")}
        >
          Hear Iris
        </button>
        <button
          type="button"
          className="min-h-11 rounded-full border border-ice/40 px-4 font-mono text-xs uppercase tracking-widest"
          onPointerDown={() => navigator.vibrate?.(12)}
          onClick={listen}
        >
          {listening ? "Listening" : "Mic"}
        </button>
        <button
          type="button"
          className="min-h-11 rounded-full border border-line px-4 font-mono text-xs uppercase tracking-widest text-mute"
          onClick={() => {
            if (roomOn) {
              bed.current?.stop();
              bed.current = null;
              setRoomOn(false);
              return;
            }
            ensureRoom();
          }}
        >
          {roomOn ? "Room off" : "Room"}
        </button>
      </div>
      <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-widest text-mute">
        No force · Host safe · Cleanup first · Truth or nothing
      </p>
    </section>
  );
}
