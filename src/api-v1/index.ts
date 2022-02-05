import { Router } from "express";

import users from "./users/users.route";
import showSections from "./showSections/showSections.route";
import bookSlots from "./bookSlots/bookSlots.route";

const router: Router = Router();

router.use("/users", users);
router.use("/showSections", showSections);
router.use("/bookSlots", bookSlots);
// router.use("/projects", projects);

export default router;
