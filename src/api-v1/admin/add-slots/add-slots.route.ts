import { Router } from "express";
import Controller from "./add-slots.controller";

const showSections: Router = Router();
const controller = new Controller();

// Retrieve all Users
showSections.route("/").get(controller.getSections).post(controller.addSlots);

export default showSections;
