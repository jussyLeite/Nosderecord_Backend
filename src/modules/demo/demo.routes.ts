import { Router } from "express";
import multer from "multer";
import { enviarDemoController, getAllDemo, getDemoById, updateDemoStatusController } from "./demo.controller.js";
import { authenticate } from "../auth/auth.middleware.js";
import { authorize } from "../../middlewares/role.middleware.js";

// Configuração básica do Multer para guardar temporariamente na pasta local "temp/"
const uploadDemo = multer({ dest: "temp/" });

const router = Router();

router.post(
  "/send",
  uploadDemo.single("file"), // 1. O Multer interceta o ficheiro e guarda-o temporariamente
  enviarDemoController    // 2. O teu controlador processa o Cloudinary, Prisma e BD
);

router.get(
  "/all",
  authenticate,
  authorize(
    'ADMIN'
  ),
  getAllDemo,
);

router.get(
  "/:id",
  authenticate,
  authorize(
    "ADMIN"
  ),
   getDemoById,
)

router.patch(
  "/:id/status", // Recomendado incluir o ID na URL
  authenticate,
  authorize("ADMIN"),
  updateDemoStatusController
);

/*
router.get(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  getSongByIdController
);  */

export default router;