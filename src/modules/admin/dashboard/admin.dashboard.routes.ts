import { Router } from "express";
import { getAdminDashboardController } from "./admin.dashboard.controller.js";
import { authenticate } from "../../auth/auth.middleware.js";
import { authorize } from "../../../middlewares/role.middleware.js";

const router = Router();

router.get(
  "/dashboard",
  authenticate,
  authorize("ADMIN"),
  getAdminDashboardController
);

export default router;