import { Router } from "express";
import showSections from "./add-slots/add-slots.route";
import addEquipments from "./add-equipments/add-equipments.route";
import viewBookings from "./view-bookings/view-bookings.route";
import { validateAdmin } from "../../middlewares/validate"

const admin: Router = Router();
admin.use(validateAdmin)

admin.use("/addSlots", showSections);
admin.use("/addEquipments", addEquipments);
admin.use("/viewBookings", viewBookings);

export default admin;
