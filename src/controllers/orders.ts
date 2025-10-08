import { type RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { type z } from "zod/v4";
import { orderSchema } from "#models"
import { orderZodSchema } from "#schemas";
import Order from "../models/Order.ts";
import { Types } from 'mongoose'

type OrderInputDTO = z.infer<typeof orderZodSchema>;
type OrderDTO = z.infer<typeof orderSchema>


const getAllOrders: RequestHandler<{}, OrderDTO[]> = async (req, res) => {
    const orders = (await Order.find().lean());
    res.json(orders);
};

const createOrder: RequestHandler<{}, OrderDTO, OrderInputDTO> = async (req, res) => {
    const order = await Order.create<OrderInputDTO>(req.body);
    res.json(order);
};

const getOrderById: RequestHandler<{ id: string }, OrderDTO, OrderInputDTO> = async (req, res) => {
    const { params: { id }} = req;
        const order = await Order.findById(id);
    
        if(!order) throw new Error('Order not found', { cause: { status: 404 } });
        res.json(order);
};

const updateOrder: RequestHandler<{ id: string }, OrderDTO, OrderInputDTO> = async (req, res) => {
    const { products } = req.body; 
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) throw new Error('Order not found', { cause: { status: 404 } });

    order.products = products.map(p => ({
        productId: new Types.ObjectId(p.productId),
        quantity: p.quantity
    })) as any;

    await order.save();
    res.json(order);
};

const deleteOrder: RequestHandler<{ id: string}> = async (req, res) => {
    const { params: { id }} = req;
    
    const order = await Order.findByIdAndDelete(id);
    
    if (!order) throw new Error('Order not found', { cause: { status: 404} });
    
    res.json({ message: 'Order deleted'})
};

export { getAllOrders, createOrder, getOrderById, updateOrder, deleteOrder };