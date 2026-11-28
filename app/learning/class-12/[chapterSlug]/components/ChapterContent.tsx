import React from "react";
import { LearningChapter } from "@/lib/learningData";

interface ChapterContentProps {
  chapter: LearningChapter;
}

export default function ChapterContent({ chapter }: ChapterContentProps) {
  return (
    <div className="space-y-8 font-mono">
      {/* Chapter Title Banner */}
      <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0px_#000]">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white text-xs font-extrabold uppercase">
            Chapter {chapter.number.toString().padStart(2, "0")}
          </span>
          <span className="text-xs text-zinc-500 font-bold uppercase">
            {chapter.unit} • Part {chapter.part}
          </span>
        </div>

        <h1 className="text-2xl md:text-4xl font-extrabold text-black tracking-tight mb-4">
          {chapter.title}
        </h1>

        <p className="text-xs md:text-sm text-zinc-700 leading-relaxed max-w-3xl mb-6">
          {chapter.summary}
        </p>

        {/* Governing Formulas Bar */}
        {chapter.keyFormulas.length > 0 && (
          <div className="border-t-2 border-zinc-200 pt-4">
            <h4 className="text-[10px] font-extrabold uppercase text-zinc-400 mb-2 tracking-wider">
              Fundamental Equations &amp; Theorems
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {chapter.keyFormulas.map((form, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-zinc-50 border border-zinc-300 rounded font-bold text-xs text-black"
                >
                  • {form}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Subtopics Detailed Sections */}
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold uppercase tracking-tight text-black border-b-2 border-black pb-2">
          Subtopics Breakdown
        </h2>

        {chapter.subtopics.map((sub, idx) => (
          <section
            key={sub.id}
            id={sub.id}
            className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] scroll-mt-24 transition-all hover:translate-x-0.5"
          >
            <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-zinc-200">
              <span className="px-2 py-0.5 rounded border border-black bg-zinc-100 text-[11px] font-extrabold text-black">
                {chapter.number}.{idx + 1}
              </span>
              {sub.keyFormula && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-50 border border-zinc-300 font-bold text-zinc-700">
                  {sub.keyFormula}
                </span>
              )}
            </div>

            <h3 className="text-base md:text-lg font-extrabold text-black mb-3">
              {sub.title}
            </h3>

            <p className="text-xs md:text-sm text-zinc-700 leading-relaxed mb-4">
              {sub.description}
            </p>

            {/* Key takeaway note */}
            <div className="p-3 bg-zinc-50 rounded border border-zinc-200 text-[11px] text-zinc-600">
              <span className="font-extrabold text-black">Concept Note: </span>
              Essential for solving CBSE Class 12 board problems and entrance exams (JEE / NEET). Pay close attention to direction conventions (right-hand thumb rule, Lenz&apos;s rule) and vector cross products.
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

