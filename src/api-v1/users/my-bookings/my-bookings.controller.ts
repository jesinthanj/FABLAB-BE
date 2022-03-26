//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";
import * as moment from "moment";

const prisma = new PrismaClient();

export default class MyBookingsController {
  public getBookings = async (req: Request, res: Response): Promise<any> => {
    try {
      const uid: any = res.locals.user.uid;
      const slots = await prisma.booking.findMany({
        where: { uid },
        select: {
          bookingId: true,
          slotId: true,
          slots: {
            select: {
              slotId: true,
              date: true,
              fromTime: true,
              toTime: true,
              sectionId: true,
              sections: true,
              isBooked: true,
            },
          },
        },
      });
      const correctedFormatSlots = slots.map((slot) => {
        let date = moment(slot.slots.date).format("DD-MM-YYYY");
        let fromTime = moment(slot.slots.fromTime).format("hh:mm a");
        let toTime = moment(slot.slots.toTime).format("hh:mm a");
        return {
          bookingId: slot.bookingId,
          slotId: slot.slotId,
          slots: {
            slotId: slot.slots.slotId,
            fromTime: fromTime,
            toTime: toTime,
            date: date,
            sectionId: slot.slots.sectionId,
            sections: {
              sectionId: slot.slots.sections.sectionId,
              sectionName: slot.slots.sections.sectionName,
              price: slot.slots.sections.price,
            },
            isBooked: slot.slots.isBooked,
          },
        };
      });
      return res.status(200).json({
        message: "Success",
        slots: correctedFormatSlots,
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
      const slots = await prisma.slots.update({
        where: {
          slotId: slotId,
        },
        data: {
          isBooked: false,
        },
      });
      return res.status(200).json({
        message: "Success",
        data: deletedSlot,
        slot: slots,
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
