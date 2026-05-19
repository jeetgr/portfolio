import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { createRouterClient, type RouterClient } from "@orpc/server";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import { createIsomorphicFn } from "@tanstack/solid-start";

import { createContext } from "./context";
import { orpcRouter } from "./routers";

const getORPCClient = createIsomorphicFn()
  .server(() =>
    createRouterClient(orpcRouter, {
      context: createContext,
    }),
  )
  .client((): RouterClient<typeof orpcRouter> => {
    const link = new RPCLink({
      url: `${window.location.origin}/api/rpc`,
    });

    return createORPCClient(link);
  });

export const orpc: RouterClient<typeof orpcRouter> = getORPCClient();
export const orpcClient = createTanstackQueryUtils(orpc);
