import { Router } from "express";
import { login , handleLogin , logout} from "./login.controller.js";

export const loginRouter = Router()

loginRouter.get("/login" , login)
loginRouter.post("/handleLogin" , handleLogin)
loginRouter.get("/logout" , logout)