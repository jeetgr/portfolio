import { QueryClientProvider } from "@tanstack/solid-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/solid-router";
import { TanStackRouterDevtools } from "@tanstack/solid-router-devtools";
import { Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";

import { queryClient } from "#/lib/tanstack-query";
import { orpcClient } from "#/orpc/client";

import styleCss from "../styles.css?url";

type RootContext = {
  queryClient: typeof queryClient;
  orpcClient: typeof orpcClient;
};

export const Route = createRootRouteWithContext<RootContext>()({
  head: () => ({
    links: [{ rel: "stylesheet", href: styleCss }],
  }),
  shellComponent: RootComponent,
});

function RootComponent() {
  return (
    <html>
      <head>
        <HydrationScript />
        <HeadContent />
      </head>
      <body>
        <Suspense>
          <QueryClientProvider client={queryClient}>
            <Outlet />
          </QueryClientProvider>
          <TanStackRouterDevtools />
        </Suspense>
        <Scripts />
      </body>
    </html>
  );
}
