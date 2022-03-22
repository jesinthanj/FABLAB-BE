import { Router } from "express"
import { register, login } from "./auth.controller"

const auth: Router = Router()

auth.post("/register", register)
auth.post("/login", login)

export default auth;