import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default class AddSlotsController {
  public getSections = async (req: Request, res: Response): Promise<any> => {
    try {
      const sections = await prisma.sections.findMany({
        select: {
          sectionId: true,
          sectionName: true,
        },
      });
      return res.status(200).json({
        message: "Sucess",
        sections,
      });
    } catch (e) {
      console.error(e);
      res.status(500).send({
        success: false,
        message: e.toString(),
      });
    }
  };

  public addSlots = async (req: Request, res: Response): Promise<any> => {
    try {
      const { sectionId, date, startTime, endTime } = req.body;
      const formatedDate = new Date(date).toISOString().slice(0, 10);
      const fromTime = new Date(startTime);
      const toTime = new Date(endTime);

      const getFromTime =
        fromTime.getHours() +
        ":" +
        fromTime.getMinutes() +
        ":" +
        fromTime.getSeconds();
      const getToTime =
        toTime.getHours() +
        ":" +
        toTime.getMinutes() +
        ":" +
        toTime.getSeconds();

      const formatedFromTime = new Date(formatedDate + " " + getFromTime);
      const formatedToTime = new Date(formatedDate + " " + getToTime);

      const slots = await prisma.slots.create({
        data: {
          sectionId,
          date: formatedDate,
          fromTime: formatedFromTime,
          toTime: formatedToTime,
        },
      });
      return res.status(200).json({
        message: "Success",
        data: slots,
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
