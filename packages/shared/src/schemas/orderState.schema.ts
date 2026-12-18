import { z } from 'zod';
import { OrderState } from '../enums/state.enum';

export const stateOrderSchema = z.enum(OrderState)