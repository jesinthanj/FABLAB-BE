import { Router } from "express";
import showSections from "./main-page/main-page.route";

const admin: Router = Router();

admin.use("/showSections", showSections);

export default admin;
