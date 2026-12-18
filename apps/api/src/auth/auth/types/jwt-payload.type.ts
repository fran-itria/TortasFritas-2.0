import { Role } from "../../../modules/users/enums/role.enum";

export interface JwtPayload {
  /** id del usuario */
  sub: string;
  // email: string;
  // role: Role;
}
