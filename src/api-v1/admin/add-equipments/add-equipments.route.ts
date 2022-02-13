import { Router } from "express";
import Controller from "./add-equipments.controller";

const addEquipments: Router = Router();
const controller = new Controller();

// Retrieve all Users
addEquipments.route("/").post(controller.addEquipments);

export default addEquipments;
