import { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { hash, compare } from "bcrypt";
import { accessToken } from "../../helpers/signJWT";
import { generateOTP } from "../../helpers/randomOtp";
import { sendMail } from "../../helpers/sendMail";
import * as dotenv from "dotenv";
import { error } from "console";
dotenv.config();


let prisma = new PrismaClient();
let jwtToken = process.env.JWT_AUTH_SECRET;

if(!jwtToken){
  throw error;
}

export const register = async (req: Request, res: Response): Promise<void> => {
  const {
    email,
    name,
    password,
    collegeName,
    companyAddress,
    companyWebsite,
    companyName,
    contact,
    department,
    designation,
    registerNumber,
    batch,
  } = req.body;
  if (email && name && password) {
    let user = await prisma.users.findFirst({
      where: {
        email,
      },
    });
    if (user) {
      res.json({
        status: false,
        message: "Email already exists",
      });
    } else {
      try {
        let hashedPassword = await hash(password, 10);
        try {
          const isInternal = email.includes("@licet.ac.in");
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
              batch,
              isInternal: isInternal,
            },
          });
          res.json({
            status: true,
            message: "User created successfully",
            data: user,
          });
        } catch (err) {
          res.json({
            status: false,
            message: "Error while creating user",
          });
        }
      } catch (err) {
        res.json({
          status: false,
          message: "Error while hashing password",
        });
      }
    }
  } else {
    res.json({
      status: false,
      message: "Please provide all the required fields",
    });
  }
};

export const verifyUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { email, otp } = req.body;
  if (otp) {
    try {
      sendMail(email, `Your OTP is ${otp}`);
    } catch (err) {
      res.json({
        status: false,
        message: "Error while comparing password",
      });
    }
  } else {
    res.json({
      status: false,
      message: "Please provide all the required fields",
    });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  if (email && password) {
    const user = await prisma.users.findFirst({
      where: {
        email,
      },
    });
    if (user) {
      try {
        let isMatch = await compare(password, user.password);
        if (isMatch) {
          let payload = {
            uid: user.uid,
            email: user.email,
            isAdmin: user.isAdmin,
          };
          let token = accessToken(payload, jwtToken);
          res.json({
            status: true,
            isAdmin: user.isAdmin,
            token,
          });
        } else {
          res.json({
            status: false,
            message: "Invalid password",
          });
        }
      } catch (err) {
        console.log(err.message);
        res.json({
          status: false,
          message: "Error while comparing password",
        });
      }
    } else {
      res.json({
        status: false,
        message: "User not found",
      });
    }
  } else {
    res.json({
      status: false,
      message: "Please provide all the required fields",
    });
  }
};

export const checkUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.json({
      success: true,
      user: res.locals.user,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.toString(),
    });
  }
};

export const sendOtp = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;
  if (email) {
    const user = await prisma.users.findFirst({
      where: {
        email,
      },
    });
    if (user) {
      try {
        const otp = generateOTP();
        await prisma.users.updateMany({
          where: {
            email,
          },
          data: {
            passwordOtp: otp,
          },
        });
        sendMail(email, `Your OTP is ${otp}`);
        res.json({
          status: true,
          message: "OTP sent successfully",
        });
      } catch (err) {
        res.json({
          status: false,
          message: "Error while sending OTP",
        });
      }
    } else {
      res.json({
        status: false,
        message: "User not found",
      });
    }
  } else {
    res.json({
      status: false,
      message: "kindly provide email",
    });
  }
};

export const verifyOtp = async (req: Request, res: Response): Promise<void> => {
  const { email, otp } = req.body;
  if (email) {
    const user = await prisma.users.findFirst({
      where: {
        email,
      },
    });
    if (user) {
      try {
        const passwordOtp = await prisma.users.findFirst({
          where: {
            email,
          },
          select: {
            passwordOtp: true,
          },
        });
        if (passwordOtp?.passwordOtp === otp) {
          res.json({
            status: true,
            message: "OTP verified successfully",
          });
        } else {
          res.json({
            status: false,
            message: "Invalid OTP",
          });
        }
      } catch (err) {
        res.json({
          status: false,
          message: "Error while verifying OTP",
        });
      }
    } else {
      res.json({
        status: false,
        message: "User not found",
      });
    }
  } else {
    res.json({
      status: false,
      message: "Please provide all the required fields",
    });
  }
};

export const updatePassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { email, password } = req.body;
  if (email && password) {
    const user = await prisma.users.findFirst({
      where: {
        email,
      },
    });
    if (user) {
      try {
        let hashedPassword = await hash(password, 10);
        try {
          const user = await prisma.users.updateMany({
            where: {
              email,
            },
            data: {
              password: hashedPassword,
              passwordOtp: null,
            },
          });
          res.json({
            status: true,
            message: "Password updated successfully",
          });
        } catch (err) {
          res.json({
            status: false,
            message: "Error while updating password",
          });
        }
      } catch (err) {
        res.json({
          status: false,
          message: "Error while hashing password",
        });
      }
    } else {
      res.json({
        status: false,
        message: "User not found",
      });
    }
  } else {
    res.json({
      status: false,
      message: "Please provide all the required fields",
    });
  }
};
