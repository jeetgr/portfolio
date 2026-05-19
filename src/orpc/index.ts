import { os } from "@orpc/server";

import type { ORPCContext } from "./context";

const baseProcedure = os.$context<ORPCContext>();

export const publicProcedure = baseProcedure;
