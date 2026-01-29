import { Hono } from "hono";
import { logger as honoLogger } from "hono/logger";
import { cors } from "hono/cors";
import { serve } from '@hono/node-server';
import authRoutes from "./routes/auth.route";
import userRoutes from "./routes/user.route";
import { logger } from "./lib/logger";


const app = new Hono();

app.use("*", honoLogger());
app.use("*", cors());

app.route("/auth", authRoutes);
app.route("/users", userRoutes);

app.get("/", (c) => {
  logger.info("Server is running");
  return c.text("entry point");
});

console.log("JWT_SECRET:", Bun.env.JWT_SECRET);
console.log("DATABASE_URL:", Bun.env.DATABASE_URL);

export default {
  port: 4000,
  fetch: app.fetch,
};

serve({
  fetch: app.fetch,
  port: 4000, 
});