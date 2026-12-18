import { Role } from "@delivery/shared";

export interface JwtPayload {
  /** id del usuario */
  sub: string;
  // email: string;
  // role: Role;
}
