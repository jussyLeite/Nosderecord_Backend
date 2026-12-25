-- CreateEnum
CREATE TYPE "DemoStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "DemoSubmission" (
    "id" TEXT NOT NULL,
    "nomeArtistico" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "audioUrl" TEXT NOT NULL,
    "mensagem" TEXT,
    "status" "DemoStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "obs" TEXT NOT NULL,

    CONSTRAINT "DemoSubmission_pkey" PRIMARY KEY ("id")
);
