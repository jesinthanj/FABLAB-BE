import { Request, Response, NextFunction } from "express"
import { verify } from "jsonwebtoken"
import * as dotenv from "dotenv";
dotenv.config();

let jwtSecret = process.env.JWT_AUTH_SECRET;

export const validateUser = async (req: Request, res: Response, next: NextFunction) => {
    let token = req.headers.authorization?.split(" ")[1]

    if (token && jwtSecret) {
        verify(token, jwtSecret, (err, decoded: any) => {
            if (err) {
                res.json({
                    success: false,
                    message: "Invalid token"
                })
            } else {
                res.locals.user = decoded.payload
                next()
            }
        })
    } else {
        res.json({
            success: false,
            message: "Please provide token"
        })
    }
}

export const validateAdmin = async (req: Request, res: Response, next: NextFunction) => {
    let token = req.headers.authorization?.split(" ")[1]

    if (token && jwtSecret) {
        verify(token, jwtSecret, (err, decoded: any) => {
            if (err) {
                res.json({
                    success: false,
                    message: "Invalid token"
                })
            } else {
                if (decoded.payload.isAdmin) {
                    res.locals.user = decoded.payload
                    next()
                } else {
                    res.json({
                        success: false,
                        message: "You are not authorized to perform this action"
                    })
                }
            }
        })
    } else {
        res.json({
            success: false,
            message: "Please provide token"
        })
    }
}