import Router from "express";
const router = Router();
import { getDashbordStats } from "../Controllers/dashboard.controller.js"
import { register, login, logOut } from "../Controllers/user.controller.js";
import {
    TaskAdd,
    TaskGetAll,
    TaskGet,
    TaskUpdate,
    TaskDelete,
} from "../Controllers/task.controller.js";
import { protect } from "../Middelawere/user.middelwere.js";

router.post("/register", register);
router.post("/login", login);
router.post("/logOut", logOut);
router.get("/dashboard", protect, getDashbordStats);

router.post("/TaskAdd", protect, TaskAdd);
router.get("/TaskGet", protect, TaskGetAll);
router.get("/TaskGet/:id", protect, TaskGet);
router.put("/TaskUpdate/:id", protect, TaskUpdate);
router.delete("/TaskDelete/:id", protect, TaskDelete);

export { router };
