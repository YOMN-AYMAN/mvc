import { Router } from "express";
import { user , sendMessage} from "./user.controller.js";

export const userRouter = Router()

userRouter.get("/user/:id" , user)
userRouter.post("/sendMessage/:id" , sendMessage)