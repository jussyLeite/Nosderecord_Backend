import { prisma } from "../../config/prisma.js";
import { sendSongStatusEmail } from "../email/emailService.js";

export type SongStatus = 'PENDING' | 'PROCESSING' | 'PUBLISHED' | 'REJECTED' | 'DRAFT';

export async function getSongs()
{
    return prisma.song.findMany();
}


export  async function getSongsByStatus(
  status?: String
){
  return prisma.song.findMany({
    where: status ? { status: status as any } : {},
    include: {
      artist: true,
    },
    orderBy: {
      createdAt: "desc"
    }
  });
}

export async function updateSongStatus(songId: string, status: SongStatus) {
  // 1. Atualiza a música no Prisma e inclui os dados do artista (e do User associado)
  const updatedSong = await prisma.song.update({
    where: {
      id: songId,
    },
    data: {
      status,
    },
    include: {
      artist: {
        include: {
          user: true, // Garante que tens a relação entre Artist e User para obter o email
        },
      },
    },
  });

  // 2. Se o artista e o utilizador existirem, envia o e-mail de notificação
  if (updatedSong.artist && updatedSong.artist.user?.email) {
    const artistEmail = updatedSong.artist.user.email;
    const artistName = updatedSong.artist.stageName;
    const songTitle = updatedSong.title;

    // Dispara o e-mail (podes usar await ou deixar assíncrono em background)
    await sendSongStatusEmail(artistEmail, artistName, songTitle, status);
  }

  return updatedSong;
}

/*

export async function createSong(
  artistId: string,
  data: any,
  coverImage?: string,
  audioFile?: string
) {

    if (!audioFile) {
    throw new Error("Audio file is required to create a song");
  }

  return prisma.song.create({
    data: {
      title: data.title,

      description:
        data.description,

      genre: data.genre,

       coverImage: coverImage ?? null, 

      audioFile:
        audioFile!,


      artistId,
    },
  });
}  */

  export async function createSong(
  artistId: string,
  data: any,
  coverImageUrl?: string,
  audioUrl?: string
) {
  if (!audioUrl) {
    throw new Error("Audio URL is required to create a song");
  }

  return prisma.song.create({
    data: {
      title: data.title,
      description: data.description,
      genre: data.genre,
      coverImage: coverImageUrl ?? null, 
      audioFile: audioUrl, // Guarda o URL direto do Cloudinary
      artistId,
    },
  });
}


export async function getSongById(
  songId: string
) {

  const song =
    await prisma.song.findUnique({
      where: {
        id: songId,
      },

      include: {
        artist: true,
      },
    });


  if (!song) {
    throw new Error(
      "Song not found"
    );
  }
  return song;
}


/* =====================================================
   GET SONGS BY ARTIST
===================================================== */

export async function getSongsByArtist(
  artistId: string
) {

  return prisma.song.findMany({

    where: {
      artistId,
    },

    include: {
      artist: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

/* =====================================================
   GET POPULAR SONGS
===================================================== */

export async function getPopularSongs() {

  return prisma.song.findMany({

    where: {
      status: "PUBLISHED",
    },

    include: {
      artist: true,
    },

    orderBy: [
      {
        streams: "desc",
      },
      {
        downloads: "desc",
      },
    ],
  });
}

/* =====================================================
   GET LATEST SONGS
===================================================== */

export async function getLatestSongs() {

  return prisma.song.findMany({

    where: {
      status: "PUBLISHED",
    },

    include: {
      artist: true,
    },

    orderBy: {
      createdAt: "desc",
    },

    take: 20,
  });
}


/* =====================================================
   GET MY SONGS
===================================================== */

export async function getMySongs(
  userId: string
) {

  const artist =
    await prisma.artist.findUnique({
      where: {
        userId,
      },
    });


  if (!artist) {
    throw new Error(
      "Artist profile required"
    );
  }


  return prisma.song.findMany({

    where: {
      artistId: artist.id,
    },

    include: {
      artist: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}



/* =====================================================
   GET LATEST SONGS
===================================================== */


/* =====================================================
   UPDATE SONG
===================================================== */

export async function updateSong(
  songId: string,
  artistId: string,
  data: any
) {

  const song =
    await prisma.song.findUnique({
      where: {
        id: songId,
      },
    });


  if (!song) {
    throw new Error(
      "Song not found"
    );
  }


  if (song.artistId !== artistId) {
    throw new Error(
      "You are not allowed to update this song"
    );
  }


  return prisma.song.update({

    where: {
      id: songId,
    },

    data: {
      ...(data.title !== undefined && {
        title: data.title,
      }),

      ...(data.description !== undefined && {
        description: data.description,
      }),

      ...(data.genre !== undefined && {
        genre: data.genre,
      }),

      ...(data.status !== undefined && {
        status: data.status,
      }),
    },

    include: {
      artist: true,
    },
  });
}


/* =====================================================
   DELETE SONG
===================================================== */

export async function deleteSong(
  songId: string,
  artistId: string
) {

  const song =
    await prisma.song.findUnique({
      where: {
        id: songId,
      },
    });


  if (!song) {
    throw new Error(
      "Song not found"
    );
  }


  if (song.artistId !== artistId) {
    throw new Error(
      "You are not allowed to delete this song"
    );
  }


  return prisma.song.delete({
    where: {
      id: songId,
    },
  });
}


/* =====================================================
   ADD STREAM
===================================================== */

export async function addSongStream(
  songId: string
) {

  const song =
    await prisma.song.update({

      where: {
        id: songId,
      },

      data: {
        streams: {
          increment: 1,
        },
      },

      include: {
        artist: true,
      },
    });


  return song;
}


/* =====================================================
   ADD DOWNLOAD
===================================================== */

export async function addSongDownload(
  songId: string
) {

  const song =
    await prisma.song.update({

      where: {
        id: songId,
      },

      data: {
        downloads: {
          increment: 1,
        },
      },

      include: {
        artist: true,
      },
    });


  return song;
}