import { Router } from "express";
import { validateBodyZod } from "#middleware";
import { orderZodSchema } from "#schemas";
import { getAllOrders, createOrder, getOrderById, updateOrder, deleteOrder } from "#controllers";

const orderRouter = Router();

orderRouter.route('/')
.get(getAllOrders)
.post(validateBodyZod(orderZodSchema), createOrder);

orderRouter.route('/:id')
.get(getOrderById)
.put(validateBodyZod(orderZodSchema), updateOrder)
.delete(deleteOrder);

export default orderRouter;
