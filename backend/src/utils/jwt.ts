import { sign, verify } from "hono/jwt";
import type { AuthJWTPayload } from "../types/jwt";

const ALGORITHM = "HS256";

export const createToken = (
  payload: AuthJWTPayload,
  secret: string
) => {
  return sign(payload, secret, ALGORITHM);
};

export const verifyToken = (
  token: string,
  secret: string
) => {
  return verify(token, secret, ALGORITHM) as Promise<AuthJWTPayload>;
};
