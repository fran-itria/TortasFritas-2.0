import { z } from 'zod';
import { PaymentMethod } from '../enums/paymentMethod.enum';

export const paymentMethodSchema = z.enum(PaymentMethod)