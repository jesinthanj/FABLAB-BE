//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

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
      const fromDateTime = date + " " + startTime;
      const toDateTime = date + " " + endTime;
      const fromTime = new Date(fromDateTime);
      const toTime = new Date(toDateTime);
      const slots = await prisma.slots.create({
        data: {
          sectionId,
          date,
          fromTime,
          toTime,
        },
      });
      // const formatdDate = new Date(slots.fromTime);
      // console.log(
      //   formatdDate.getFullYear +
      //     "-" +
      //     formatdDate.getMonth +
      //     "-" +
      //     formatdDate.getDate +
      //     " " +
      //     formatdDate.getHours +
      //     ":" +
      //     formatdDate.getMinutes
      // );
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
}
