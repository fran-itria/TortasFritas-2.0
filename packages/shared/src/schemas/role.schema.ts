import { z } from 'zod';
import { Role } from '../enums/role.enum';

export const roleSchema = z.enum(Role);
