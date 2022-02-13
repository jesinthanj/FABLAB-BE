//import * as bcrypt from 'bcrypt';
import { Request, Response } from "express";
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

export default class ShowSectionsController {
  public getSections = async (req: Request, res: Response): Promise<any> => {
    try {
      const sections = await prisma.sections.findMany({
        select: {
          sectionId: true,
          sectionName: true,
          price: true,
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
}
