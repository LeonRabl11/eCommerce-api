import { z } from "zod/v4";

const productZodSchema = z.object({
    name: z.string().min(1),
    description: z.string().min(1),
    price: z.string().min(1),
    categoryId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid CategoryId")
});

export default productZodSchema;
