import { prisma } from "../../../config/prisma.js";

export interface AdminDashboardStatistics {
  users: number;
  artists: number;
  songs: number;
  submissions: number;
  streams: number;
  downloads: number;
  //likes: number;
}

export async function getAdminDashboardStatistics(): Promise<AdminDashboardStatistics> {

  const [
    users,
    artists,
    songs,
    submissions,
    songMetrics,
   // likes,
  ] = await Promise.all([

    // ==============================
    // UTILIZADORES
    // ==============================
    prisma.user.count(),

    // ==============================
    // ARTISTAS
    // ==============================

    prisma.artist.count(),

    // ==============================
    // MÚSICAS
    // ==============================

    prisma.song.count(),

    // ==============================
    // SUBMISSÕES
    // ==============================

    prisma.song.count({
      where: {
        status: "PENDING",
      },
    }),


    // ==============================
    // STREAMS + DOWNLOADS
    // ==============================

    prisma.song.aggregate({
      _sum: {
        streams: true,
        downloads: true,
      },
    }),


    // ==============================
    // LIKES
    // ==============================

    /*prisma.song.aggregate({
        _sum: {
            likes: 
        }
    }),  */

  ]);

  return {
    users,
    artists,
    songs,
    submissions,
    streams:
      songMetrics._sum.streams ?? 0,
    downloads:
      songMetrics._sum.downloads ?? 0
   // ,likes,
  };
}