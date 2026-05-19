import { getRequestHeaders } from "@tanstack/solid-start/server";

export type ORPCContext = {
  headers: Headers;
};

export const createContext = (): ORPCContext => {
  return {
    headers: getRequestHeaders(),
  };
};
