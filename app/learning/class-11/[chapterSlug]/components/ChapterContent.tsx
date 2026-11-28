import React from "react";
import { LearningChapter } from "@/lib/learningData";
import UnitsBookPage from "./units-and-measurements/UnitsBookPage";
import MotionInPlaneBookPage from "./motion-in-a-plane/MotionInPlaneBookPage";
import FluidsBookPage from "./mechanical-properties-of-fluids/FluidsBookPage";
import ChapterBookFolio from "./ChapterBookFolio";

interface ChapterContentProps {
  chapter: LearningChapter;
  initialPage?: number;
}

export default function ChapterContent({
  chapter,
  initialPage = 1,
}: ChapterContentProps) {
  // Chapter 1: Units and Measurements
  if (chapter.slug === "units-and-measurements") {
    return <UnitsBookPage chapter={chapter} initialPage={initialPage} />;
  }

  // Chapter 3: Motion in a Plane ("Planes" flight / projectile simulation)
  if (chapter.slug === "motion-in-a-plane") {
    return <MotionInPlaneBookPage chapter={chapter} initialPage={initialPage} />;
  }

  // Chapter 9: Mechanical Properties of Fluids ("Water" fluid dynamics / Venturi simulation)
  if (chapter.slug === "mechanical-properties-of-fluids") {
    return <FluidsBookPage chapter={chapter} initialPage={initialPage} />;
  }

  // Universal Book Folio for all remaining modules (Laws of Motion, Work-Energy, Gravitation, Oscillations, Waves, etc.)
  return <ChapterBookFolio chapter={chapter} initialPage={initialPage} />;
}
