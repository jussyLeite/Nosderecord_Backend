-- CreateEnum
CREATE TYPE "MusicGenre" AS ENUM ('AFRO_HOUSE', 'KIZOMBA', 'SEMBA', 'GOSPEL', 'HIP_HOP', 'RAP', 'RNB', 'POP', 'AFROBEAT', 'ZOUK', 'KUDURO', 'OTHER');

-- CreateTable
CREATE TABLE "Song" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "genre" "MusicGenre" NOT NULL,
    "coverImage" TEXT,
    "audioFile" TEXT NOT NULL,
    "duration" INTEGER,
    "downloads" INTEGER NOT NULL DEFAULT 0,
    "streams" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "artistId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Song_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Song" ADD CONSTRAINT "Song_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES "Artist"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
