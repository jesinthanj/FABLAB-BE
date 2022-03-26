import { Router } from "express"
import { register, login, verifyUser, sendOtp, verifyOtp, updatePassword, checkUser } from "./auth.controller"
import { validateUser } from "../../middlewares/validate"

const auth: Router = Router()


auth.get("/", validateUser, checkUser)
auth.post("/register", register)
auth.post("/login", login)
auth.post("/verify-user", verifyUser)
auth.post("/forgot-password-otp", sendOtp)
auth.post("/forgot-password-verify-otp", verifyOtp)
auth.post("/forgot-password-update-password", updatePassword)

export default auth;