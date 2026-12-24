import { z } from 'zod';
import { DeliveryMethod } from '../enums/deliveryMethod.enum';

export const deliveryMethodSchema = z.enum(DeliveryMethod)
