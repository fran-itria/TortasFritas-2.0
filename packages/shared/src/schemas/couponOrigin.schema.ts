import { z } from 'zod';
import { CouponOrigin } from '../enums/couponOrigin.enum';

export const couponOriginSchema = z.enum(CouponOrigin)
