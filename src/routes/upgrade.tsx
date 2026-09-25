import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/upgrade")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
