import { z } from 'zod';
import { PriceMode } from '../enums/priceMode.enum';

export const priceModeSchema = z.enum(PriceMode)
