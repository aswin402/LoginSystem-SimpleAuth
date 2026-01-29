import { verifyToken } from "../utils/jwt";
import type { Context, Next } from "hono";

export const authMiddleware = async (c: Context, next: Next) => {
  const authHeader = c.req.header("authorization");

  if (!authHeader) {
    return c.json({ message: "Unauthorized" }, 401);
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const payload = await verifyToken(token, process.env.JWT_SECRET as string);
    c.set("user", payload);
    await next();
  } catch {
    return c.json({ message: "Invalid token" }, 401);
  }
};
