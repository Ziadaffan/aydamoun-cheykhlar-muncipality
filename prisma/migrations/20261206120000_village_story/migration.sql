-- CreateTable
CREATE TABLE "public"."VillageStory" (
    "id" TEXT NOT NULL DEFAULT 'main',
    "title" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "teaser" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "mission" TEXT NOT NULL,
    "vision" TEXT NOT NULL,
    "titleEn" TEXT,
    "taglineEn" TEXT,
    "teaserEn" TEXT,
    "descriptionEn" TEXT,
    "missionEn" TEXT,
    "visionEn" TEXT,
    "imageUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VillageStory_pkey" PRIMARY KEY ("id")
);
