import { type RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { type z } from "zod/v4";
import { userSchema } from "#models"
import { userZodSchema } from "../schemas/index.ts";
import User from "../models/User.ts";

type UserInputDTO = z.infer<typeof userZodSchema>;
type UserDTO = z.infer<typeof userSchema>

const getAllUsers: RequestHandler<{}, UserDTO[]> = async (req, res) => {
    const users = await User.find().lean();
    res.json(users)    
};

const createUser: RequestHandler<{}, UserDTO, UserInputDTO> = async (req, res) => {
    
    const found = await User.exists({ email: req.body.email });

	if (found) throw new Error('User already exists', { cause: { status: 400 } });

	const user = await User.create<UserInputDTO>(req.body);
	res.json(user);
};

const getUserById: RequestHandler<{ id: string }, UserInputDTO> = async (req, res) => {
    const { params: { id } } = req;

	const user = await User.findById(id);

	if (!user) throw new Error('User not found', { cause: { status: 404 } });
	res.json(user);
};

const updateUser: RequestHandler<{ id: string}, UserDTO, UserInputDTO> = async (req, res) => {
    const { body, params: { id } } = req;
	
    const { name, email, password } = body;

	const user = await User.findById(id);

	if (!user) throw new Error('User not found', { cause: { status: 404 } });

	user.name = name;
	user.email = email;
    user.password = password;

	await user.save();
	res.json(user);
};

const deleteUser: RequestHandler<{ id: string}> = async (req, res) => {
    const { params: { id }} = req;
        
        const user = await User.findByIdAndDelete(id);
        
        if (!user) throw new Error('User not found', { cause: { status: 404} });
        
        res.json({ message: 'User deleted'})
};

export { getAllUsers, createUser, getUserById, updateUser, deleteUser };