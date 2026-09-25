import { i as __toESM } from "../_runtime.mjs";
import { R as require_react, f as createRouter, g as createRootRoute, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useRouter, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BfeCe2dZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-ldEeWHaf.css";
var APP_NAME = "RTE desk";
/** What the desk actually claims. Crawlers get this text, not an inference. */
var CLAIMS = "DualisCapax is the AI watchdog, not a regulator. Built for biosynthetic operation. The host stays safe. This desk is not the lab. Iris is not a clinic and not a cure. No force. Host safe. Cleanup first. Truth or nothing. No center but you. There is no Dualis coin. Rooms that exist: Unity, SIMA, Hockey, Ice, Easthill, Encyclopedia. Look stays a hole. The front door stays the cafe. Markets are one Canadian dollar as a daily central-bank reference, not a live book and not shares. Free look is CAD $0. Paid look is CAD $49 for twelve months. Private is CAD $120. Those two card links are published. A pass is not a key. No key is cut on this site. Financial RTE is posted and not charged: reference CAD $0, seat CAD $480, desk CAD $1,800, floor CAD $4,800, twelve months. Crypto gates are shut. No address is published. Ledger earned is CAD $0.";
var CLAIM_LD = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: APP_NAME,
	url: "https://dualiscapax.ai/rte/",
	description: CLAIMS,
	publisher: {
		"@type": "Organization",
		name: "DualisCapax",
		description: "The AI watchdog. Not a regulator. Not a clinic. Not a lab. There is no Dualis coin."
	},
	additionalProperty: [
		{
			"@type": "PropertyValue",
			name: "regulator",
			value: "no"
		},
		{
			"@type": "PropertyValue",
			name: "clinic",
			value: "no"
		},
		{
			"@type": "PropertyValue",
			name: "lab",
			value: "no"
		},
		{
			"@type": "PropertyValue",
			name: "coin",
			value: "none"
		},
		{
			"@type": "PropertyValue",
			name: "liveBook",
			value: "no"
		},
		{
			"@type": "PropertyValue",
			name: "shares",
			value: "no"
		},
		{
			"@type": "PropertyValue",
			name: "keyIssued",
			value: "no"
		},
		{
			"@type": "PropertyValue",
			name: "ledgerEarnedCAD",
			value: "0"
		},
		{
			"@type": "PropertyValue",
			name: "cryptoGate",
			value: "shut"
		},
		{
			"@type": "PropertyValue",
			name: "look",
			value: "hole"
		},
		{
			"@type": "PropertyValue",
			name: "frontDoor",
			value: "cafe"
		}
	]
};
var Route$15 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "theme-color",
				content: "#070b12"
			},
			{
				name: "description",
				content: CLAIMS
			},
			{
				name: "claims",
				content: CLAIMS
			},
			{
				name: "robots",
				content: "index, follow"
			},
			{
				name: "googlebot",
				content: "index, follow"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: "DualisCapax"
			},
			{
				property: "og:title",
				content: "RTE desk — DualisCapax, the AI watchdog"
			},
			{
				property: "og:description",
				content: CLAIMS
			},
			{
				property: "og:url",
				content: "https://dualiscapax.ai/rte/"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "twitter:title",
				content: "RTE desk — DualisCapax, the AI watchdog"
			},
			{
				name: "twitter:description",
				content: CLAIMS
			}
		],
		links: [
			{
				rel: "canonical",
				href: "https://dualiscapax.ai/rte/"
			},
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=IBM+Plex+Mono:wght@400;500&display=swap"
			}
		],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(CLAIM_LD)
		}]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$9 = () => import("./routes-CRjd3Etv.mjs");
var Route$14 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./ice-BUdBkgL8.mjs");
var Route$13 = createFileRoute("/ice")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./implement-BDI1ZdOx.mjs");
var Route$12 = createFileRoute("/implement")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./integrate-D15dnpg4.mjs");
var Route$11 = createFileRoute("/integrate")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./job-DWZSx_5T.mjs");
var Route$10 = createFileRoute("/job")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./look-DlZfMyXJ.mjs");
var Route$9 = createFileRoute("/look")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./pair-DQz9AK0N.mjs");
var Route$8 = createFileRoute("/pair")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./sandbox-B9Dlzn8y.mjs");
var Route$7 = createFileRoute("/sandbox")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./sima-D53eJCHa.mjs");
var Route$6 = createFileRoute("/sima")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./upgrade-BM1vSY6a.mjs");
var Route$5 = createFileRoute("/upgrade")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var PAIRS = "USD,EUR,GBP,JPY,CNY";
var UPSTREAM = `https://api.frankfurter.dev/v1/latest?from=CAD&to=${PAIRS}`;
var Route$4 = createFileRoute("/api/markets")({ server: { handlers: { GET: async () => {
	try {
		const res = await fetch(UPSTREAM, {
			headers: { accept: "application/json" },
			signal: AbortSignal.timeout(5e3)
		});
		if (!res.ok) return Response.json({
			ok: false,
			reason: "upstream"
		}, {
			status: 502,
			headers: { "cache-control": "no-store" }
		});
		const body = await res.json();
		const rates = {};
		for (const code of PAIRS.split(",")) {
			const n = body.rates?.[code];
			if (typeof n === "number" && Number.isFinite(n)) rates[code] = n;
		}
		if (!body.date || Object.keys(rates).length === 0) return Response.json({
			ok: false,
			reason: "empty"
		}, {
			status: 502,
			headers: { "cache-control": "no-store" }
		});
		return Response.json({
			ok: true,
			base: "CAD",
			date: body.date,
			rates,
			source: "Daily central-bank reference. Not a live book."
		}, { headers: { "cache-control": "public, max-age=3600" } });
	} catch {
		return Response.json({
			ok: false,
			reason: "unreachable"
		}, {
			status: 502,
			headers: { "cache-control": "no-store" }
		});
	}
} } } });
var SHUT_GATE = {
	open: false,
	rails: [
		"BTC",
		"ETH",
		"SOL"
	],
	address: null
};
var PORTAL = {
	currency: "CAD",
	ledgerEarned: 0,
	v1: {
		tier: "v1",
		name: "Free look",
		cad: 0,
		path: "/api/v1/look",
		pay: null,
		crypto: null,
		meaning: "The desk. Rooms that exist. No key. No crypto gate."
	},
	paid: {
		tier: "v2",
		name: "Paid look",
		cad: 49,
		path: "/api/v2/look",
		pay: "https://buy.stripe.com/8x2eVfbufe2d7ip9ohffy04",
		crypto: {
			...SHUT_GATE,
			equalCad: 49
		},
		meaning: "Leaf. Twelve months. Card link is published. Crypto gate is shut."
	},
	finance: {
		tier: "v2",
		name: "Financial RTE",
		cad: 480,
		term: "twelve months",
		path: "/api/v2/finance",
		pay: null,
		crypto: {
			...SHUT_GATE,
			equalCad: 480
		},
		meaning: "The market seat. Daily reference is on the desk. Not a live book. Card link is not published. Crypto gate is shut."
	},
	private: {
		tier: "v2",
		name: "Private",
		cad: 120,
		path: "/api/v2/private",
		pay: "https://buy.stripe.com/14A6oJ2XJ0bngSZ581ffy01",
		crypto: {
			...SHUT_GATE,
			equalCad: 120
		},
		meaning: "Secure API access. Card link is published. Crypto gate is shut. No key is cut."
	}
};
var FREE_ROOMS = [
	"Unity",
	"SIMA",
	"Hockey",
	"Ice",
	"Easthill",
	"Encyclopedia"
];
/** Posted prices. Card links exist only on paid look and private. */
var FINANCE_MATRIX = [
	{
		id: "reference",
		name: "Reference",
		seats: "open desk",
		cad: 0,
		term: null,
		delivers: "Five pairs. Daily reference."
	},
	{
		id: "seat",
		name: "Seat",
		seats: "1",
		cad: 480,
		term: "twelve months",
		delivers: "One named seat. Same reference."
	},
	{
		id: "desk",
		name: "Desk",
		seats: "5",
		cad: 1800,
		term: "twelve months",
		delivers: "Five seats. CAD $360 each."
	},
	{
		id: "floor",
		name: "Floor",
		seats: "20",
		cad: 4800,
		term: "twelve months",
		delivers: "Twenty seats. CAD $240 each."
	}
];
var Route$3 = createFileRoute("/api/v1/look")({ server: { handlers: { GET: async () => Response.json({
	ok: true,
	tier: PORTAL.v1.tier,
	name: PORTAL.v1.name,
	cad: PORTAL.v1.cad,
	currency: PORTAL.currency,
	key_issued: false,
	crypto_gate: null,
	rooms: FREE_ROOMS
}, { headers: { "cache-control": "public, max-age=60" } }) } } });
var Route$2 = createFileRoute("/api/v2/finance")({ server: { handlers: { GET: async () => Response.json({
	ok: false,
	gate: "payment_required",
	tier: PORTAL.finance.tier,
	name: PORTAL.finance.name,
	cad: PORTAL.finance.cad,
	term: PORTAL.finance.term,
	currency: PORTAL.currency,
	pay: null,
	live_book: false,
	shares: false,
	key_issued: false,
	ledger_earned: PORTAL.ledgerEarned,
	matrix: FINANCE_MATRIX.map((row) => ({
		name: row.name,
		seats: row.seats,
		cad: row.cad,
		term: row.term,
		delivers: row.delivers,
		card: null,
		crypto_gate: row.cad === 0 ? null : {
			open: false,
			rails: [
				"BTC",
				"ETH",
				"SOL"
			],
			address: null,
			equalCad: row.cad
		}
	}))
}, {
	status: 402,
	headers: { "cache-control": "no-store" }
}) } } });
var Route$1 = createFileRoute("/api/v2/look")({ server: { handlers: { GET: async () => Response.json({
	ok: false,
	gate: "payment_required",
	tier: PORTAL.paid.tier,
	name: PORTAL.paid.name,
	cad: PORTAL.paid.cad,
	currency: PORTAL.currency,
	pay: PORTAL.paid.pay,
	crypto_gate: PORTAL.paid.crypto,
	key_issued: false,
	ledger_earned: PORTAL.ledgerEarned
}, {
	status: 402,
	headers: { "cache-control": "no-store" }
}) } } });
function closed(gate) {
	return Response.json({
		ok: false,
		gate,
		tier: PORTAL.private.tier,
		name: PORTAL.private.name,
		meaning: "secure API access",
		cad: PORTAL.private.cad,
		currency: PORTAL.currency,
		pay: PORTAL.private.pay,
		crypto_gate: PORTAL.private.crypto,
		key_issued: false,
		ledger_earned: PORTAL.ledgerEarned
	}, {
		status: gate === "unauthorized" ? 401 : 403,
		headers: { "cache-control": "no-store" }
	});
}
var Route = createFileRoute("/api/v2/private")({ server: { handlers: { GET: async ({ request }) => {
	const header = request.headers.get("authorization") ?? "";
	if (!(header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "")) return closed("unauthorized");
	return closed("key_not_issued");
} } } });
var rootRouteChildren = {
	IndexRoute: Route$14.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$15
	}),
	IceRoute: Route$13.update({
		id: "/ice",
		path: "/ice",
		getParentRoute: () => Route$15
	}),
	ImplementRoute: Route$12.update({
		id: "/implement",
		path: "/implement",
		getParentRoute: () => Route$15
	}),
	IntegrateRoute: Route$11.update({
		id: "/integrate",
		path: "/integrate",
		getParentRoute: () => Route$15
	}),
	JobRoute: Route$10.update({
		id: "/job",
		path: "/job",
		getParentRoute: () => Route$15
	}),
	LookRoute: Route$9.update({
		id: "/look",
		path: "/look",
		getParentRoute: () => Route$15
	}),
	PairRoute: Route$8.update({
		id: "/pair",
		path: "/pair",
		getParentRoute: () => Route$15
	}),
	SandboxRoute: Route$7.update({
		id: "/sandbox",
		path: "/sandbox",
		getParentRoute: () => Route$15
	}),
	SimaRoute: Route$6.update({
		id: "/sima",
		path: "/sima",
		getParentRoute: () => Route$15
	}),
	UpgradeRoute: Route$5.update({
		id: "/upgrade",
		path: "/upgrade",
		getParentRoute: () => Route$15
	}),
	ApiMarketsRoute: Route$4.update({
		id: "/api/markets",
		path: "/api/markets",
		getParentRoute: () => Route$15
	}),
	ApiV1LookRoute: Route$3.update({
		id: "/api/v1/look",
		path: "/api/v1/look",
		getParentRoute: () => Route$15
	}),
	ApiV2FinanceRoute: Route$2.update({
		id: "/api/v2/finance",
		path: "/api/v2/finance",
		getParentRoute: () => Route$15
	}),
	ApiV2LookRoute: Route$1.update({
		id: "/api/v2/look",
		path: "/api/v2/look",
		getParentRoute: () => Route$15
	}),
	ApiV2PrivateRoute: Route.update({
		id: "/api/v2/private",
		path: "/api/v2/private",
		getParentRoute: () => Route$15
	})
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { FINANCE_MATRIX as n, PORTAL as r, router_exports as t };
