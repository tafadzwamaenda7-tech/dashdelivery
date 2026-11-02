import { createFileRoute } from "@tanstack/react-router";

import { StaticPage } from "@/components/site-chrome";

export const Route = createFileRoute("/privacy")({
  component: StaticPage,
});
