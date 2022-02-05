//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export default class UserController {
  public getUser = async (req: Request, res: Response): Promise<any> => {
    try {
      const { uid } = req.body;
      const user = await prisma.users.findFirst({
        where: { uid },
        // select: {
        //   uid: true,
        //   name: true,
        //   booking: {
        //     select: {
        //       slotId: true,
        //       slots: true,
        //     },
        //   },
        // },
      });
      return res.status(200).json({
        message: "Sucess",
        user,
      });
    } catch (e) {
      console.error(e);
      res.status(500).send({
        success: false,
        message: e.toString(),
      });
    }
  };
}
