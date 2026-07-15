// Thin TanStack route shim — required by the platform.
// All real code lives in src/App.jsx (treat that as the entry point).
import { createFileRoute } from "@tanstack/react-router";
// @ts-expect-error - App.jsx is plain JavaScript (no TypeScript types)
import App from "../App.jsx";

export const Route = createFileRoute("/")({
  component: App,
  head: () => ({
    meta: [
      { title: "OM Rameshwer Nursery — Plants & Gardening in Vasad, Anand" },
      {
        name: "description",
        content:
          "OM Rameshwer Nursery in Vasad, Anand offers flowering, indoor, outdoor and decorative plants with expert gardening guidance.",
      },
    ],
  }),
});
