import { createFileRoute } from "@tanstack/react-router";
import { PORTAL } from "@/lib/portal-gate";

function closed(gate: "unauthorized" | "key_not_issued") {
  return Response.json(
    {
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
      ledger_earned: PORTAL.ledgerEarned,
    },
    { status: gate === "unauthorized" ? 401 : 403, headers: { "cache-control": "no-store" } },
  );
}

export const Route = createFileRoute("/api/v2/private")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const header = request.headers.get("authorization") ?? "";
        const bearer = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
        if (!bearer) return closed("unauthorized");
        return closed("key_not_issued");
      },
    },
  },
});
