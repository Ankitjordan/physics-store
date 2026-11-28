import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getClass12Chapters,
  getChapterBySlug,
} from "@/lib/learningData";
import ChapterHeader from "./components/ChapterHeader";
import ChapterContent from "./components/ChapterContent";
import ChapterViewContainer from "./components/ChapterViewContainer";

export const instant = false;

export function generateStaticParams() {
  const chapters = getClass12Chapters();
  return chapters.map((ch) => ({
    chapterSlug: ch.slug,
  }));
}

interface ChapterPageProps {
  params: Promise<{
    chapterSlug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ChapterPageProps): Promise<Metadata> {
  const { chapterSlug } = await params;
  const chapter = getChapterBySlug("class-12", chapterSlug);
  if (!chapter) return { title: "Chapter Not Found | Physics Lab" };

  return {
    title: `Ch ${chapter.number}: ${chapter.title} | Class 12 Physics`,
    description: chapter.summary,
  };
}

async function ChapterDataLoader({
  params,
}: {
  params: Promise<{ chapterSlug: string }>;
}) {
  const { chapterSlug } = await params;
  const chapter = getChapterBySlug("class-12", chapterSlug);
  if (!chapter) notFound();

  const allChapters = getClass12Chapters();

  return (
    <>
      <ChapterHeader chapter={chapter} />
      <ChapterViewContainer chapter={chapter} allChapters={allChapters}>
        <ChapterContent chapter={chapter} />
      </ChapterViewContainer>
    </>
  );
}

export default function Class12ChapterPage({ params }: ChapterPageProps) {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-8 max-w-5xl mx-auto">
      <Suspense
        fallback={
          <div className="w-full py-20 text-center font-mono text-zinc-400 text-xs animate-pulse">
            Loading Chapter...
          </div>
        }
      >
        <ChapterDataLoader params={params} />
      </Suspense>
    </main>
  );
}
