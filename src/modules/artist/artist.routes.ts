import { Router }
from "express";

import {
  createArtistController,
  getAllArtistController,
  getLatestArtistController,
  myArtistProfileController
}
from "./artist.controller.js";

import {
  authenticate
}
from "../auth/auth.middleware.js";

const router = Router();

router.post(
  "/",
  authenticate,
  createArtistController
);

router.get(
  "/me",
  authenticate,
  myArtistProfileController
);

router.get(
  "/all",
  authenticate,
  getAllArtistController
);

router.get(
  "/latest",
  getLatestArtistController
);

export default router;