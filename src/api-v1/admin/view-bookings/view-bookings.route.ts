import { Router } from "express";
import Controller from "./view-bookings.controller";

const bookings: Router = Router();
const controller = new Controller();

bookings.route("/").get(controller.getBookings);

export default bookings;
