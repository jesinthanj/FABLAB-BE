import { Router } from "express";
import showSections from "./show-sections/show-sections.route";
import bookSlots from "./book-slots/book-slots.route";
import myBookings from "./my-bookings/my-bookings.route";
import { validateUser } from "../../middlewares/validate"

const users: Router = Router();
users.use(validateUser)

// Retrieve all Users
users.use("/showSections", showSections);
users.use("/bookSlots", bookSlots);
users.use("/myBookings", myBookings);

export default users;
