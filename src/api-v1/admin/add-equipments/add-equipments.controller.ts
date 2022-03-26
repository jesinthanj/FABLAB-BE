//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export default class AddEquipmentsController {
  public addEquipments = async (req: Request, res: Response): Promise<any> => {
    try {
      const { equipment, price } = req.body;
      const section = await prisma.sections.create({
        data: {
          sectionName: equipment,
          price: Number(price),
        },
      });
      return res.status(200).json({
        message: "Success",
        section,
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
