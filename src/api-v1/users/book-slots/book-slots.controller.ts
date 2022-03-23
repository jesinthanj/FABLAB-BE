import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default class SlotsController {
  public getSlots = async (req: Request, res: Response): Promise<any> => {
    try {
      const { sectionId } = req.body;
      const slots = await prisma.slots.findFirst({
        where: { sectionId, isBooked: false },
        select: {
          date: true,
        },
        distinct: ["date"],
      });
      return res.status(200).json({
        message: "Success",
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

  public getTime = async (req: Request, res: Response): Promise<any> => {
    try {
      const { date } = req.body;
      const slots = await prisma.slots.findFirst({
        where: { date },
        select: {
          fromTime: true,
          toTime: true,
        },
      });
      return res.status(200).json({
        message: "Success",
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
        message: "Success",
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
