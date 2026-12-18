import { z } from 'zod';
import { RewardType } from '../enums/rewardType.enum';

export const rewardTypeSchema = z.enum(RewardType)
