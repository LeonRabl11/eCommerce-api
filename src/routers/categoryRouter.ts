import { Router } from "express";
import { validateBodyZod } from '#middleware';
import { categoryZodSchema } from "#schemas";
import { getAllCategories, createCategory, getCategoryById, updateCategory, deleteCategory } from "#controllers";

const categoryRouter = Router();


categoryRouter.route('/')
.get(getAllCategories)
.post(validateBodyZod(categoryZodSchema), createCategory);

categoryRouter.route('/:id')
.get(getCategoryById)
.put(validateBodyZod(categoryZodSchema), updateCategory)
.delete(deleteCategory);

export default categoryRouter;