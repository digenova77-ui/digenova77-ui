import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/sandbox")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
