import { z } from "zod/v4";

const categoryZodSchema = z.object({
    name: z.string().min(1)
});

export default categoryZodSchema;