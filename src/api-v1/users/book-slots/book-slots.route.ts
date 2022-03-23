import { Router } from "express";
import Controller from "./book-slots.controller";

const slots: Router = Router();
const controller = new Controller();

// Retrieve all Users
slots.route("/").get(controller.getSlots).post(controller.bookSlots);
slots.route("/getTime").get(controller.getTime);

export default slots;
