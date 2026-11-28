import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getClass11Chapters,
  getChapterBySlug,
} from "@/lib/learningData";
import ChapterContent from "./components/ChapterContent";
import LearningModuleContainer from "@/app/learning/components/LearningModuleContainer";

export const instant = false;

export function generateStaticParams() {
  const chapters = getClass11Chapters();
  return chapters.map((ch) => ({
    chapterSlug: ch.slug,
  }));
}

interface ChapterPageProps {
  params: Promise<{
    chapterSlug: string;
  }>;
  searchParams?: Promise<{
    page?: string;
  }>;
}

export async function generateMetadata({
  params,
}: ChapterPageProps): Promise<Metadata> {
  const { chapterSlug } = await params;
  const chapter = getChapterBySlug("class-11", chapterSlug);
  if (!chapter) return { title: "Chapter Not Found | Physics Lab" };

  return {
    title: `Ch ${chapter.number}: ${chapter.title} | Class 11 Physics`,
    description: chapter.summary,
  };
}

async function ChapterDataLoader({
  params,
  searchParams,
}: {
  params: Promise<{ chapterSlug: string }>;
  searchParams?: Promise<{ page?: string }>;
}) {
  const { chapterSlug } = await params;
  const sParams = searchParams ? await searchParams : undefined;
  const initialPage = sParams?.page ? parseInt(sParams.page, 10) : 1;

  const chapter = getChapterBySlug("class-11", chapterSlug);
  if (!chapter) notFound();

  const allChapters = getClass11Chapters();

  return (
    <LearningModuleContainer
      currentChapter={chapter}
      allChapters={allChapters}
      classGrade="class-11"
    >
      <ChapterContent
        chapter={chapter}
        initialPage={isNaN(initialPage) || initialPage < 1 ? 1 : initialPage}
      />
    </LearningModuleContainer>
  );
}

export default function Class11ChapterPage({
  params,
  searchParams,
}: ChapterPageProps) {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-100/60 p-3 sm:p-5 md:p-8">
      <Suspense
        fallback={
          <div className="w-full py-24 text-center font-mono text-zinc-400 text-xs animate-pulse">
            Opening Chapter Folio...
          </div>
        }
      >
        <ChapterDataLoader params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
