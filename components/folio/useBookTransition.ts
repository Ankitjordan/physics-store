"use client";

import { useState, useRef, useEffect, useCallback } from "react";

export type TransitionDirection = "next" | "prev";

export interface UseBookTransitionOptions {
  totalPages: number;
  initialPage?: number;
  onPageChange?: (newPage: number) => void;
}

export function useBookTransition({
  totalPages,
  initialPage = 1,
  onPageChange,
}: UseBookTransitionOptions) {
  const [page, setPage] = useState<number>(initialPage);
  const [direction, setDirection] = useState<TransitionDirection>("next");
  const containerRef = useRef<HTMLDivElement>(null);

  const totalPagesRef = useRef(totalPages);
  totalPagesRef.current = totalPages;

  const pageRef = useRef(page);
  pageRef.current = page;

  const goToPage = useCallback(
    (nextPage: number, explicitDir?: TransitionDirection) => {
      const currentPage = pageRef.current;
      const currentTotal = totalPagesRef.current;

      if (nextPage < 1 || nextPage > currentTotal || nextPage === currentPage) {
        return;
      }

      const dir = explicitDir || (nextPage > currentPage ? "next" : "prev");
      setDirection(dir);
      setPage(nextPage);

      // Smooth scroll back to top of the folio container
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < 10 || rect.top > 250) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + rect.top - 20),
            behavior: "smooth",
          });
        }
      }

      if (onPageChange) onPageChange(nextPage);

      // Keep URL in sync without triggering full page reload
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("page", String(nextPage));
        window.history.replaceState({}, "", url.toString());
        window.dispatchEvent(
          new CustomEvent("folio-page-changed", { detail: { page: nextPage } })
        );
      }
    },
    [onPageChange]
  );

  // Sync if initialPage prop updates
  useEffect(() => {
    if (
      initialPage &&
      initialPage >= 1 &&
      initialPage <= totalPagesRef.current &&
      initialPage !== pageRef.current
    ) {
      goToPage(initialPage);
    }
  }, [initialPage, goToPage]);

  // Read URL ?page query parameter on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get("page");
      if (pageParam) {
        const p = parseInt(pageParam, 10);
        if (!isNaN(p) && p >= 1 && p <= totalPagesRef.current && p !== pageRef.current) {
          goToPage(p);
        }
      }
      // Broadcast initial active page
      window.dispatchEvent(
        new CustomEvent("folio-page-changed", { detail: { page: pageRef.current } })
      );
    }
  }, [goToPage]);

  // Handle external jump event (e.g. from LearningSidebar subtopic click)
  useEffect(() => {
    const handleJump = (e: Event) => {
      const customEvent = e as CustomEvent<{ page: number }>;
      if (customEvent.detail && typeof customEvent.detail.page === "number") {
        goToPage(customEvent.detail.page);
      }
    };
    window.addEventListener("go-to-folio-page", handleJump);
    return () => window.removeEventListener("go-to-folio-page", handleJump);
  }, [goToPage]);

  // Handle browser back/forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const pageParam = params.get("page");
        if (pageParam) {
          const p = parseInt(pageParam, 10);
          if (!isNaN(p) && p >= 1 && p <= totalPagesRef.current && p !== pageRef.current) {
            goToPage(p);
          }
        }
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [goToPage]);

  // Keyboard navigation: Left Arrow (Prev), Right Arrow (Next)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.key === "ArrowRight") {
        goToPage(pageRef.current + 1, "next");
      } else if (e.key === "ArrowLeft") {
        goToPage(pageRef.current - 1, "prev");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPage]);

  const animationClass = direction === "next" ? "animate-folio-next" : "animate-folio-prev";

  return {
    page,
    direction,
    animationClass,
    goToPage,
    containerRef,
  };
}
