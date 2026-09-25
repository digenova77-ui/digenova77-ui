import { createFileRoute } from "@tanstack/react-router";
import { FINANCE_MATRIX, PORTAL } from "@/lib/portal-gate";

export const Route = createFileRoute("/api/v2/finance")({
  server: {
    handlers: {
      GET: async () =>
        Response.json(
          {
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
              crypto_gate:
                row.cad === 0
                  ? null
                  : { open: false, rails: ["BTC", "ETH", "SOL"], address: null, equalCad: row.cad },
            })),
          },
          { status: 402, headers: { "cache-control": "no-store" } },
        ),
    },
  },
});