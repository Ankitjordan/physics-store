"use client";

import React, { useState, useEffect, useRef, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LearningChapter } from "@/lib/learningData";

interface LearningSidebarProps {
  currentChapter: LearningChapter;
  allChapters: LearningChapter[];
  classGrade?: "class-11" | "class-12";
  isOpen?: boolean;
  onToggle?: () => void;
}

export default function LearningSidebar({
  currentChapter,
  allChapters,
  classGrade = "class-11",
  isOpen = true,
  onToggle,
}: LearningSidebarProps) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const activeChapterRef = useRef<HTMLDivElement>(null);

  // Active page within current chapter (1-based index)
  const [activePage, setActivePage] = useState<number>(1);

  // By default, ALL chapters are expanded so all chapters and subtopics are immediately visible
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    allChapters.forEach((ch) => {
      initial[ch.slug] = true;
    });
    return initial;
  });

  // Mobile off-canvas drawer open/close
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Quick chapter filter search query
  const [searchQuery, setSearchQuery] = useState("");

  // Sync active page with URL query params and custom folio events
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get("page");
      if (pageParam) {
        const p = parseInt(pageParam, 10);
        if (!isNaN(p)) setActivePage(p);
      }

      const handlePageChanged = (e: Event) => {
        const custom = e as CustomEvent<{ page: number }>;
        if (custom.detail && typeof custom.detail.page === "number") {
          setActivePage(custom.detail.page);
        }
      };

      const handleToggleSidebar = () => {
        setIsMobileOpen((prev) => !prev);
      };

      window.addEventListener("folio-page-changed", handlePageChanged);
      window.addEventListener("toggle-learning-sidebar", handleToggleSidebar);

      return () => {
        window.removeEventListener("folio-page-changed", handlePageChanged);
        window.removeEventListener("toggle-learning-sidebar", handleToggleSidebar);
      };
    }
  }, []);

  // Ensure current chapter is always expanded
  useEffect(() => {
    setExpandedChapters((prev) => ({
      ...prev,
      [currentChapter.slug]: true,
    }));
  }, [currentChapter.slug]);

  // Scroll active chapter into view within sidebar on mount or chapter change
  useEffect(() => {
    const timer = setTimeout(() => {
      if (activeChapterRef.current) {
        activeChapterRef.current.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [currentChapter.slug]);

  // Toggle chapter accordion dropdown
  const toggleChapter = (slug: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setExpandedChapters((prev) => ({
      ...prev,
      [slug]: !prev[slug],
    }));
  };

  // Expand or collapse all chapters
  const toggleAll = (expand: boolean) => {
    const nextState: Record<string, boolean> = {};
    allChapters.forEach((ch) => {
      nextState[ch.slug] = expand;
    });
    setExpandedChapters(nextState);
  };

  // Handle clicking a subtopic
  const handleSubtopicClick = (chapterSlug: string, subtopicIndex: number) => {
    const targetPage = subtopicIndex + 1;

    if (chapterSlug === currentChapter.slug) {
      // In current chapter: jump page directly in the Book Folio
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("go-to-folio-page", { detail: { page: targetPage } })
        );
        const url = new URL(window.location.href);
        url.searchParams.set("page", String(targetPage));
        window.history.pushState({}, "", url.toString());
      }
      setActivePage(targetPage);
      if (isMobileOpen) setIsMobileOpen(false);
    } else {
      // In different chapter: navigate to that chapter and set ?page query
      if (isMobileOpen) setIsMobileOpen(false);
      startTransition(() => {
        router.push(`/learning/${classGrade}/${chapterSlug}?page=${targetPage}`);
      });
    }
  };

  // Filter chapters if search query is entered
  const filteredChapters = allChapters.filter((ch) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const titleMatch = ch.title.toLowerCase().includes(q);
    const numMatch = `ch ${ch.number}`.includes(q) || `${ch.number}` === q;
    const subMatch = ch.subtopics.some((s) => s.title.toLowerCase().includes(q));
    return titleMatch || numMatch || subMatch;
  });

  const sidebarContent = (
    <div className="flex flex-col h-full min-h-0 font-mono">
      {/* Top Header & Breadcrumb Link */}
      <div className="p-3.5 border-b-2 border-black bg-zinc-50 flex flex-col gap-2 shrink-0">
        <div className="flex items-center justify-between">
          <Link
            href={`/learning/${classGrade}`}
            className="text-[11px] font-extrabold text-zinc-700 hover:text-black flex items-center gap-1 transition-colors group"
          >
            <span className="transition-transform group-hover:-translate-x-0.5">←</span>
            <span>All {classGrade === "class-11" ? "Class 11" : "Class 12"} Chapters</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded border border-black bg-black text-white text-[10px] font-extrabold uppercase">
              {allChapters.length} Chapters
            </span>
            {onToggle && (
              <button
                type="button"
                onClick={onToggle}
                className="hidden lg:inline-flex p-1 rounded border border-black hover:bg-zinc-200 text-black text-[10px] font-bold"
                title="Collapse Sidebar"
              >
                ◀
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black text-black uppercase tracking-wider">
            All Chapters &amp; Subtopics
          </h2>
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-600 font-bold">
            <button
              type="button"
              onClick={() => toggleAll(true)}
              className="hover:text-black hover:underline"
            >
              Expand All
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => toggleAll(false)}
              className="hover:text-black hover:underline"
            >
              Collapse
            </button>
          </div>
        </div>

        {/* Quick Search Filter */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapters or topics..."
            className="w-full px-2.5 py-1 text-xs bg-white border border-zinc-300 focus:border-black focus:outline-none rounded-lg text-black font-mono placeholder:text-zinc-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1 text-xs text-zinc-400 hover:text-black font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Fully Scrollable Chapters & Subtopics Accordion List */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-3 space-y-3 divide-y divide-zinc-200">
        {filteredChapters.map((ch) => {
          const isCurrentChapter = ch.slug === currentChapter.slug;
          const isExpanded = expandedChapters[ch.slug] ?? false;

          return (
            <div
              key={ch.slug}
              ref={isCurrentChapter ? activeChapterRef : null}
              className="pt-2.5 first:pt-0"
            >
              {/* Chapter Header Row */}
              <div
                className={`w-full flex items-center justify-between p-2 rounded-xl border-2 transition-all cursor-pointer ${
                  isCurrentChapter
                    ? "bg-zinc-100 border-black shadow-[2px_2px_0px_#000]"
                    : "bg-white hover:bg-zinc-50 border-zinc-200 hover:border-black"
                }`}
                onClick={() => {
                  if (isCurrentChapter) {
                    toggleChapter(ch.slug);
                  } else {
                    startTransition(() => {
                      if (isMobileOpen) setIsMobileOpen(false);
                      router.push(`/learning/${classGrade}/${ch.slug}`);
                    });
                  }
                }}
              >
                <div className="flex items-center gap-2 min-w-0 pr-1">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold uppercase shrink-0 border ${
                      isCurrentChapter
                        ? "bg-black text-white border-black"
                        : "bg-zinc-100 text-zinc-700 border-zinc-300"
                    }`}
                  >
                    Ch {ch.number}
                  </span>
                  <span
                    className={`text-xs truncate ${
                      isCurrentChapter ? "font-extrabold text-black" : "font-bold text-zinc-800"
                    }`}
                  >
                    {ch.title}
                  </span>
                </div>

                {/* Chevron Toggle Button */}
                <button
                  type="button"
                  onClick={(e) => toggleChapter(ch.slug, e)}
                  className="p-1 rounded hover:bg-zinc-200 text-zinc-600 hover:text-black text-xs shrink-0 transition-transform"
                  aria-label={isExpanded ? "Collapse subtopics" : "Expand subtopics"}
                  title={isExpanded ? "Collapse subtopics" : "Expand subtopics"}
                >
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isExpanded ? "rotate-180" : "rotate-0"
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>

              {/* Subtopics Dropdown Panel */}
              {isExpanded && (
                <div className="mt-1.5 ml-2.5 pl-2.5 border-l-2 border-zinc-300 space-y-1 py-1">
                  {ch.subtopics.map((sub, sIdx) => {
                    const pageNum = sIdx + 1;
                    const isSubActive = isCurrentChapter && activePage === pageNum;

                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSubtopicClick(ch.slug, sIdx)}
                        className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-start gap-1.5 border ${
                          isSubActive
                            ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                            : "bg-white hover:bg-zinc-100 text-zinc-700 border-zinc-200 hover:border-black"
                        }`}
                      >
                        <span
                          className={`shrink-0 ${
                            isSubActive ? "text-white" : "text-zinc-500 font-extrabold"
                          }`}
                        >
                          § {ch.number}.{pageNum}
                        </span>
                        <span className="truncate flex-1">{sub.title}</span>
                      </button>
                    );
                  })}

                  {/* Simulation Tag if available */}
                  {ch.simulationHref && (
                    <Link
                      href={ch.simulationHref}
                      className="block px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 transition-colors mt-1"
                    >
                      <span>⚡ Interactive Simulation</span>
                    </Link>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredChapters.length === 0 && (
          <div className="py-8 text-center text-xs text-zinc-400">
            No chapters match &quot;{searchQuery}&quot;
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sticky Sidebar (Fixed Height & Scrollable) */}
      {isOpen && (
        <aside className="hidden lg:flex w-80 shrink-0 bg-white border-2 border-black rounded-2xl shadow-[5px_5px_0px_#000] sticky top-20 h-[calc(100vh-6rem)] overflow-hidden flex-col min-h-0">
          {sidebarContent}
        </aside>
      )}

      {/* Mobile Off-Canvas Drawer (Slides from Left) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          isMobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setIsMobileOpen(false)}
          className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        {/* Drawer Panel */}
        <aside
          className={`absolute top-0 bottom-0 left-0 w-[310px] sm:w-[350px] bg-white border-r-2 border-black shadow-[6px_0px_0px_#000] z-10 flex flex-col h-full min-h-0 transform transition-transform duration-300 ease-in-out ${
            isMobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Close button header */}
          <div className="p-3 border-b-2 border-black bg-zinc-100 flex items-center justify-between font-mono shrink-0">
            <span className="text-xs font-black uppercase text-black">All Chapters &amp; Subtopics</span>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="p-1 rounded border border-black hover:bg-zinc-200 text-black text-xs font-bold"
              aria-label="Close Sidebar"
            >
              ✕ Close
            </button>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">{sidebarContent}</div>
        </aside>
      </div>
    </>
  );
}
