import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/sima")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
