import type { Metadata } from "next";
import { getClass11Chapters } from "@/lib/learningData";
import Class11Header from "./components/Class11Header";
import Class11Carousel from "./components/Class11Carousel";

export const metadata: Metadata = {
  title: "Class 11 Physics Chapters | CBSE & NCERT Syllabus",
  description:
    "Explore all 14 Class 11 Physics NCERT chapters with complete subtopic breakdowns, key formulas, derivations, and interactive physics visualizers.",
};

export default function Class11ListPage() {
  const chapters = getClass11Chapters();

  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-8 max-w-7xl mx-auto">
      <Class11Header />

      <div className="mb-6">
        <h1 className="text-2xl md:text-4xl font-mono font-extrabold text-black tracking-tight mb-2">
          Class XI Physics Chapters
        </h1>
        <p className="font-mono text-xs md:text-sm text-zinc-600 max-w-2xl">
          Comprehensive curriculum based on the rationalized CBSE &amp; NCERT
          syllabus. Select any chapter to access in-depth subtopics, derivations,
          interactive sidebars, and simulations.
        </p>
      </div>

      {/* 3-Cards-at-a-time Carousel with GSAP Slide Transitions */}
      <Class11Carousel chapters={chapters} />
    </main>
  );
}

