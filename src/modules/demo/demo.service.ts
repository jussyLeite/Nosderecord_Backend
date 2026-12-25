import type { DemoStatus } from "@prisma/client";
import { prisma } from "../../config/prisma.js";
import { sendSongStatusEmail } from "../email/emailService.js";



interface PaginationOptions {
  page?: number;
  limit?: number;
}

export async function getAllDemos(options: PaginationOptions = {}) {
  // Define os valores padrão caso não sejam passados
  const page = Math.max(1, Number(options.page) || 1);
  const limit = Math.max(1, Math.min(100, Number(options.limit) || 10)); // Limite máximo de 100 por página
  const skip = (page - 1) * limit;

  // Executa a contagem total e a busca paginada em paralelo
  const [totalItems, demos] = await prisma.$transaction([
    prisma.demoSubmission.count(),
    prisma.demoSubmission.findMany({
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc", // Ordena por mais recente
      },
    }),
  ]);

  const totalPages = Math.ceil(totalItems / limit);

  return {
    demos,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export async function getById(
  id: string
) {

  const demo = await prisma.demoSubmission.findUnique({
    where: {
      id: id
    }
  });

  if (!demo){
    throw new Error(
      "Demo no found"
    );
  }
  return demo;

}

export async function updateDemoStatus(songId: string, status: DemoStatus, obs: string) {

  return await prisma.demoSubmission.update({
    where: {
      id: songId,
    },
    data: {
      status,
      obs: obs || "",
    },  
  });

}