import { createFileRoute } from "@tanstack/react-router";
import { FREE_ROOMS, PORTAL } from "@/lib/portal-gate";

export const Route = createFileRoute("/api/v1/look")({
  server: {
    handlers: {
      GET: async () =>
        Response.json(
          {
            ok: true,
            tier: PORTAL.v1.tier,
            name: PORTAL.v1.name,
            cad: PORTAL.v1.cad,
            currency: PORTAL.currency,
            key_issued: false,
            crypto_gate: null,
            rooms: FREE_ROOMS,
          },
          { headers: { "cache-control": "public, max-age=60" } },
        ),
    },
  },
});
