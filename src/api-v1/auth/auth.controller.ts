import { Request, Response } from "express"
import { PrismaClient } from '@prisma/client'
import { hash, compare } from "bcrypt";
import { accessToken } from "../../helpers/signJWT"
// import { verifyToken } from "../../helpers/verifyToken"

let prisma = new PrismaClient()

export const register = async (req: Request, res: Response): Promise<void> => {
    const { email, name, password, collegeName, companyAddress, companyWebsite, companyName, contact, department, designation, registerNumber, year } = req.body
    if (email && name && password) {
        let user = await prisma.users.findFirst({
            where: {
                email
            }
        })
        if (user) {
            res.json({
                status: false,
                message: "Email already exists"
            })
        } else {
            try {
                let hashedPassword = await hash(password, 10)
                try {
                    const isInternal = email.includes("@licet.ac.in")
                    const user = await prisma.users.create({
                        data: {
                            email,
                            name,
                            password: hashedPassword,
                            collegeName,
                            companyName,
                            companyAddress,
                            companyWebsite,
                            contact,
                            department,
                            designation,
                            registerNumber,
                            year,
                            isInternal: isInternal

                        }
                    })
                    res.json({
                        status: true,
                        message: "User created successfully",
                        data: user
                    })
                } catch (err) {
                    res.json({
                        status: false,
                        message: "Error while creating user"
                    })
                }
            } catch (err) {
                res.json({
                    status: false,
                    message: "Error while hashing password"
                })
            }
        }
    }
    else {
        res.json({
            status: false,
            message: "Please provide all the required fields"
        })
    }
}

export const login = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body
    if (email && password) {
        const user = await prisma.users.findFirst({
            where: {
                email
            }
        })
        if (user) {
            try {
                let isMatch = await compare(password, user.password)
                if (isMatch) {
                    let payload = { uid: user.uid, email: user.email, username: user.name }
                    let token = accessToken(payload, process.env.JWT_SECRET || "secret")
                    res.json({
                        status: true,
                        token,
                    })
                } else {
                    res.json({
                        status: false,
                        message: "Invalid password"
                    })
                }
            }
            catch (err) {
                res.json({
                    status: false,
                    message: "Error while comparing password"
                })
            }
        } else {
            res.json({
                status: false,
                message: "User not found"
            })
        }
    } else {
        res.json({
            status: false,
            message: "Please provide all the required fields"
        })
    }
}