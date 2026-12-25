import { Router } from "express";
import { registerController, findAllUsers } from "../modules/auth/auth.controller.js";
import { loginController } from "../modules/auth/auth.controller.js";
import { authenticate } from "../modules/auth/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = Router();
/*
router.post("/register", registerController);

router.get("/users", 
    authenticate,
    authorize("ADMIN"),
    findAllUsers);  

router.post("/login",loginController);
*/


export default router;