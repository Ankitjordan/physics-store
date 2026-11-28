"use client";

import React from "react";
import { LearningChapter } from "@/lib/learningData";
import { useBookTransition } from "@/components/folio/useBookTransition";
import SubtopicDiagram from "./SubtopicDiagram";
import ChapterSimulationEmbed from "./ChapterSimulationEmbed";
import { CHAPTER_PEDAGOGY } from "./chapterPedagogy";

interface ChapterBookFolioProps {
  chapter: LearningChapter;
  initialPage?: number;
}

export default function ChapterBookFolio({
  chapter,
  initialPage = 1,
}: ChapterBookFolioProps) {
  // Determine total pages directly from all subtopics
  const totalPages = Math.max(1, chapter.subtopics.length);

  const {
    page,
    animationClass,
    goToPage,
    containerRef,
  } = useBookTransition({ totalPages, initialPage });

  const renderPageContent = (pageNum: number) => {
    const subtopic = chapter.subtopics[pageNum - 1] || chapter.subtopics[0];
    const pedagogy = CHAPTER_PEDAGOGY[chapter.slug]?.[pageNum];

    // Whether this chapter has an interactive simulation embedded on this page
    const shouldEmbedSimulation = pageNum === 2 && chapter.simulationHref;

    if (pageNum === 1) {
      return (
        <div className="space-y-6">
          {/* Chapter Header Banner (ONLY on Page 1) */}
          <div className="border-b-2 border-black pb-5">
            <div className="flex items-center gap-2 mb-2 font-mono text-xs">
              <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white font-extrabold uppercase">
                Chapter {chapter.number.toString().padStart(2, "0")}
              </span>
              <span className="text-zinc-600 font-bold uppercase">
                {chapter.unit} • Class XI Physics
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-mono font-black text-black tracking-tight mb-3">
              {chapter.title}
            </h1>

            <p className="font-mono text-xs sm:text-sm text-zinc-700 leading-relaxed max-w-4xl">
              {chapter.summary}
            </p>

            {/* Governing Formulas Bar */}
            {chapter.keyFormulas.length > 0 && (
              <div className="mt-4 pt-3 border-t border-zinc-200">
                <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-400 mb-1.5 block tracking-wider">
                  Governing Relations &amp; Axioms
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono">
                  {chapter.keyFormulas.map((form, idx) => (
                    <div
                      key={idx}
                      className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black"
                    >
                      • {form}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Subtopic 1 Content & Diagram */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                § {chapter.number}.1
              </span>
              <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                {subtopic.title}
              </h2>
            </div>

            <p className="text-xs sm:text-sm font-mono text-zinc-800 leading-relaxed">
              {pedagogy?.conceptIntro || subtopic.description}
            </p>

            {/* Subtopic Hand-Drawn Physics Diagram */}
            <SubtopicDiagram
              chapterSlug={chapter.slug}
              subtopicId={subtopic.id}
              subtopicTitle={subtopic.title}
            />

            {/* Physical Mechanism & Deep Dive */}
            {pedagogy && (
              <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg text-xs font-mono space-y-2">
                <span className="font-bold text-black block uppercase tracking-wider text-[11px]">
                  Physical Mechanism &amp; Theoretical Insight:
                </span>
                <p className="text-zinc-700 leading-relaxed">
                  {pedagogy.physicalMechanism}
                </p>
              </div>
            )}

            {/* Key Formula Box */}
            {subtopic.keyFormula && (
              <div className="p-3 bg-white border-2 border-black rounded-lg text-center font-mono font-bold text-sm text-indigo-900 shadow-[2px_2px_0px_#000]">
                {subtopic.keyFormula}
              </div>
            )}

            {/* Step-by-Step Derivation */}
            {pedagogy?.stepByStepDerivation && (
              <div className="p-4 bg-zinc-50 border-2 border-black rounded-xl text-xs font-mono space-y-2">
                <span className="font-bold text-black block text-xs">
                  {pedagogy.stepByStepDerivation.title}:
                </span>
                <div className="space-y-1 text-zinc-700">
                  {pedagogy.stepByStepDerivation.steps.map((step, sIdx) => (
                    <div key={sIdx}>{step}</div>
                  ))}
                </div>
                <div className="pt-2 font-bold text-black border-t border-zinc-200 text-center text-sm">
                  ⟹ {pedagogy.stepByStepDerivation.result}
                </div>
              </div>
            )}

            {/* Exam Trap or Real-world Application */}
            {pedagogy?.examTrapOrInsight && (
              <div className="p-3 bg-rose-50 border-2 border-rose-200 rounded-lg text-xs font-mono text-rose-950">
                <span className="font-bold">Important Exam Insight: </span>
                {pedagogy.examTrapOrInsight}
              </div>
            )}
          </section>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Running Header for Pages 2, 3, 4 */}
        <div className="border-b-2 border-black pb-3">
          <span className="text-[11px] font-mono uppercase text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
            Topic {pageNum.toString().padStart(2, "0")} // § {chapter.number}.{pageNum}
          </span>
          <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
            {subtopic.title}
          </h2>
          <p className="text-xs sm:text-sm font-mono text-zinc-600">
            {pedagogy?.conceptIntro || subtopic.description}
          </p>
        </div>

        {/* Subtopic Hand-Drawn Physics Diagram */}
        <SubtopicDiagram
          chapterSlug={chapter.slug}
          subtopicId={subtopic.id}
          subtopicTitle={subtopic.title}
        />

        {/* Embedded Interactive Workbench (Live Simulation) */}
        {shouldEmbedSimulation && (
          <ChapterSimulationEmbed slug={chapter.slug} />
        )}

        {/* Physical Mechanism & Theory */}
        {pedagogy?.physicalMechanism && (
          <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg text-xs font-mono space-y-1.5">
            <span className="font-bold text-black block uppercase tracking-wider text-[11px]">
              Foundational Physical Principles:
            </span>
            <p className="text-zinc-700 leading-relaxed">
              {pedagogy.physicalMechanism}
            </p>
          </div>
        )}

        {/* Key Mathematical Formulation */}
        {subtopic.keyFormula && (
          <div className="p-4 bg-zinc-50 border-2 border-black rounded-xl space-y-2 text-xs font-mono shadow-[2px_2px_0px_#000]">
            <span className="font-bold text-black block text-xs uppercase tracking-wider">
              Governing Mathematical Expression:
            </span>
            <div className="p-2.5 bg-white border border-zinc-300 rounded font-bold text-center text-sm text-indigo-900">
              {subtopic.keyFormula}
            </div>
          </div>
        )}

        {/* Step-by-Step Mathematical Derivation */}
        {pedagogy?.stepByStepDerivation && (
          <div className="p-4 bg-zinc-50 border-2 border-black rounded-xl text-xs font-mono space-y-2">
            <span className="font-bold text-black block text-xs">
              Mathematical Derivation: {pedagogy.stepByStepDerivation.title}
            </span>
            <div className="space-y-1 text-zinc-700">
              {pedagogy.stepByStepDerivation.steps.map((st, i) => (
                <div key={i}>{st}</div>
              ))}
            </div>
            <div className="pt-2 font-bold text-black border-t border-zinc-200 text-center text-sm">
              ⟹ {pedagogy.stepByStepDerivation.result}
            </div>
          </div>
        )}

        {/* Variable Breakdown Table */}
        {pedagogy?.variableBreakdown && pedagogy.variableBreakdown.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border border-zinc-300 rounded-lg">
              <thead className="bg-zinc-100 text-black font-extrabold border-b border-zinc-300">
                <tr>
                  <th className="p-2">Variable / Parameter</th>
                  <th className="p-2">Physical Description &amp; Dimensions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-zinc-800">
                {pedagogy.variableBreakdown.map((vb, vIdx) => (
                  <tr key={vIdx}>
                    <td className="p-2 font-bold text-indigo-700">{vb.symbol}</td>
                    <td className="p-2">{vb.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Real-world Application / Exam Trap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
          {pedagogy?.examTrapOrInsight && (
            <div className="p-3 bg-rose-50 border-2 border-rose-300 rounded-lg text-rose-950">
              <span className="font-bold block mb-1">Common Conceptual Trap:</span>
              <p className="text-zinc-800 leading-relaxed">{pedagogy.examTrapOrInsight}</p>
            </div>
          )}
          {pedagogy?.realWorldApplication && (
            <div className="p-3 bg-emerald-50 border-2 border-emerald-300 rounded-lg text-emerald-950">
              <span className="font-bold block mb-1">Real-World Engineering:</span>
              <p className="text-zinc-800 leading-relaxed">{pedagogy.realWorldApplication}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="w-full flex flex-col items-center font-mono"
    >
      {/* Book Folio Sheet with Keyed 3D Perspective Transition */}
      <div
        key={page}
        className={`w-full bg-[#fdfdfc] border-2 border-black rounded-2xl p-5 sm:p-8 md:p-10 shadow-[8px_8px_0px_#000] min-h-[850px] flex flex-col justify-between relative overflow-hidden ${animationClass}`}
      >
        {/* Physical Book Spine Binding Shadow (Left Edge) */}
        <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-black/10 via-black/4 to-transparent pointer-events-none rounded-l-2xl" />

        <div>
          <div className="flex items-center justify-between pb-3 border-b-2 border-zinc-200 text-xs text-zinc-500 font-bold mb-6">
            <span className="tracking-wider uppercase">
              NCERT Class XI • {chapter.title}
            </span>
            <span className="bg-zinc-100 text-black px-2.5 py-0.5 rounded border border-black text-[11px]">
              Folio {page} of {totalPages}
            </span>
          </div>

          {renderPageContent(page)}
        </div>

        {/* Bottom Book Page Navigation & Footer */}
        <div className="mt-10 pt-4 border-t-2 border-black flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl border-2 transition-all flex items-center gap-2 ${
              page === 1
                ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                : "bg-white hover:bg-zinc-50 text-black border-black shadow-[3px_3px_0px_#000] active:translate-y-0.5 active:shadow-none"
            }`}
          >
            <span>←</span>
            <span>
              {page > 1 && chapter.subtopics[page - 2]
                ? `Previous: ${chapter.subtopics[page - 2].title}`
                : "First Page"}
            </span>
          </button>

          <div className="flex items-center gap-3 text-xs text-zinc-600 font-bold">
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => goToPage(pNum)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    pNum === page ? "bg-black w-6" : "bg-zinc-300 hover:bg-zinc-500"
                  }`}
                  aria-label={`Jump to page ${pNum}`}
                />
              ))}
            </div>
            <span className="text-black font-extrabold bg-zinc-100 px-3 py-1 rounded border border-zinc-300">
              Page {page} of {totalPages}
            </span>
            <span className="hidden lg:inline text-[10px] text-zinc-400 font-normal">
              [← / → keys]
            </span>
          </div>

          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl border-2 transition-all flex items-center gap-2 ${
              page === totalPages
                ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                : "bg-black hover:bg-zinc-800 text-white border-black shadow-[3px_3px_0px_#71717a] active:translate-y-0.5 active:shadow-none"
            }`}
          >
            <span>
              {page < totalPages && chapter.subtopics[page]
                ? `Next: ${chapter.subtopics[page].title}`
                : "Chapter Completed"}
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

