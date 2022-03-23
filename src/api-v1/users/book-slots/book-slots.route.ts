import { Router } from "express";
import Controller from "./book-slots.controller";

const slots: Router = Router();
const controller = new Controller();

// Retrieve all Users
slots.route("/").get(controller.getSlots).post(controller.bookSlots);

export default slots;
