import { z } from 'zod/v4'

const orderZodSchema = z.object({
    userId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId"),
    products: z.array(
        z.object({
            productId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ProductId"),
            quantity: z.number().min(1, "Quantity is required",)
        })
    ).min(1, "At least one product is required"),
});

export default orderZodSchema;