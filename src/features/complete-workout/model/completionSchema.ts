import { z } from 'zod';

export const completionSchema = z.object({
  durationMinutes: z
    .number()
    .int('Duration must be a whole number')
    .min(1, 'Duration must be at least 1 minute')
    .max(600, 'Duration cannot exceed 600 minutes'),

  sets: z
    .number()
    .int('Sets must be a whole number')
    .min(1, 'Enter at least 1 set')
    .max(30, 'You can enter up to 30 sets'),

  reps: z
    .number()
    .int('Repetitions must be a whole number')
    .min(1, 'Enter at least 1 repetition')
    .max(300, 'You can enter up to 300 repetitions'),

  notes: z
    .string()
    .max(300, 'Notes cannot exceed 300 characters'),
});

export type CompletionFormValues = z.infer<typeof completionSchema>;
