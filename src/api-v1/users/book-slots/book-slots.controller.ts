import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import * as moment from "moment";

const prisma = new PrismaClient();

export default class SlotsController {
  public getSlots = async (req: Request, res: Response): Promise<any> => {
    try {
      const { sectionId }: any = req.query.sectionId;
      console.log(Number(sectionId));
      let slots = await prisma.slots.findMany({
        where: { sectionId, isBooked: false },
        select: {
          slotId: true,
          date: true,
          fromTime: true,
          toTime: true,
        },
      });

      let correctedTimings = slots.map((slot) => {
        let fromTime = moment(slot.fromTime).format("hh:mm a");
        let toTime = moment(slot.toTime).format("hh:mm a");
        return {
          ...slot,
          fromTime,
          toTime,
        };
      });
      return res.status(200).json({
        message: "Success",
        slots: correctedTimings,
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
      const { slotId } = req.body;
      const uid = "cl13nm52g0004sce56ecoyh87";
      const slot = await prisma.slots.update({
        where: { slotId },
        data: { isBooked: true },
      });
      const bookDetails = await prisma.booking.create({
        data: {
          slotId,
          uid: uid,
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
