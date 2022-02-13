import { Router } from "express";
import showSections from "./add-slots/add-slots.route";

const admin: Router = Router();

admin.use("/showSections", showSections);

export default admin;
