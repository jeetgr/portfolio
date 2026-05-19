import { db } from "#/db";
import { publicProcedure } from "#/orpc";

export const profileRouter = {
  get: publicProcedure.handler(async () => {
    const profile = await db.query.profile.findFirst({
      where: { id: 1 },
    });
    return profile ?? null;
  }),
};
