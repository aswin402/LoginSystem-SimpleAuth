export type AuthJWTPayload = {
  userId: string;
  email: string;
  exp?: number;
};
