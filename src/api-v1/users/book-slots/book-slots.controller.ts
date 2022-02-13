//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export default class SlotsController {
  public getSlots = async (req: Request, res: Response): Promise<any> => {
    try {
      const { sectionId } = req.body;
      const slots = await prisma.sections.findFirst({
        where: { sectionId },
        select: {
          sectionId: true,
          sectionName: true,
          slots: {
            where: { isBooked: false },
            select: {
              slotId: true,
              date: true,
              fromTime: true,
              toTime: true,
            },
          },
        },
      });
      return res.status(200).json({
        message: "Sucess",
        slots,
      });
    } catch (e) {
      console.error(e);
      res.status(500).send({
        success: false,
        message: e.toString(),
      });
    }
  };

  public bookSlots = async (req: Request, res: Response): Promise<any> => {
    try {
      const { slotId, uid } = req.body;
      const slot = await prisma.slots.update({
        where: { slotId },
        data: { isBooked: true },
      });
      const bookDetails = await prisma.booking.create({
        data: {
          slotId,
          uid,
        },
      });
      return res.status(200).json({
        message: "Sucess",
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
