import { prisma } from "../lib/prisma";
import { createToken } from "../utils/jwt";
import { hashPassword, verifyPassword } from "../utils/password";
import type { Context } from "hono";

export const register = async (c: Context) => {
  const { name, email, password } = await c.req.json();

  const exists = await prisma.user.findUnique({
    where: { email },
  });

  if (exists) {
    return c.json({ message: "Email already exists" }, 409);
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: await hashPassword(password),
    },
  });

  return c.json({
    message: "User registered successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
};

export const login = async (c: Context) => {
  const { email, password } = await c.req.json();

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return c.json({ message: "Invalid credentials" }, 401);
  }

  const valid = await verifyPassword(password, user.password);
  if (!valid) {
    return c.json({ message: "Invalid credentials" }, 401);
  }

  const token = await createToken(
    {
      userId: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET as string
  );

  return c.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
};
