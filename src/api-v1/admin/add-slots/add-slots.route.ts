import { Router } from "express";
import Controller from "./add-slots.controller";

const showSections: Router = Router();
const controller = new Controller();

// Retrieve all Users
showSections.get("/", controller.getSections);

export default showSections;
