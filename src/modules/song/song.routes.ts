import { Router } from "express";
import { authorize } from "../../middlewares/role.middleware.js";
import { authenticate } from "../auth/auth.middleware.js";
import { createSongController, deleteSongController, downloadSongController, getAllSongs, getAllSongsByStatusController, getLatestSongsController, getMySongsController, getPopularSongsController, getSongByIdController, getSongsByArtistController, streamSongController, updateSongController, updateSongStatusController } from "./song.controller.js";
import { upload } from "../../config/multer.js";
import multer from "multer";

// Configuração básica do Multer para guardar temporariamente na pasta local "temp/"
const uploadDemo = multer({ dest: "temp/" });

const router = Router();

router.post(
  "/",
  authenticate,
  authorize(
    "ARTIST",
    "ADMIN"
  ),
  
  upload.fields([
    {
      name: "cover",
      maxCount: 1,
    },
    {
      name: "audio",
      maxCount: 1,
    },
  ]),
  createSongController
);

router.get("/all/status", 
  getAllSongsByStatusController,
   authenticate,
  authorize(
    "ADMIN"
  )
);

router.patch(
  "/:id/status", // Recomendado incluir o ID na URL
  authenticate,
  authorize("ADMIN"),
  updateSongStatusController
);

router.get(
  "/all",
  authenticate,
  authorize(
    "ARTIST",
    "ADMIN"
  ),
 getAllSongs
);


router.get(
  "/my-songs",
  authenticate,
  authorize("ARTIST"),
  getMySongsController
);


router.get(
  "/popular",
  getPopularSongsController
);

router.get(
  "/latest",
  getLatestSongsController
);

router.get(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  getSongByIdController
);

router.get(
  "/artists/:id/songs",
  authenticate,
  authorize("ADMIN"),
  getSongsByArtistController
);


router.put(
  "/:id",
  authenticate,
  authorize("ARTIST"),
  updateSongController
);

router.delete(
  "/:id",
  authenticate,
  authorize("ARTIST"),
  deleteSongController
);

router.post(
  "/:id/stream",
  authenticate,
  streamSongController
);

router.post(
  "/:id/download",
  authenticate,
  downloadSongController
);



export default router;