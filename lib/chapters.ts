export const CHAPTER_SLUGS = ["origen", "investigacion", "datos"] as const;
export type ChapterSlug = (typeof CHAPTER_SLUGS)[number];
