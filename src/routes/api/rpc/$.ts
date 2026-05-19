// oxlint-disable no-console
import { onError } from "@orpc/server";
import { RPCHandler } from "@orpc/server/fetch";
import { createFileRoute } from "@tanstack/solid-router";

import { createContext } from "#/orpc/context";
import { orpcRouter } from "#/orpc/routers";

const orpcHandler = new RPCHandler(orpcRouter, {
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

export const Route = createFileRoute("/api/rpc/$")({
  server: {
    handlers: {
      ANY: async ({ request }) => {
        const { response } = await orpcHandler.handle(request, {
          prefix: "/api/rpc",
          context: createContext(),
        });

        return response ?? new Response("Not Found", { status: 404 });
      },
    },
  },
});
