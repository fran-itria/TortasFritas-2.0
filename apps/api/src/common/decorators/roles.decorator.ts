import { SetMetadata } from '@nestjs/common';
import { Role } from '../../modules/users/enums/role.enum';

export const ROLES_KEY = 'roles';

/**
 * Restringe un endpoint a ciertos roles: `@Roles(UserRole.ADMIN)`.
 * Requiere que RolesGuard esté activo (lo está, es global).
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
