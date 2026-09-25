import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/integrate")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
