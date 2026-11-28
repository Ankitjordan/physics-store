"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { LearningChapter } from "@/lib/learningData";
import ChapterCard from "./ChapterCard";

interface Class11CarouselProps {
  chapters: LearningChapter[];
}

export default function Class11Carousel({ chapters }: Class11CarouselProps) {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef<boolean>(false);

  // Split into chunks of 3 cards
  const chunkSize = 3;
  const pages: LearningChapter[][] = [];
  for (let i = 0; i < chapters.length; i += chunkSize) {
    pages.push(chapters.slice(i, i + chunkSize));
  }
  const totalPages = pages.length;

  const goToPage = useCallback(
    (targetPage: number) => {
      if (
        targetPage < 0 ||
        targetPage >= totalPages ||
        targetPage === currentPage ||
        isAnimatingRef.current
      ) {
        return;
      }

      isAnimatingRef.current = true;
      const dir = targetPage > currentPage ? 1 : -1;
      setCurrentPage(targetPage);

      if (trackRef.current) {
        gsap.to(trackRef.current, {
          xPercent: -targetPage * 100,
          duration: 0.5,
          ease: "power2.out",
          overwrite: "auto",
          onComplete: () => {
            isAnimatingRef.current = false;
          },
        });

        // Subtle stagger animation on incoming cards
        const targetSlide = trackRef.current.children[targetPage];
        if (targetSlide) {
          const cards = targetSlide.querySelectorAll(".chapter-card-item");
          gsap.fromTo(
            cards,
            { opacity: 0.6, y: dir * 15, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power2.out",
            }
          );
        }
      } else {
        isAnimatingRef.current = false;
      }
    },
    [currentPage, totalPages]
  );

  // Keyboard navigation: Left Arrow / Right Arrow
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.key === "ArrowRight") {
        goToPage(currentPage + 1);
      } else if (e.key === "ArrowLeft") {
        goToPage(currentPage - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, goToPage]);

  return (
    <div className="w-full flex flex-col font-mono">
      {/* GSAP Carousel Viewport */}
      <div className="overflow-hidden w-full relative py-1">
        <div ref={trackRef} className="flex w-full will-change-transform">
          {pages.map((group, pageIdx) => (
            <div
              key={pageIdx}
              className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch px-1"
            >
              {group.map((chapter) => (
                <ChapterCard key={chapter.slug} chapter={chapter} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="mt-8 pt-5 border-t-2 border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 0}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            currentPage === 0
              ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
              : "bg-white hover:bg-zinc-50 text-black border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 active:shadow-none"
          }`}
        >
          <span>←</span>
          <span>Previous</span>
        </button>

        {/* Center Indicators */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {pages.map((_, pIdx) => (
              <button
                key={pIdx}
                type="button"
                onClick={() => goToPage(pIdx)}
                className={`h-2.5 rounded-full transition-all ${
                  pIdx === currentPage ? "bg-black w-7" : "bg-zinc-300 hover:bg-zinc-500 w-2.5"
                }`}
                aria-label={`Go to page ${pIdx + 1}`}
              />
            ))}
          </div>
          <span className="text-black font-extrabold bg-zinc-100 px-3 py-1 rounded border border-zinc-300 text-xs">
            Page {currentPage + 1} of {totalPages}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages - 1}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            currentPage === totalPages - 1
              ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
              : "bg-black hover:bg-zinc-800 text-white border-black shadow-[3px_3px_0px_#71717a] active:translate-y-0.5 active:shadow-none"
          }`}
        >
          <span>Next</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}

