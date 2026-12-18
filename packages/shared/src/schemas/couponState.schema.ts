import { z } from 'zod';
import { CouponState } from '../enums/couponState.enum';

export const couponStateSchema = z.enum(CouponState)
