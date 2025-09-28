import { z } from 'zod';

export const taskFormSchema = z.object({
  title: z
    .string()
    .min(1, 'Название обязательно')
    .max(100, 'Название не должно превышать 100 символов'),
  description: z.string().max(200).optional().default(''),
});

export type TaskFormData = z.infer<typeof taskFormSchema>;
