"use client";

import React, { useState } from "react";
import { LearningChapter } from "@/lib/learningData";
import ChapterSidebar from "./ChapterSidebar";

interface ChapterViewContainerProps {
  chapter: LearningChapter;
  allChapters: LearningChapter[];
  children: React.ReactNode;
}

export default function ChapterViewContainer({
  chapter,
  allChapters,
  children,
}: ChapterViewContainerProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="w-full relative flex-1 flex flex-col">
      {/* Sticky Subtopics Drawer Trigger Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-2 border-black rounded-xl p-3 mb-6 shadow-[3px_3px_0px_#000] flex items-center justify-between font-mono text-xs">
        <button
          type="button"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="px-3 py-1.5 rounded-lg border-2 border-black bg-black text-white hover:bg-zinc-800 font-bold transition-all flex items-center gap-2 shadow-[2px_2px_0px_#71717a] active:translate-x-0.5 active:translate-y-0.5"
          aria-expanded={isSidebarOpen}
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <span>{isSidebarOpen ? "Hide Index" : "☰ Subtopics & Index"}</span>
        </button>

        <div className="flex items-center gap-2 text-zinc-600">
          <span className="font-bold text-black hidden sm:inline">
            Ch {chapter.number}: {chapter.title}
          </span>
          <span className="text-[11px] bg-zinc-100 px-2 py-0.5 rounded border border-zinc-300">
            {chapter.subtopics.length} Subtopics
          </span>
        </div>
      </div>

      {/* Slide-out Animated Sidebar (Left-to-Right) */}
      <ChapterSidebar
        chapter={chapter}
        allChapters={allChapters}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Chapter Content */}
      <div className="w-full">{children}</div>
    </div>
  );
}

