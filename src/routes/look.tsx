import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/look")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
