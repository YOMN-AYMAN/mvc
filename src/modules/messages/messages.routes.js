import { Router } from "express";
import { message } from "./messages.controller.js";

export const messagesRouter = Router()

messagesRouter.get("/message" , message)