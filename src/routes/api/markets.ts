import { createFileRoute } from "@tanstack/react-router";

const PAIRS = "USD,EUR,GBP,JPY,CNY";
const UPSTREAM = `https://api.frankfurter.dev/v1/latest?from=CAD&to=${PAIRS}`;

export const Route = createFileRoute("/api/markets")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const res = await fetch(UPSTREAM, {
            headers: { accept: "application/json" },
            signal: AbortSignal.timeout(5000),
          });
          if (!res.ok) {
            return Response.json(
              { ok: false, reason: "upstream" },
              { status: 502, headers: { "cache-control": "no-store" } },
            );
          }
          const body = (await res.json()) as { date?: string; rates?: Record<string, number> };
          const rates: Record<string, number> = {};
          for (const code of PAIRS.split(",")) {
            const n = body.rates?.[code];
            if (typeof n === "number" && Number.isFinite(n)) rates[code] = n;
          }
          if (!body.date || Object.keys(rates).length === 0) {
            return Response.json(
              { ok: false, reason: "empty" },
              { status: 502, headers: { "cache-control": "no-store" } },
            );
          }
          return Response.json(
            {
              ok: true,
              base: "CAD",
              date: body.date,
              rates,
              source: "Daily central-bank reference. Not a live book.",
            },
            { headers: { "cache-control": "public, max-age=3600" } },
          );
        } catch {
          return Response.json(
            { ok: false, reason: "unreachable" },
            { status: 502, headers: { "cache-control": "no-store" } },
          );
        }
      },
    },
  },
});
