import { Router } from "express";
import { validateBodyZod } from "#middleware";
import { userZodSchema } from "#schemas";
import { getAllUsers, createUser, getUserById, updateUser, deleteUser } from "#controllers";

const userRouter = Router();

userRouter.route('/')
.get(getAllUsers)
.post(validateBodyZod(userZodSchema), createUser);

userRouter.route('/:id')
.get(getUserById)
.put(validateBodyZod(userZodSchema), updateUser)
.delete(deleteUser);

export default userRouter;
