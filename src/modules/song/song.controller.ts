import { prisma } from "../../config/prisma.js";
import { PrismaClient, SongStatus } from "@prisma/client";
import type { Request, Response } from "express";
import { createSong, getSongs,
  getSongById,
  getSongsByArtist,
  getPopularSongs,
  getLatestSongs,
  getMySongs,
  updateSong,
  deleteSong,
  addSongStream,
  addSongDownload,
  getSongsByStatus,
  updateSongStatus, } from "./song.service.js";
import type { UploadedFiles } from "../../types/multer.js";
import { success } from "zod";
import { uploadFileToCloudinary } from "../../utils/upload.service.js";

function getParamId(req: Request): string {
  const { id } = req.params;

  if (typeof id !== "string" || !id) {
    throw new Error("Invalid song ID");
  }

  return id;
}

export async function createSongController(
  req: Request,
  res: Response
) {
  try {
    const artist = await prisma.artist.findUnique({
      where: {
        userId: req.user!.sub,
      },
    });

    if (!artist) {
      return res.status(403).json({
        message: "Artist profile required",
      });
    }

    const files = req.files as UploadedFiles;

    const song = await createSong(
      artist.id,
      req.body,
      files.cover?.[0]?.filename,
      files.audio?.[0]?.filename
    );

    return res.status(201).json({
      success: true,
      data: song,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getSongByIdController(
  req: Request,
  res: Response
) {

  try {

    const songId = getParamId(req);
    const song =
      await getSongById(
        songId
      );


    return res.status(200).json({
      success: true,
      data: song,
    });

  } catch (error: any) {

    return res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}

export async function getAllSongsByStatusController(
  req: Request,
  res: Response
) {
  try {
    // 1. Extrai o parâmetro 'status' da query string (ex: /songs/all?status=PENDING)
    const { status } = req.query;

    // 2. Chama a função do serviço
    const songs = await getSongsByStatus(status as string | undefined);

    // 3. Devolve a resposta no formato padrão do backend
    return res.status(200).json({
      success: true,
      data: songs,
    });
  } catch (error) {
    console.error("Erro no getAllSongsByStatusController:", error);

    return res.status(500).json({
      success: false,
      message: "Erro interno ao procurar as músicas por estado.",
    });
  }
}

export async function getAllSongs(
    req: Request,
    resp: Response
)
{
    try {

        const songs = await getSongs();

        return resp.status(200).json({
            success: true,
            message: "Songs fetched successfully",
            data: songs
        });

    } catch (error: any){
        return resp.status(400)
        .json({
            success: false,
            message: error.message,
        });
    }
}

export async function getSongsByArtistController(
  req: Request,
  res: Response
) {

  try {

    const artistId = getParamId(req);
    const songs =
      await getSongsByArtist(
        artistId
      );


    return res.status(200).json({
      success: true,
      data: songs,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}

export async function getPopularSongsController(
  req: Request,
  res: Response
) {

  try {

    const songs =
      await getPopularSongs();


    return res.status(200).json({
      success: true,
      data: songs,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}

export async function getLatestSongsController(
  req: Request,
  res: Response
) {

  try {

    const songs =
      await getLatestSongs();

    return res.status(200).json({
      success: true,
      data: songs,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}

export async function getMySongsController(
  req: Request,
  res: Response
) {

  try {

    const songs =
      await getMySongs(
        req.user!.sub
      );


    return res.status(200).json({
      success: true,
      data: songs,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}

export async function updateSongController(
  req: Request,
  res: Response
) {

  try {

    const artist =
      await prisma.artist.findUnique({
        where: {
          userId: req.user!.sub,
        },
      });


    if (!artist) {

      return res.status(403).json({
        success: false,
        message: "Artist profile required",
      });

    }

    const songId = getParamId(req);
    const song =
      await updateSong(
        songId,
        artist.id,
        req.body
      );


    return res.status(200).json({
      success: true,
      message: "Song updated successfully",
      data: song,
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}

export async function deleteSongController(
  req: Request,
  res: Response
) {

  try {

    const artist =
      await prisma.artist.findUnique({
        where: {
          userId: req.user!.sub,
        },
      });


    if (!artist) {

      return res.status(403).json({
        success: false,
        message: "Artist profile required",
      });

    }

    const songId = getParamId(req);
    await deleteSong(
      songId,
      artist.id
    );


    return res.status(200).json({
      success: true,
      message: "Song deleted successfully",
    });

  } catch (error: any) {

    return res.status(400).json({
      success: false,
      message: error.message,
    });

  }
}

export async function streamSongController(
  req: Request,
  res: Response
) {

  try {

    const songId = getParamId(req);
    const song =
      await addSongStream(
        songId
      );


    return res.status(200).json({
      success: true,
      message: "Stream registered successfully",
      data: {
        id: song.id,
        streams: song.streams,
      },
    });

  } catch (error: any) {

    return res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}

export async function downloadSongController(
  req: Request,
  res: Response
) {

  try {

    const songId = getParamId(req);
    const song =
      await addSongDownload(
        songId
      );


    return res.status(200).json({
      success: true,
      message: "Download registered successfully",
      data: {
        id: song.id,
        downloads: song.downloads,
      },
    });

  } catch (error: any) {

    return res.status(404).json({
      success: false,
      message: error.message,
    });

  }
}

/**
 * PATCH /songs/:id/status
 * Controlador responsável por atualizar o estado de uma música
 * e disparar a notificação por e-mail ao artista.
 */


export async function updateSongStatusController(
  req: Request,
  res: Response
) {
  try {
    // Força o ID a ser string caso venha como array do Express
    const id = String(req.params.id); 
    const { status } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "O ID da música é obrigatório.",
      });
    }

    // Agora o Object.values(SongStatus) funciona perfeitamente em runtime
    if (!status || !Object.values(SongStatus).includes(status as SongStatus)) {
      return res.status(400).json({
        success: false,
        message: `Estado inválido. Valores aceites: ${Object.values(SongStatus).join(", ")}`,
      });
    }

    const updatedSong = await updateSongStatus(id, status as SongStatus);

    return res.status(200).json({
      success: true,
      message: `Estado da música atualizado para ${status} com sucesso.`,
      data: updatedSong,
    });
  } catch (error: any) {
    console.error("Erro no updateSongStatusController:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Música não encontrada.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Erro interno ao atualizar o estado da música.",
    });
  }
}




/*  
GET /api/songs

GET /api/songs/:id

GET /api/artists/:id/songs

GET /api/songs/popular

GET /api/songs/latest

GET /api/songs/my-songs

PUT /api/songs/:id

DELETE /api/songs/:id

POST /api/songs/:id/stream

POST /api/songs/:id/download

Esses dois endpoints incrementam:

streams
downloads

*/