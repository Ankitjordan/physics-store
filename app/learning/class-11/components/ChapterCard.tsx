import React from "react";
import Link from "next/link";
import { LearningChapter } from "@/lib/learningData";
import CrayonChapterPreview from "./CrayonChapterPreview";

interface ChapterCardProps {
  chapter: LearningChapter;
}

export default function ChapterCard({ chapter }: ChapterCardProps) {
  return (
    <div className="chapter-card-item bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded border border-black bg-black text-white font-mono text-xs font-extrabold">
              Ch {chapter.number.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase truncate max-w-[180px]">
              {chapter.unit}
            </span>
          </div>
          <span className="px-2 py-0.5 rounded border border-zinc-300 bg-zinc-50 font-mono text-[10px] text-zinc-600 font-bold shrink-0">
            Part {chapter.part}
          </span>
        </div>

        {/* Chapter Title */}
        <h3 className="text-base sm:text-lg font-mono font-extrabold text-black mb-2 line-clamp-1">
          {chapter.title}
        </h3>

        {/* Preview Drawing in Crayon Rough.js */}
        <CrayonChapterPreview slug={chapter.slug} number={chapter.number} />

        {/* Subtopics pill list */}
        <div className="mb-4">
          <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-400 block mb-1.5">
            Key Subtopics ({chapter.subtopics.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {chapter.subtopics.map((sub) => (
              <span
                key={sub.id}
                className="text-[10px] font-mono px-2 py-0.5 bg-zinc-100 rounded border border-zinc-300 text-zinc-800"
              >
                {sub.title}
              </span>
            ))}
          </div>
        </div>

        {/* Key Formulas Preview */}
        {chapter.keyFormulas.length > 0 && (
          <div className="bg-zinc-50 border border-zinc-200 rounded p-2.5 mb-4 font-mono text-[11px] space-y-1">
            <span className="text-[9px] font-extrabold uppercase text-zinc-500 block">
              Core Formulas:
            </span>
            {chapter.keyFormulas.slice(0, 2).map((formula, idx) => (
              <div key={idx} className="text-black font-bold">
                • {formula}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t-2 border-zinc-100 flex items-center justify-between gap-3">
        {chapter.simulationHref ? (
          <Link
            href={chapter.simulationHref}
            className="text-[11px] font-mono font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
            <span>Simulation Lab ↗</span>
          </Link>
        ) : (
          <span className="text-[11px] font-mono text-zinc-400">
            Theory &amp; Notes
          </span>
        )}

        <Link
          href={`/learning/class-11/${chapter.slug}`}
          className="px-3 py-1.5 rounded-lg border-2 border-black bg-black text-white hover:bg-zinc-800 font-mono text-xs font-bold transition-all shadow-[2px_2px_0px_#71717a] flex items-center gap-1"
        >
          <span>Open Chapter</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}

