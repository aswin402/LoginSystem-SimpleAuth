import { Hono } from "hono";
import { authMiddleware } from "../middlewares/auth.middleware";
import { prisma } from "../lib/prisma";

const user = new Hono();

user.get("/", authMiddleware, async (c) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  return c.json(users);
});

export default user;
