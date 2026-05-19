import { createRouter as createTanStackRouter } from "@tanstack/solid-router";

import { queryClient } from "#/lib/tanstack-query";
import { orpcClient } from "#/orpc/client";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,

    context: {
      queryClient,
      orpcClient,
    },

    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
  });

  return router;
}

declare module "@tanstack/solid-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
