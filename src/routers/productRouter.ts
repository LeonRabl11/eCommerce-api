import { Router } from "express";
import { validateBodyZod } from "#middleware";
import { productZodSchema } from "#schemas";
import { getAllProducts, createProduct, getProductById, updateProduct, deleteProduct } from "#controllers";

const productRouter = Router();

productRouter.route('/')
.get(getAllProducts)
.post(validateBodyZod(productZodSchema), createProduct);

productRouter.route('/:id')
.get(getProductById)
.put(validateBodyZod(productZodSchema), updateProduct)
.delete(deleteProduct);

export default productRouter;
