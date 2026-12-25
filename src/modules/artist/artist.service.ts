import { prisma } from "../../config/prisma.js";

export async function createArtist(
  userId: string,
  data: any
) {
  const artistExists =
    await prisma.artist.findUnique({
      where: {
        userId,
      },
    });

  if (artistExists) {

    throw new Error(
      "Artist profile already exists"
    );
  }

  return prisma.artist.create({
    data: {
      stageName:
        data.stageName,

      bio:
        data.bio,

      facebook:
        data.facebook,

      instagram:
        data.instagram,

      youtube:
        data.youtube,

      userId,
    },
  });
}


export async function getAllArtist(){

  return prisma.artist.findMany({
    orderBy:{
      createdAt: "desc"
    }
  }
  );
}

export async function getArtistProfile(
  userId: string
) {
  return prisma.artist.findUnique({
    where: {
      userId,
    },

    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
}
/*
export async function getLatestArtists(limit: number = 5) {
  return prisma.artist.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: limit,
    include: {
      user: {
        select: {
          id: true,
          name: true,
          role: false,
          artist: false,
        },
      },
    },
  });
}  */

export async function getLatestArtists(limit: number = 5) {
  return prisma.artist.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: limit,
    select: {
      id: true,
      stageName: true,
      imageUrl: true,
      createdAt: true,
    },
  });
}