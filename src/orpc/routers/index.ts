import { publicProcedure } from "..";

export const orpcRouter = {
  greet: publicProcedure.handler(() => `Hello World`),
};
