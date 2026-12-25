import type {
  Request,
  Response,
} from "express";

import {
  createArtist,
  getAllArtist,
  getArtistProfile,
  getLatestArtists,
}
from "./artist.service.js";
import { success } from "zod";

export async function
createArtistController(
  req: Request,
  res: Response
) {
  try {
    const artist =
      await createArtist(
        req.user!.sub,
        req.body
      );

    return res
      .status(201)
      .json({
        success: true,
        data: artist,
      });

  } catch(error:any) {

    return res
      .status(400)
      .json({
        success:false,
        message:error.message
      });
  }
}

export async function
getAllArtistController(
  req: Request,
  res: Response
) {
  try {

    const artist =
      await getAllArtist();

    return res
      .status(200)
      .json({
        success:true,
        data:artist
      });

  } catch(error:any) {

    return res
      .status(400)
      .json({
        success:false,
        message:error.message
      });
  }
}


export async function getLatestArtistController(
  req: Request,
  res: Response
){
  try 
  {
    const artists = await getLatestArtists();

    return res.status(200).json({
      success: true,
      data: artists
    });

  } catch(error: any)
  {
    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}


export async function
myArtistProfileController(
  req: Request,
  res: Response
) {
  try {

    const artist =
      await getArtistProfile(
        req.user!.sub
      );

    return res
      .status(200)
      .json({
        success:true,
        data:artist
      });

  } catch(error:any) {

    return res
      .status(400)
      .json({
        success:false,
        message:error.message
      });
  }
}