import { z } from 'zod/v4';

const userZodSchema = z.object({
    name: z.string().min(1),
    email: z.string(),
    password: z.string().min(8).max(12)
});

export default userZodSchema;