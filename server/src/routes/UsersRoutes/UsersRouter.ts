import { Router } from "express";
import { httpRegister, httpLogin, httpLogout } from "./UsersController.js";

const router = Router();

router.post("/register", httpRegister);
router.post("/login", httpLogin);
router.post("/logout", httpLogout);
export default router;
