import { Router } from "express";
import Controller from "./main-page.controller";

const showSections: Router = Router();
const controller = new Controller();

// Retrieve all Users
showSections.get("/", controller.getSections);

export default showSections;
