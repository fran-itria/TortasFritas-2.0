import { z } from 'zod';
import { ConversationType } from '../enums/conversationType.enum';

export const conversationTypeSchema = z.enum(ConversationType)
