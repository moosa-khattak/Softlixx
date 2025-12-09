import { createFileRoute } from "@tanstack/react-router";
import React from "react";

export const Route = createFileRoute("/Services")({
  component: React.lazy(() => import("../Pages/Service/Service")),
});
