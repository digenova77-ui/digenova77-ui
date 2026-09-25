import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/job")({
  component: function Gone() {
    return <Navigate to="/" />;
  },
});
