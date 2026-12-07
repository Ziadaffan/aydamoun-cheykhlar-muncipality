/** "Our village's story" as GET/PUT /api/village-story send it (the website and the app). */
export type VillageStoryDto = {
  title: string;
  titleEn: string | null;
  tagline: string;
  taglineEn: string | null;
  teaser: string;
  teaserEn: string | null;
  description: string;
  descriptionEn: string | null;
  mission: string;
  missionEn: string | null;
  vision: string;
  visionEn: string | null;
  /** Cloudinary public id; the default photo when none was uploaded. */
  imageUrl: string;
  /** ISO date of the last save; null while the built-in texts are shown. */
  updatedAt: string | null;
};
