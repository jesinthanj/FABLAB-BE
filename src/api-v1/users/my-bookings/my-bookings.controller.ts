//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export default class MyBookingsController {
  public getBookings = async (req: Request, res: Response): Promise<any> => {
    try {
      const uid: any = req.query.uid;
      const slots = await prisma.booking.findMany({
        where: { uid },
        select: {
          bookingId: true,
          slotId: true,
          slots: {
            select: {
              slotId: true,
              fromTime: true,
              toTime: true,
              sectionId: true,
              sections: true,
              isBooked: true,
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

  public deleteBooking = async (req: Request, res: Response): Promise<any> => {
    try {
      const { bookingId } = req.body;
      const deletedSlot = await prisma.booking.delete({
        where: {
          bookingId: bookingId,
        },
      });
      const slotId = deletedSlot.slotId;
      const slot = await prisma.slots.update({
        where: {
          slotId: slotId,
        },
        data: {
          isBooked: false,
        },
      });
      return res.status(200).json({
        message: "Sucess",
        data: deletedSlot,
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
