import { Router } from "express";
import Controller from "./my-bookings.controller";

const slots: Router = Router();
const controller = new Controller();

// Retrieve all Users
slots.route("/").get(controller.getBookings).delete(controller.deleteBooking);

export default slots;
