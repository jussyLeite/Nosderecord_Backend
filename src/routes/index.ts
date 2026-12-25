import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes.js";
import artistRoutes from "../modules/artist/artist.routes.js";
import songRoutes from "../modules/song/song.routes.js";
import demoRoutes from "../modules/demo/demo.routes.js";
import adminDashboardRoutes
  from "../modules/admin/dashboard/admin.dashboard.routes.js";

const router = Router();

router.use("/auth", authRoutes);

router.use("/artists",artistRoutes);

router.use("/songs",songRoutes);

router.use("/admin", adminDashboardRoutes);

router.use("/demo",demoRoutes);

export default router;  