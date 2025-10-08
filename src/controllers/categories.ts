import { type RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { type z } from "zod/v4";
import { categorySchema } from "#models"
import { categoryZodSchema } from "#schemas";
import Category from "../models/Category.ts";

type CategoryInputDTO = z.infer<typeof categoryZodSchema>;
type CategoryDTO = z.infer<typeof categorySchema>;

const getAllCategories: RequestHandler<{}, CategoryDTO[]> = async (req, res) => {
    const categories = await Category.find().lean();
    res.json(categories)
};

const createCategory: RequestHandler<{}, CategoryDTO, CategoryInputDTO> = async (req, res) => {
    const found = await Category.exists({ name: req.body.name});

    if (found) throw new Error ('Category already exists', { cause: { status: 400 } });
    const category = await Category.create<CategoryInputDTO>(req.body);
    res.json(category);
};

const getCategoryById: RequestHandler<{ id: string }, CategoryInputDTO> = async (req, res) => {
    const { params: { id }} = req;
    const category = await Category.findById(id);

    if(!category) throw new Error('Category not found', { cause: { status: 404 } });
    res.json(category);
};

const updateCategory: RequestHandler<{ id: string}, CategoryDTO, CategoryInputDTO> = async (req, res) => {
    const { body, params: { id } } = req;
    const { name
        
     } = body;

    const category = await Category.findById(id);

    if (!category) throw new Error('Category not found', { cause: { status: 404 } });

    category.name = name;
    await category.save();
    res.json(category);
};

const deleteCategory: RequestHandler<{ id: string}> = async (req, res) => {
    const { params: { id }} = req;

    const category = await Category.findByIdAndDelete(id);

    if (!category) throw new Error('Category not found', { cause: { status: 404} });

    res.json({ message: 'Category deleted'})

};

export { getAllCategories, createCategory, getCategoryById, updateCategory, deleteCategory };