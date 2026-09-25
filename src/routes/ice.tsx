import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/ice")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
