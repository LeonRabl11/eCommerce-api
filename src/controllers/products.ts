import { type RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { type z } from "zod/v4";
import { productSchema } from "#models"
import { productZodSchema } from "#schemas";
import Product from "../models/Product.ts";

type ProductInputDTO = z.infer<typeof productZodSchema>;
type ProductDTO = z.infer<typeof productSchema>

const getAllProducts: RequestHandler<{}, ProductDTO[]> = async (req, res) => {
    const products = await Product.find().lean();
    res.json(products)    
};

const createProduct: RequestHandler<{}, ProductDTO, ProductInputDTO> = async (req, res) => {

    const product = await Product.create<ProductInputDTO>(req.body);
    res.json(product);
};

const getProductById: RequestHandler<{ id: string }, ProductDTO> = async (req, res) => {
    const { params: { id }} = req;
    const product = await Product.findById(id);
    
    if(!product) throw new Error('Product not found', { cause: { status: 404 } });
    res.json(product);
};

const updateProduct: RequestHandler<{ id: string}, ProductDTO, ProductInputDTO> = async (req, res) => {
    const { body, params: { id } } = req;
    
    const { name, description, price } = body;
    
    const product = await Product.findById(id);
    
    if (!product) throw new Error('Product not found', { cause: { status: 404 } });
    
    product.name = name;
    product.description = description;
    product.price = price;

    await product.save();
    res.json(product);
};

const deleteProduct: RequestHandler<{ id: string}> = async (req, res) => {
    const { params: { id }} = req;
    
    const product = await Product.findByIdAndDelete(id);
    
    if (!product) throw new Error('Product not found', { cause: { status: 404} });
    
    res.json({ message: 'Product deleted'})
};

export { getAllProducts, createProduct, getProductById, updateProduct, deleteProduct };