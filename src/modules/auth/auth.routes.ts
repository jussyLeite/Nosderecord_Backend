import { Router } from "express";
import { findAllUsers, loginController, registerController } from "./auth.controller.js";
import { authorize } from "../../middlewares/role.middleware.js";
import { authenticate } from "./auth.middleware.js";

const router = Router();

router.post("/register", registerController);

router.post(
  "/login",
  loginController
);

router.get(
  "/users",
  authenticate,
  authorize("ADMIN"),
  findAllUsers
);  

/*
router.post(
  "/songs",
  authenticate,
  authorize(
    "ADMIN",
    "SINGER"
  ),
  createSong
);
*/
/*
router.get(
  "/profile",
  authenticate,
  getProfile
);
*/
export default router;