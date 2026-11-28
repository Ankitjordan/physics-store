"use client";

import React, { useState } from "react";
import { LearningChapter } from "@/lib/learningData";
import LearningSidebar from "./LearningSidebar";

interface LearningModuleContainerProps {
  currentChapter: LearningChapter;
  allChapters: LearningChapter[];
  classGrade?: "class-11" | "class-12";
  children: React.ReactNode;
}

export default function LearningModuleContainer({
  currentChapter,
  allChapters,
  classGrade = "class-11",
  children,
}: LearningModuleContainerProps) {
  // Sidebar is open by default as requested
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="w-full max-w-[1550px] mx-auto flex flex-col font-mono">
      {/* Top Learning Module Running Bar with Sidebar Toggle */}
      <div className="w-full flex items-center justify-between pb-3.5 mb-4 border-b-2 border-zinc-200">
        <div className="flex items-center gap-3">
          {/* Toggle button on desktop & mobile */}
          <button
            type="button"
            onClick={() => {
              // On desktop: toggle desktop sidebar open/closed
              setIsSidebarOpen((prev) => !prev);
              // On mobile: toggle mobile drawer
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("toggle-learning-sidebar"));
              }
            }}
            className="px-3 py-1.5 rounded-lg border-2 border-black bg-white hover:bg-zinc-100 text-black text-xs font-bold transition-all shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 flex items-center gap-2"
            title={isSidebarOpen ? "Hide Chapters Sidebar" : "Show Chapters Sidebar"}
          >
            <span>{isSidebarOpen ? "◀" : "☰"}</span>
            <span>{isSidebarOpen ? "Hide Sidebar" : "Show Sidebar"}</span>
          </button>

          <span className="text-xs text-zinc-500 font-bold hidden md:inline">
            {isSidebarOpen ? "Curriculum Index visible" : "Wide Folio Mode active"}
          </span>
        </div>

        {/* Current Chapter Badge */}
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white text-[11px] font-extrabold uppercase shadow-[2px_2px_0px_#71717a]">
            Ch {currentChapter.number}
          </span>
          <span className="text-xs sm:text-sm text-black font-extrabold uppercase tracking-wide truncate max-w-[200px] sm:max-w-none">
            {currentChapter.title}
          </span>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="w-full flex flex-col lg:flex-row items-start gap-6">
        {/* Sidebar Component (Handles both Desktop sticky panel and Mobile drawer) */}
        <LearningSidebar
          currentChapter={currentChapter}
          allChapters={allChapters}
          classGrade={classGrade}
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen((prev) => !prev)}
        />

        {/* Main Book Folio Content */}
        <div
          className={`w-full min-w-0 transition-all duration-300 ${
            isSidebarOpen ? "flex-1" : "max-w-6xl mx-auto"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

