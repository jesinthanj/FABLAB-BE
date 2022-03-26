//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";
import * as moment from "moment";

const prisma = new PrismaClient();

export default class ViewBookingsController {
  public getBookings = async (req: Request, res: Response): Promise<any> => {
    try {
      let today = new Date();
      let formattedDate = moment(today).format("YYYY-MM-DD");
      const slots = await prisma.booking.findMany({
        where: {
          slots: {
            date: formattedDate,
          },
        },
        select: {
          bookingId: true,
          uid: true,
          slotId: true,
          slots: {
            select: {
              slotId: true,
              date: true,
              fromTime: true,
              toTime: true,
              isBooked: true,
              sectionId: true,
              sections: {
                select: {
                  sectionId: true,
                  sectionName: true,
                  price: true,
                },
              },
            },
          },
          users: {
            select: {
              name: true,
              registerNumber: true,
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
          uid: slot.uid,
          slotId: slot.slotId,
          slots: {
            slotId: slot.slots.slotId,
            fromTime: fromTime,
            toTime: toTime,
            date: date,
            sectionId: slot.slots.sectionId,
            isBooked: slot.slots.isBooked,
            sections: {
              sectionId: slot.slots.sections.sectionId,
              sectionName: slot.slots.sections.sectionName,
              price: slot.slots.sections.price,
            },
          },
          users: {
            name: slot.users.name,
            registerNumber: slot.users.registerNumber,
          },
        };
      });
      return res.status(200).json({
        message: "Success",
        data: correctedFormatSlots,
      });
    } catch (e) {
      console.error(e);
      res.status(500).send({
        success: false,
        message: e.toString(),
      });
    }
  };

  public getBookingById = async (req: Request, res: Response): Promise<any> => {
    try {
      const { sectionId, date } = req.body;
      let formattedDate = moment(date).format("YYYY-MM-DD");
      const slots = await prisma.sections.findMany({
        where: {
          sectionId: sectionId,
        },
        select: {
          sectionName: true,
          price: true,
          slots: {
            where: {
              date: formattedDate,
              isBooked: true,
            },
            select: {
              slotId: true,
              date: true,
              fromTime: true,
              toTime: true,
              booking: {
                select: {
                  bookingId: true,
                  users: {
                    select: {
                      name: true,
                      registerNumber: true,
                    },
                  },
                },
              },
            },
          },
        },
      });

      const correctedFormatSlots = slots.map((slot) => {
        let date = moment(slot.slots[0].date).format("DD-MM-YYYY");
        let fromTime = moment(slot.slots[0].fromTime).format("hh:mm a");
        let toTime = moment(slot.slots[0].toTime).format("hh:mm a");
        return {
          sectionName: slot.sectionName,
          price: slot.price,
          slots: {
            slotId: slot.slots[0].slotId,
            fromTime: fromTime,
            toTime: toTime,
            date: date,
            booking: {
              bookingId: slot.slots[0].booking[0].bookingId,
              users: {
                name: slot.slots[0].booking[0].users.name,
                registerNumber: slot.slots[0].booking[0].users.registerNumber,
              },
            },
          },
        };
      });

      return res.status(200).json({
        message: "Success",
        data: correctedFormatSlots,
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
