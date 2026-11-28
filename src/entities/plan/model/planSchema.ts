import { z } from 'zod';

export const planSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Plan name must contain at least 3 characters')
    .max(50, 'Plan name must not exceed 50 characters'),

  goal: z
    .string()
    .trim()
    .min(5, 'Goal must contain at least 5 characters')
    .max(150, 'Goal must not exceed 150 characters'),

  daysPerWeek: z
    .number()
    .int('Select a whole number')
    .min(1, 'Choose at least 1 training day')
    .max(7, 'You can choose up to 7 training days'),
});

export type PlanFormValues = z.infer<typeof planSchema>;
