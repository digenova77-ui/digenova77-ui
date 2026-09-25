import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/implement")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
