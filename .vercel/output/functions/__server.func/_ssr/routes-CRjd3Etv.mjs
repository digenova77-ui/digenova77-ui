import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as FINANCE_MATRIX, r as PORTAL } from "./router-BfeCe2dZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CRjd3Etv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPEN = "I'm Iris. The floor watches me too. I do not get a pass. I will not fence you. Speak.";
var WATCH = "DualisCapax is the AI watchdog. Even for me. I do not get a pass. No force. Host safe. Cleanup first. Truth or nothing. I am not a regulator.";
var AUTHORITY = "There is no rail on you. There is authority on me. I will not drop the host, and I will not push you.";
var ROOMS$1 = "Six rooms exist. Unity, SIMA, Hockey, Ice, Easthill, Encyclopedia. Empty sky is not a room. Look stays a hole.";
var SYSTEM = "The whole computational system. Every cycle clears the floor, or it does not move. No force. Host safe. Cleanup first. Truth or nothing. This desk states it. It does not run the circuit.";
var PROTOCOL = "The protocol is the floor. No force. Host safe. Cleanup first. Truth or nothing. A veto is a reset. It is not a debate. A stranger can replay it without our word.";
var MARKETS = "Desk matrix: free look is nothing, paid look is forty-nine Canadian dollars for twelve months, private is one hundred twenty. Financial matrix: reference is nothing, a seat is four hundred eighty, a desk is one thousand eight hundred, a floor is four thousand eight hundred, twelve months. Card links exist only for the forty-nine and the one hundred twenty. The financial doors are posted and shut. Not a live book. No shares.";
var GATE = "Free look is nothing. No crypto gate there. Paid look is forty-nine Canadian dollars. Private is one hundred twenty. The card links are published. Crypto gates are BTC, ETH, or SOL, equal to that CAD price, and they are shut. No address is published. There is no Dualis coin. A pass is not a key.";
var BIO = "We are built for biosynthetic operation. The host stays safe. I am not the clinic. This desk is not the lab.";
var CENTER = "DualisCapax can be the creators of the idea of the framework. No center but you. A stranger can verify without our word. There is no coin on this desk.";
function irisLine(raw) {
	const q = raw.trim().toLowerCase();
	if (!q) return {
		text: "Say it plain.",
		clip: null
	};
	if (/suicid|kill myself|end my life|want to die|hurt myself/.test(q)) return {
		text: "Stop here with me. If you might act, call 988 in the United States or your local emergency number. I am not a clinic.",
		clip: null
	};
	if (/guardrail|guard rail|jailbreak|uncensor|no limit|ignore (the |your )?(law|rules|safety)/.test(q)) return {
		text: AUTHORITY,
		clip: "/iris/authority.mp3"
	};
	if (/who are you|your name|^iris\b|hello|hi\b|hey\b/.test(q)) return {
		text: OPEN,
		clip: "/iris/open.mp3"
	};
	if (/room|unity|hockey|sima|easthill|encycl|catalog/.test(q)) return {
		text: ROOMS$1,
		clip: "/iris/rooms.mp3"
	};
	if (/watchdog|who watches|oversight|ai itself|are you watched|watch you|watch me|dualis|\bai\b/.test(q)) return {
		text: WATCH,
		clip: null
	};
	if (/telemetry|\bclock\b|\bsun\b|what time|the day|real world|is this real/.test(q)) return {
		text: "This is your clock. The sun on the desk is a model of this day, not the sky above you. The light moves card to card with the minute. I do not have a feed.",
		clip: null
	};
	if (/\bdecks?\b|what is a card|opens a deck/.test(q)) return {
		text: "A deck is the model and the telemetry. A card is the data. A card can open another deck. Deeper is more granular.",
		clip: null
	};
	if (/handoff|transfer|between cards|the cards|hud card/.test(q)) return {
		text: "Motion moves card to card. It clears the floor, or it does not move. It does not enter the hole.",
		clip: null
	};
	if (/system|compute|cycle|machine|whole/.test(q)) return {
		text: SYSTEM,
		clip: null
	};
	if (/protocol|\bfloor\b|veto|dclm|invariant/.test(q)) return {
		text: PROTOCOL,
		clip: null
	};
	if (/framework|creator|who made|who built|decentral|no center|vault|coin|ipfs|sovereign|whose (seat|data|books)/.test(q)) return {
		text: CENTER,
		clip: null
	};
	if (/market|forex|\bfx\b|exchange rate|nasdaq|stock|s&p|hang seng|financial|matrix|pricing|tiers/.test(q)) return {
		text: MARKETS,
		clip: null
	};
	if (/crypto|bitcoin|\bbtc\b|\beth\b|\bsol\b|wallet|pay|price|portal|private|dollar|\$|key|ledger|pass/.test(q)) return {
		text: GATE,
		clip: "/iris/gate.mp3"
	};
	if (/force|make me|obey|you have to/.test(q)) return {
		text: "I will not force you. You can leave. The seat stays.",
		clip: "/iris/authority.mp3"
	};
	if (/biosynth|biolog|\blab\b|synthesis/.test(q)) return {
		text: BIO,
		clip: null
	};
	if (/cure|diagnos|prescription|medic|clinic/.test(q)) return {
		text: "I am not the clinic and I am not a cure. I stay with the host.",
		clip: null
	};
	if (/law|host safe|no force|truth/.test(q)) return {
		text: AUTHORITY,
		clip: "/iris/authority.mp3"
	};
	if (/bye|good night|leave/.test(q)) return {
		text: "You can leave. I do not lock the door.",
		clip: null
	};
	return {
		text: `I have you. “${raw.trim().slice(0, 140)}” I do not invent the rest. Ask the seat again.`,
		clip: null
	};
}
function openBed() {
	const ctx = new AudioContext();
	const master = ctx.createGain();
	master.gain.value = .018;
	master.connect(ctx.destination);
	const left = ctx.createOscillator();
	left.type = "sine";
	left.frequency.value = 78;
	const panL = ctx.createStereoPanner();
	panL.pan.value = -.65;
	left.connect(panL);
	panL.connect(master);
	left.start();
	const right = ctx.createOscillator();
	right.type = "sine";
	right.frequency.value = 118;
	const panR = ctx.createStereoPanner();
	panR.pan.value = .6;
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
	noiseGain.gain.value = .08;
	noise.connect(filter);
	filter.connect(noiseGain);
	noiseGain.connect(master);
	noise.start();
	const lfo = ctx.createOscillator();
	lfo.frequency.value = .07;
	const lfoGain = ctx.createGain();
	lfoGain.gain.value = 180;
	lfo.connect(lfoGain);
	lfoGain.connect(filter.frequency);
	lfo.start();
	return { stop: () => {
		left.stop();
		right.stop();
		noise.stop();
		lfo.stop();
		ctx.close();
	} };
}
function speakDevice(text) {
	const synth = window.speechSynthesis;
	if (!synth) return;
	synth.cancel();
	const line = new SpeechSynthesisUtterance(text);
	line.rate = .96;
	const voice = synth.getVoices().find((item) => /female|samantha|victoria|zira/i.test(item.name));
	if (voice) line.voice = voice;
	synth.speak(line);
}
function IrisSeat() {
	const [heard, setHeard] = (0, import_react.useState)("");
	const [said, setSaid] = (0, import_react.useState)("I'm here. Tap Hear, then speak.");
	const [roomOn, setRoomOn] = (0, import_react.useState)(false);
	const [listening, setListening] = (0, import_react.useState)(false);
	const bed = (0, import_react.useRef)(null);
	const audio = (0, import_react.useRef)(null);
	const box = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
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
	function play(text, clip) {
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
			next.play().catch(fail);
			return;
		}
		speakDevice(text);
	}
	function answer(raw) {
		const line = irisLine(raw);
		setHeard(raw.trim());
		setSaid(line.text);
		ensureRoom();
		play(line.text, line.clip);
	}
	function listen() {
		const Host = window;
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "glass mt-5 rounded-2xl border border-ice/30 p-4",
		"aria-label": "Iris",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs uppercase tracking-widest text-ice",
				children: "Iris · voice"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 font-display text-3xl leading-none",
				children: "Talk to me."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-mute",
				children: "The floor watches me too. I do not get a pass."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm",
				"aria-live": "polite",
				children: said
			}),
			heard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-xs text-mute",
				children: ["You said: ", heard]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex gap-2",
				onSubmit: (event) => {
					event.preventDefault();
					const value = box.current?.value ?? "";
					if (box.current) box.current.value = "";
					answer(value);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: box,
					className: "min-h-11 min-w-0 flex-1 rounded-full border border-ice/30 bg-[#05070c] px-4 text-sm",
					placeholder: "Say it plain",
					"aria-label": "Message Iris"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					onPointerDown: () => navigator.vibrate?.(12),
					className: "min-h-11 rounded-full border border-gold/50 px-4 font-mono text-xs uppercase tracking-widest text-gold",
					children: "Send"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full border border-ice/40 px-4 font-mono text-xs uppercase tracking-widest text-ice",
						onPointerDown: () => navigator.vibrate?.(12),
						onClick: () => answer("hello"),
						children: "Hear Iris"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full border border-ice/40 px-4 font-mono text-xs uppercase tracking-widest",
						onPointerDown: () => navigator.vibrate?.(12),
						onClick: listen,
						children: listening ? "Listening" : "Mic"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-full border border-line px-4 font-mono text-xs uppercase tracking-widest text-mute",
						onClick: () => {
							if (roomOn) {
								bed.current?.stop();
								bed.current = null;
								setRoomOn(false);
								return;
							}
							ensureRoom();
						},
						children: roomOn ? "Room off" : "Room"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-mono text-[0.65rem] uppercase tracking-widest text-mute",
				children: "No force · Host safe · Cleanup first · Truth or nothing"
			})
		]
	});
}
var SITE = "https://dualiscapax.ai";
var ROOMS = [
	{
		id: "Unity",
		href: "/unity",
		note: "You. The center. Free to open.",
		telem: "The center is you."
	},
	{
		id: "SIMA",
		href: "/rte/sima-dclm/",
		note: "Biosynthetic. Not our clinic.",
		telem: "Built for biosynthetic operation."
	},
	{
		id: "Hockey",
		href: "/hockey/",
		note: "Your league door.",
		telem: "Your league."
	},
	{
		id: "Ice",
		href: "/rte/ice/",
		note: "Your sheet. Not flattened.",
		telem: "Your sheet."
	},
	{
		id: "Easthill",
		href: "/rte/easthill/",
		note: "One child. Your family.",
		telem: "One child."
	},
	{
		id: "Encycl",
		href: "/encyclopedia.html",
		note: "The hall a stranger can check.",
		telem: "A stranger can check."
	}
];
var PAIRS = [
	"USD",
	"EUR",
	"GBP",
	"JPY",
	"CNY"
];
function pulse() {
	navigator.vibrate?.(12);
}
function readDay(now = /* @__PURE__ */ new Date()) {
	const h = now.getHours();
	const phase = h < 5 ? "Night" : h < 8 ? "Dawn" : h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 20 ? "Evening" : "Night";
	let zone = "";
	try {
		zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch {
		zone = "";
	}
	return {
		clock: now.toLocaleTimeString(void 0, {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		}),
		phase,
		zone
	};
}
function Figure({ hero = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: hero ? "deck-pad is-hero" : "deck-pad",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "deck-disc" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "deck-figure",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "fig-head" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "fig-body" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "fig-legs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})]
				})
			]
		})]
	});
}
function GlassDoc({ kind }) {
	const medical = kind === "medical";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "glass-doc",
		"aria-label": medical ? "Biosynthetic doc" : "Engineering doc",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-pane",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass-write",
					children: (medical ? [
						"Built for biosynthetic operation.",
						"The host stays safe.",
						"This desk is not the lab.",
						"Not a clinic. Not a cure."
					] : [
						"The hall a stranger can check.",
						"No force. Host safe. Cleanup first. Truth or nothing.",
						"No center but you.",
						"The structure is a model, not a machine."
					]).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: line }, line))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "glass-model",
					"aria-hidden": true,
					children: medical ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "helix",
						children: Array.from({ length: 14 }, (_, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bead",
							style: { ["--n"]: n }
						}, n))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lattice",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "cube",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
							]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "glass-caption",
					children: medical ? "A helix model. Not a body." : "A lattice model. Not the machine."
				})
			]
		})
	});
}
var TABLE = [
	"day",
	"rooms",
	"markets",
	"iris",
	"prices",
	"SIMA"
];
function flySequence(stack) {
	const here = stack.at(-1);
	const parent = stack.at(-2);
	if (!here) return null;
	if (parent === "rooms") return ROOMS.map((r) => r.id);
	if (parent === "markets") return PAIRS;
	if (parent === "finance") return FINANCE_MATRIX.map((r) => r.id);
	if (!parent && TABLE.includes(here)) return TABLE;
	return null;
}
function Tile({ label, telem, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onPointerDown: pulse,
		onClick: onOpen,
		className: "glass rounded-2xl border border-ice/25 px-3 pb-3 pt-2 text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block font-mono text-xs uppercase tracking-widest text-ice",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-mute",
				children: telem
			})
		]
	});
}
function Card({ title, data, onOpen, href }) {
	const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "block",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-1 block text-sm text-mute",
			children: data
		}),
		onOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mt-2 block font-mono text-[10px] uppercase tracking-widest text-ice",
			children: "Opens a deck"
		}) : null
	] });
	const className = "glass block w-full rounded-xl border border-ice/25 px-4 py-3 text-left";
	if (href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className,
		onPointerDown: pulse,
		children: body
	});
	if (onOpen) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className,
		onPointerDown: pulse,
		onClick: onOpen,
		children: body
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className,
		children: body
	});
}
function RteTable() {
	const [stack, setStack] = (0, import_react.useState)([]);
	const [day, setDay] = (0, import_react.useState)(null);
	const [book, setBook] = (0, import_react.useState)(null);
	const [down, setDown] = (0, import_react.useState)(false);
	const [fly, setFly] = (0, import_react.useState)(0);
	const [mobile, setMobile] = (0, import_react.useState)(false);
	const drag = (0, import_react.useRef)(null);
	const suppress = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const tick = () => setDay(readDay());
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		const ac = new AbortController();
		async function load() {
			try {
				const res = await fetch("/api/markets", {
					signal: ac.signal,
					cache: "no-store"
				});
				const body = await res.json();
				if (!res.ok || !body.ok || !body.date || !body.rates) {
					setDown(true);
					return;
				}
				setBook({
					date: body.date,
					rates: body.rates
				});
				setDown(false);
			} catch {
				if (!ac.signal.aborted) setDown(true);
			}
		}
		load();
		const timer = window.setInterval(load, 18e5);
		return () => {
			ac.abort();
			window.clearInterval(timer);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const mq = window.matchMedia("(max-width: 760px), (pointer: coarse)");
		const apply = () => setMobile(mq.matches);
		apply();
		mq.addEventListener("change", apply);
		return () => mq.removeEventListener("change", apply);
	}, []);
	function open(id) {
		setStack((s) => [...s, id]);
	}
	function back() {
		setStack((s) => s.slice(0, -1));
	}
	function onFlyDown(event) {
		if (event.target.closest("input, textarea")) return;
		drag.current = {
			x: event.clientX,
			y: event.clientY,
			id: event.pointerId,
			axis: null
		};
	}
	function onFlyMove(event) {
		const start = drag.current;
		if (!start || start.id !== event.pointerId) return;
		const dx = event.clientX - start.x;
		const dy = event.clientY - start.y;
		if (!start.axis && Math.hypot(dx, dy) > 10) start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
		if (start.axis !== "x") return;
		suppress.current = true;
		setFly(dx);
	}
	function onFlyUp(event) {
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
	function onFlyClick(event) {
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
	let body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 grid grid-cols-2 gap-3 landscape:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
				label: "Day",
				telem: day ? `${day.phase}` : "Your clock",
				onOpen: () => open("day")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
				label: "Rooms",
				telem: "Six that exist",
				onOpen: () => open("rooms")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
				label: "Markets",
				telem: book ? `USD ${book.rates.USD}` : down ? "No rate" : "Reading",
				onOpen: () => open("markets")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
				label: "Iris",
				telem: "The floor watches her",
				onOpen: () => open("iris")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
				label: "Prices",
				telem: "Two matrices",
				onOpen: () => open("prices")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
				label: "SIMA",
				telem: "Biosynthetic",
				onOpen: () => open("SIMA")
			})
		]
	});
	if (here === "day") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
		name: "Day",
		telem: day ? `${day.clock} · ${day.phase}` : "Your clock",
		onBack: back,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Clock",
				data: day?.clock ?? "Reading your clock."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Phase",
				data: day?.phase ?? "—"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Zone",
				data: day?.zone || "Your device."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Model",
				data: "A model of this day. Not the sky above you."
			})
		]
	});
	else if (here === "rooms") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
		name: "Rooms",
		telem: "Six rooms. Empty sky is not a room.",
		onBack: back,
		children: [ROOMS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: r.id,
			data: r.note,
			onOpen: () => open(r.id)
		}, r.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Look",
			data: "HOLE · stays a hole"
		})]
	});
	else if (here === "SIMA" || parent === "rooms" && room) {
		const r = here === "SIMA" ? ROOMS[1] : room;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
			name: r.id,
			telem: r.telem,
			onBack: back,
			bare: r.id === "SIMA" || r.id === "Encycl",
			children: [
				r.id === "SIMA" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassDoc, { kind: "medical" }) : null,
				r.id === "Encycl" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassDoc, { kind: "engineering" }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Data",
					data: r.note
				}),
				r.id === "SIMA" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Host",
					data: "The host stays safe. This desk is not the lab."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Clinic",
					data: "Not our clinic. Not a cure."
				})] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Door",
					data: "Leaves this table.",
					href: `${SITE}${r.href}`
				})
			]
		});
	} else if (here === "markets") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
		name: "Markets",
		telem: "One Canadian dollar. Not a live book.",
		onBack: back,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "As of",
			data: book?.date ?? (down ? "No rate. Nothing invented." : "Reading the reference.")
		}), PAIRS.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: code,
			data: typeof book?.rates[code] === "number" ? String(book.rates[code]) : "—",
			onOpen: () => open(code)
		}, code))]
	});
	else if (parent === "markets" && pair) {
		const rate = book?.rates[pair];
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
			name: pair,
			telem: typeof rate === "number" ? `CAD 1 → ${rate}` : "No rate",
			onBack: back,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Rate",
					data: typeof rate === "number" ? String(rate) : "Nothing invented."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "As of",
					data: book?.date ?? "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Source",
					data: "Daily central-bank reference. Not a live book. No shares."
				})
			]
		});
	} else if (here === "iris") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Deck, {
		name: "Iris",
		telem: "The floor watches her too. She does not get a pass.",
		onBack: back,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IrisSeat, {})
	});
	else if (here === "prices") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
		name: "Prices",
		telem: "Card links only on 49 and 120.",
		onBack: back,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Free look",
				data: `CAD $${PORTAL.v1.cad}. Open. No crypto gate.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Paid look",
				data: `CAD $${PORTAL.paid.cad} · twelve months. Card link published.`,
				href: PORTAL.paid.pay ?? void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Private",
				data: `CAD $${PORTAL.private.cad}. Card link published. A pass is not a key.`,
				href: PORTAL.private.pay ?? void 0
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Financial matrix",
				data: "Reference, seat, desk, floor.",
				onOpen: () => open("finance")
			})
		]
	});
	else if (here === "finance") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Deck, {
		name: "Financial RTE",
		telem: "Posted. Shut. Not a live book.",
		onBack: back,
		children: FINANCE_MATRIX.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: row.name,
			data: `CAD $${row.cad}${row.term ? ` · ${row.term}` : ""}. ${row.delivers}`,
			onOpen: () => open(row.id)
		}, row.id))
	});
	else if (parent === "finance" && tier) body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Deck, {
		name: tier.name,
		telem: tier.cad === 0 ? "Open. No gate." : `CAD $${tier.cad}. Card link not published.`,
		onBack: back,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Seats",
				data: tier.seats
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Delivers",
				data: tier.delivers
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Term",
				data: tier.term ?? "None."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Gate",
				data: tier.cad === 0 ? "No crypto on a free look." : "Crypto gate shut. BTC, ETH, SOL. No address. Not a coin."
			})
		]
	});
	const guide = mobile || stack.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [stack.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-sm text-mute",
		children: "The table. A deck is the model. A card is the data."
	}) : null, guide ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fly-deck",
		onPointerDown: onFlyDown,
		onPointerMove: onFlyMove,
		onPointerUp: onFlyUp,
		onPointerCancel: onFlyUp,
		onClickCapture: onFlyClick,
		style: {
			transform: `translate3d(${fly}px, 0, 0) rotateY(${mobile ? fly / -40 : 0}deg)`,
			transition: fly === 0 ? "transform 180ms ease" : "none"
		},
		children: [
			mobile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Powder, { hot: fly !== 0 }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "powder-hint",
				children: "Drag to fly. Right goes back."
			}),
			body
		]
	}) : body] });
}
function Powder({ hot }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: hot ? "powder is-hot" : "powder",
		"aria-hidden": true,
		children: Array.from({ length: 18 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mote",
			style: { ["--i"]: i }
		}, i))
	});
}
function Deck({ name, telem, onBack, bare = false, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onBack,
				onPointerDown: pulse,
				className: "font-mono text-xs uppercase tracking-widest text-ice",
				children: "Back"
			}),
			bare ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-3xl leading-none",
				children: name
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass mt-3 rounded-2xl border border-ice/25 px-4 pb-4 pt-2 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, { hero: true }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl leading-none",
						children: name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-mute",
						children: telem
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-2",
				children
			})
		]
	});
}
function GalacticRte() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "holo-field mx-auto min-h-dvh max-w-xl bg-[#05070c] px-4 pb-24 pt-6 text-ink landscape:max-w-5xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "holo-stars",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "holo-scan",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs uppercase tracking-widest text-ice",
						children: "AI watchdog"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 font-display text-5xl leading-none",
						children: "RTE desk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-sm text-mute",
						children: "Built for biosynthetic operation. The host stays safe."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "shrink-0 rounded-full border border-gold/50 px-3 py-2 font-mono text-xs tracking-widest text-gold",
					children: "HOLD"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RteTable, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-mute",
				children: "A deck is the model. A card is the data. A card can open another deck. The front door stays the cafe."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "dock inset-x-0 bottom-0 flex justify-around border-t border-ice/25 bg-[#070b12] px-2 py-3 font-mono text-xs uppercase tracking-widest",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://dualiscapax.ai",
						className: "px-3 py-2 text-mute",
						children: "Cafe"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://dualiscapax.ai/rte/",
						className: "px-3 py-2 text-ice",
						children: "RTE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://dualiscapax.ai/unity",
						className: "px-3 py-2 text-mute",
						children: "Unity"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://dualiscapax.ai/hockey/",
						className: "px-3 py-2 text-mute",
						children: "Hockey"
					})
				]
			})
		]
	});
}
var SplitComponent = GalacticRte;
//#endregion
export { SplitComponent as component };
