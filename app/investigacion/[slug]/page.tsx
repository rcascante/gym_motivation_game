import { notFound } from "next/navigation";
import { Chapter } from "@/components/Research";
import { CHAPTER_SLUGS, type ChapterSlug } from "@/lib/chapters";

export const dynamicParams = false;

export function generateStaticParams() {
  return CHAPTER_SLUGS.map((slug) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(CHAPTER_SLUGS as readonly string[]).includes(slug)) notFound();
  return <Chapter slug={slug as ChapterSlug} />;
}
