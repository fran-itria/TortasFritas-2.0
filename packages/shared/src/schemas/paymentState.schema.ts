import { z } from 'zod';
import { PaymentState } from '../enums/paymentState.enum';

export const paymentStateSchema = z.enum(PaymentState)
