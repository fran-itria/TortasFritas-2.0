import { z } from 'zod';
import { MovementType } from '../enums/movementType.enum';

export const movementTypeSchema = z.enum(MovementType)
