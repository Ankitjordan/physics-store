import type { Metadata } from "next";
import { getClass12Chapters } from "@/lib/learningData";
import Class12Header from "./components/Class12Header";
import ChapterCard from "./components/ChapterCard";

export const metadata: Metadata = {
  title: "Class 12 Physics Chapters | CBSE & NCERT Syllabus",
  description:
    "Explore all 14 Class 12 Physics NCERT chapters with complete subtopic breakdowns, key formulas, derivations, and theory notes.",
};

export default function Class12ListPage() {
  const chapters = getClass12Chapters();

  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-8 max-w-7xl mx-auto">
      <Class12Header />

      <div className="mb-8">
        <h1 className="text-2xl md:text-4xl font-mono font-extrabold text-black tracking-tight mb-2">
          Class XII Physics Chapters
        </h1>
        <p className="font-mono text-xs md:text-sm text-zinc-600 max-w-2xl">
          Comprehensive curriculum based on the rationalized CBSE &amp; NCERT
          syllabus. Select any chapter to access in-depth subtopics, derivations,
          and interactive chapter index sidebars.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {chapters.map((ch) => (
          <ChapterCard key={ch.slug} chapter={ch} />
        ))}
      </div>
    </main>
  );
}

