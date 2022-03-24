import { Router } from "express"
import { register, login, sendOtp, verifyOtp, updatePassword, checkUser } from "./auth.controller"

const auth: Router = Router()

auth.post("/register", register)
auth.post("/login", login)
auth.post("/forgot-password-otp", sendOtp)
auth.post("/forgot-password-verify-otp", verifyOtp)
auth.post("/forgot-password-update-password", updatePassword)
auth.get("/", checkUser)

export default auth;