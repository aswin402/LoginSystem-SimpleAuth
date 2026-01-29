import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import {
  RegisterSchema,
  LoginSchema,
} from "../schemas/auth.schema";
import { register, login } from "../controllers/user.controller";

const auth = new Hono();

auth.post(
  "/register",
  zValidator("json", RegisterSchema),
  register
);

auth.post(
  "/login",
  zValidator("json", LoginSchema),
  login
);

export default auth;
