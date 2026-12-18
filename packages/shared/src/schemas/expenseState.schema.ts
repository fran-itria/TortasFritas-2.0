import { z } from 'zod';
import { ExpenseState } from '../enums/expenseState.enum';

export const expenseStateSchema = z.enum(ExpenseState)
