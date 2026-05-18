import { createEnv } from "@t3-oss/env-core";

export const envClient = createEnv({
  clientPrefix: "VITE_",
  client: {},
  runtimeEnv: import.meta.env,
  emptyStringAsUndefined: true,
});
