"use client";

import React from "react";
import Link from "next/link";
import { LearningChapter } from "@/lib/learningData";

interface ChapterSidebarProps {
  chapter: LearningChapter;
  allChapters: LearningChapter[];
  isOpen: boolean;
  onClose: () => void;
}

export default function ChapterSidebar({
  chapter,
  allChapters,
  isOpen,
  onClose,
}: ChapterSidebarProps) {
  const currentIndex = allChapters.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

  return (
    <>
      {/* Backdrop overlay (mobile & desktop when drawer open) */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* Slide-out Sidebar Drawer (Left-to-Right Animated) */}
      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 w-[320px] sm:w-[360px] bg-white border-r-2 border-black shadow-[6px_0px_0px_#000] flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Chapter Subtopics Navigation"
      >
        {/* Header */}
        <div className="p-4 border-b-2 border-black bg-zinc-50 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 font-bold uppercase">
              <span>Chapter {chapter.number}</span>
              <span>•</span>
              <span>{chapter.subtopics.length} Subtopics</span>
            </div>
            <h3 className="font-mono text-sm font-extrabold text-black truncate max-w-[230px]">
              {chapter.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded border border-black hover:bg-zinc-200 text-black font-mono text-xs font-bold transition-colors"
            title="Close Index"
          >
            ✕
          </button>
        </div>

        {/* Subtopics List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          <div className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-zinc-400 px-1 pt-1">
            Table of Contents
          </div>

          {chapter.subtopics.map((sub, idx) => (
            <a
              key={sub.id}
              href={`#${sub.id}`}
              onClick={onClose}
              className="block p-2.5 rounded-lg border border-zinc-200 hover:border-black hover:bg-zinc-50 transition-all font-mono group"
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-[10px] font-bold text-zinc-500 group-hover:text-black">
                  {chapter.number}.{idx + 1}
                </span>
                {sub.keyFormula && (
                  <span className="text-[9px] px-1 py-0.2 bg-zinc-100 rounded text-zinc-600 border border-zinc-300 truncate max-w-[140px]">
                    {sub.keyFormula}
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-black group-hover:underline">
                {sub.title}
              </div>
            </a>
          ))}

          {/* Simulation Link inside sidebar if available */}
          {chapter.simulationHref && (
            <div className="pt-2">
              <Link
                href={chapter.simulationHref}
                className="block p-3 rounded-lg border-2 border-emerald-600 bg-emerald-50 text-emerald-900 font-mono text-xs font-bold hover:bg-emerald-100 transition-colors shadow-[2px_2px_0px_#059669]"
              >
                <div className="flex items-center justify-between">
                  <span>Interactive Lab Available</span>
                  <span>↗</span>
                </div>
                <div className="text-[10px] text-emerald-700 font-normal mt-0.5">
                  Launch {chapter.simulationName || "Visualizer"}
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Chapter Switcher Footer */}
        <div className="p-3 border-t-2 border-black bg-zinc-50 font-mono text-xs flex items-center justify-between gap-2">
          {prevChapter ? (
            <Link
              href={`/learning/class-11/${prevChapter.slug}`}
              className="px-2 py-1 bg-white border border-black rounded text-[11px] font-bold hover:bg-zinc-100 transition-colors truncate max-w-[120px]"
            >
              ← Ch {prevChapter.number}
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/learning/class-11"
            className="text-[11px] font-extrabold text-zinc-700 hover:text-black underline"
          >
            All Chs
          </Link>

          {nextChapter ? (
            <Link
              href={`/learning/class-11/${nextChapter.slug}`}
              className="px-2 py-1 bg-white border border-black rounded text-[11px] font-bold hover:bg-zinc-100 transition-colors truncate max-w-[120px]"
            >
              Ch {nextChapter.number} →
            </Link>
          ) : (
            <div />
          )}
        </div>
      </aside>
    </>
  );
}

