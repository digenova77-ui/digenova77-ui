import { createFileRoute } from "@tanstack/react-router";
import { PORTAL } from "@/lib/portal-gate";

export const Route = createFileRoute("/api/v2/look")({
  server: {
    handlers: {
      GET: async () =>
        Response.json(
          {
            ok: false,
            gate: "payment_required",
            tier: PORTAL.paid.tier,
            name: PORTAL.paid.name,
            cad: PORTAL.paid.cad,
            currency: PORTAL.currency,
            pay: PORTAL.paid.pay,
            crypto_gate: PORTAL.paid.crypto,
            key_issued: false,
            ledger_earned: PORTAL.ledgerEarned,
          },
          { status: 402, headers: { "cache-control": "no-store" } },
        ),
    },
  },
});
