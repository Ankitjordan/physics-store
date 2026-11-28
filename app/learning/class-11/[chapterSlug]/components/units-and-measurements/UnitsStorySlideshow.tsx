"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const StageFallback = () => (
  <div className="w-full h-[320px] bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] flex flex-col items-center justify-center gap-3 font-mono">
    <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
    <span className="text-xs text-zinc-500 font-bold">Initializing Canvas Vector Stage...</span>
  </div>
);

const PaperStageMeasurement = dynamic(() => import("./PaperStageMeasurement"), {
  ssr: false,
  loading: StageFallback,
});
const PaperStageRadianSI = dynamic(() => import("./PaperStageRadianSI"), {
  ssr: false,
  loading: StageFallback,
});
const PaperStageDimensionalTree = dynamic(() => import("./PaperStageDimensionalTree"), {
  ssr: false,
  loading: StageFallback,
});
const PaperStageHomogeneityScale = dynamic(() => import("./PaperStageHomogeneityScale"), {
  ssr: false,
  loading: StageFallback,
});
const PaperStagePendulumDerivation = dynamic(() => import("./PaperStagePendulumDerivation"), {
  ssr: false,
  loading: StageFallback,
});
const PaperStageVernierCaliper = dynamic(() => import("./PaperStageVernierCaliper"), {
  ssr: false,
  loading: StageFallback,
});

interface ActStory {
  id: number;
  actLabel: string;
  title: string;
  subtitle: string;
  storyTitle: string;
  storyStory: string;
  historicalCase: string;
  examTrap: string;
  summaryBullet: string;
}

const ACTS: ActStory[] = [
  {
    id: 1,
    actLabel: "ACT 01 // FOUNDATION",
    title: "The Measurement Mystery & The Fundamental Axiom",
    subtitle: "Why numbers without units are meaningless illusions: Q = n × u",
    storyTitle: "The Tale of the King's Arm & The Calibrated Rod",
    storyStory:
      "Imagine an ancient empire where trade spans across seas. One merchant offers '5' of silk for '3' of gold. What does 5 mean? If the king's arm is long, 5 cubits yields fortune; if short, disaster strikes. Physics begins when we realize a measurement is never a standalone number—it is always a ratio comparison against an agreed invariant standard.",
    historicalCase:
      "In 1999, NASA lost the $125 million Mars Climate Orbiter because one engineering team used Imperial pound-seconds while another used Metric newton-seconds. The spacecraft entered the Martian atmosphere too low and disintegrated—a stark reminder of Q = n × u.",
    examTrap:
      "Since Q is invariant, n₁ × u₁ = n₂ × u₂. If the chosen unit becomes 10 times larger, the numerical value n must become 10 times smaller (n ∝ 1/u).",
    summaryBullet: "Every measurement is Q = n × u. Changing unit changes n inversely.",
  },
  {
    id: 2,
    actLabel: "ACT 02 // SEVEN PILLARS",
    title: "The 7 Invariant Pillars & Circular Radians",
    subtitle: "Deconstructing all matter, charge, and thermal states into 7 fundamental bases",
    storyTitle: "How the Universe is Encoded in Seven Numbers",
    storyStory:
      "Out of millions of physical concepts—from galactic gravitational waves to quantum electron tunneling—everything can be completely described by just 7 fundamental independent dimensions plus 2 supplementary angular definitions. When you swing an arm through space, the radian is not an arbitrary degree; it is the natural ratio of arc length to radius (θ = s/R).",
    historicalCase:
      "Until 2019, the standard kilogram was a platinum-iridium cylinder locked under three glass bell jars in Sèvres, France. Today, all 7 SI units are anchored to universal fundamental constants (Planck's constant h, speed of light c, hyperfine transition of Caesium-133).",
    examTrap:
      "Angle (θ) and Solid Angle (Ω) have units (radian and steradian), but are strictly DIMENSIONLESS [M⁰ L⁰ T⁰]! A quantity can possess a unit without having dimensions, but cannot have dimensions without a unit.",
    summaryBullet: "7 SI bases generate all classical physics; angles are dimensionless ratios.",
  },
  {
    id: 3,
    actLabel: "ACT 03 // GENETIC CODE",
    title: "Dimensional Synthesis: The DNA of Physical Quantities",
    subtitle: "Expressing force, energy, viscosity, and constants as [M^a L^b T^c]",
    storyTitle: "The Periodic Table of Physical Dimensions",
    storyStory:
      "Just as 118 chemical elements form every chemical compound, three prime dimensions—Mass [M], Length [L], and Time [T]—combine to create the mechanics of the cosmos. Force is mass accelerating: [M L T⁻²]. Work is force across distance: [M L² T⁻²]. Power is energy per second: [M L² T⁻³]. By inspecting powers (a, b, c), a physicist instantly identifies what a quantity represents.",
    historicalCase:
      "In 1947, British physicist G.I. Taylor calculated the secret explosive yield of the Trinity nuclear bomb from unclassified declassified high-speed photos by applying dimensional analysis on energy E, air density ρ, and blast radius R.",
    examTrap:
      "Work and Torque share identical dimensions [M L² T⁻²], but are fundamentally different physical concepts (Work is a scalar dot product, Torque is an axial rotational vector cross product). Same dimensions do not guarantee identical physics!",
    summaryBullet: "Every mechanical quantity resolves into unique powers of [M^a L^b T^c].",
  },
  {
    id: 4,
    actLabel: "ACT 04 // BALANCE OF TRUTH",
    title: "The Principle of Homogeneity: The Invariance Rule",
    subtitle: "You cannot add kilograms to seconds. Every term in an equation must balance.",
    storyTitle: "The Cosmic Beam Balance Scale",
    storyStory:
      "In mathematics, you can add 5 + 3 = 8. In physics, if you write 5 kg + 3 seconds, nature laughs at the absurdity. The Principle of Homogeneity dictates that physical quantities of different dimensions can NEVER be added or subtracted. In any valid equation A + B = C, [A] = [B] = [C]. Furthermore, arguments of functions like sin(kx - ωt) or exp(-αt) must be completely dimensionless.",
    historicalCase:
      "Theoretical physicists routinely verify scratch derivations using dimensional checks. If an expression for orbital velocity yields [L T⁻²] (acceleration) instead of [L T⁻¹] (velocity), the equation is discarded before a single calculation is run.",
    examTrap:
      "Homogeneity is necessary but NOT sufficient: Dimensional consistency proves an equation is mathematically plausible, but cannot verify dimensionless numeric constants (e.g. 1/2 in s = ut + 1/2 at²).",
    summaryBullet: "Terms separated by +, −, or = must possess identical dimensional formulas.",
  },
  {
    id: 5,
    actLabel: "ACT 05 // DEDUCTION",
    title: "Lord Rayleigh's Method: Deriving Physical Laws",
    subtitle: "How dimensional analysis deduced the time period of a simple pendulum: T = 2π√(L/g)",
    storyTitle: "The Bob that Ignored its Weight",
    storyStory:
      "Imagine you are Galileo observing the swinging chandeliers of Pisa Cathedral. Does the time of a swing depend on how heavy the lamp is? We hypothesize that Period T depends on length L, gravitational acceleration g, and mass m: T = k · m^a · L^b · g^c. Balancing dimensions reveals a stunning truth: the mass power 'a' is identically ZERO! The swing tempo is completely independent of mass.",
    historicalCase:
      "Lord Rayleigh and later fluid dynamicist Osborne Reynolds derived fundamental laws of turbulence and drag solely through dimensional grouping, birthing the famous Reynolds number and Rayleigh scattering.",
    examTrap:
      "Dimensional derivation fails when a quantity depends on more than 3 independent variables in mechanics (since we only have 3 equations: M, L, T). It also cannot determine dimensionless constants like 2π.",
    summaryBullet: "Equating powers [M], [L], [T] yields algebraic relations for physical powers.",
  },
  {
    id: 6,
    actLabel: "ACT 06 // UNCERTAINTY",
    title: "The Imperfect World: Precision, Vernier & Error Propagation",
    subtitle: "Real measurements always carry uncertainty. Least Count = 1 MSD − 1 VSD = 0.1 mm",
    storyTitle: "The French Inventor Pierre Vernier & The Caliper",
    storyStory:
      "In 1631, mathematician Pierre Vernier invented an ingenious sliding scale: by dividing 9 millimeters into 10 vernier divisions, human eyes can detect fractional alignments down to 0.1 mm without needing microscopes. But every measurement tool has a limit—the Least Count. When physical quantities multiply (Z = A² · B / C), percentage errors accumulate as ΔZ/Z = 2(ΔA/A) + (ΔB/B) + (ΔC/C).",
    historicalCase:
      "In industrial microchip lithography and high-precision rocket nozzle manufacturing, tolerance errors of 0.05 mm can cause catastrophic fuel combustion instability.",
    examTrap:
      "In error propagation formulas, errors ALWAYS ADD, NEVER SUBTRACT! In Z = A / B, the relative error is ΔZ/Z = (ΔA/A) + (ΔB/B), not minus.",
    summaryBullet: "Least count limits precision; relative errors additively compound with powers.",
  },
];

export default function UnitsStorySlideshow() {
  const [activeActIndex, setActiveActIndex] = useState<number>(0);
  const currentAct = ACTS[activeActIndex];

  // Keyboard navigation (ArrowLeft & ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveActIndex((prev) => Math.min(ACTS.length - 1, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setActiveActIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Top Story Slideshow Header & Navigator Bar */}
      <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-zinc-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black text-white">
                Interactive Story Slideshow
              </span>
              <span className="font-mono text-xs font-bold text-zinc-500">
                Chapter 01 // Class XI
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-mono font-bold text-zinc-900 mt-1">
              Units, Dimensions & Measurement Theory
            </h2>
          </div>

          {/* Act Progress Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {ACTS.map((act, idx) => (
              <button
                key={act.id}
                onClick={() => setActiveActIndex(idx)}
                className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${
                  idx === activeActIndex
                    ? "bg-black text-white border-black shadow-[2px_2px_0px_#000] -translate-y-0.5"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-300"
                }`}
              >
                Act {act.id}
              </button>
            ))}
          </div>
        </div>

        {/* Current Act Subheader Banner */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
              {currentAct.actLabel}
            </span>
            <h3 className="text-lg sm:text-xl font-mono font-bold text-zinc-900 mt-1">
              {currentAct.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-zinc-600 mt-0.5">
              {currentAct.subtitle}
            </p>
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveActIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeActIndex === 0}
              className={`px-3.5 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${
                activeActIndex === 0
                  ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                  : "bg-white hover:bg-zinc-100 text-zinc-900 border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none"
              }`}
            >
              ← Previous Act
            </button>
            <button
              onClick={() =>
                setActiveActIndex((prev) => Math.min(ACTS.length - 1, prev + 1))
              }
              disabled={activeActIndex === ACTS.length - 1}
              className={`px-3.5 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${
                activeActIndex === ACTS.length - 1
                  ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                  : "bg-black hover:bg-zinc-800 text-white border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none"
              }`}
            >
              Next Act →
            </button>
          </div>
        </div>
      </div>

      {/* Act Narrative Box */}
      <div className="bg-amber-50/70 border-2 border-amber-300 rounded-xl p-4 sm:p-5 shadow-[4px_4px_0px_#f59e0b]">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-base">📜</span>
          <h4 className="font-mono font-bold text-sm text-amber-950 uppercase tracking-wide">
            Narrative Exposition: {currentAct.storyTitle}
          </h4>
        </div>
        <p className="text-xs sm:text-sm font-mono text-amber-900 leading-relaxed">
          {currentAct.storyStory}
        </p>
      </div>

      {/* THE INTERACTIVE PAPER.JS STAGE (Dynamic for Current Act) */}
      <div className="w-full">
        {activeActIndex === 0 && <PaperStageMeasurement />}
        {activeActIndex === 1 && <PaperStageRadianSI />}
        {activeActIndex === 2 && <PaperStageDimensionalTree />}
        {activeActIndex === 3 && <PaperStageHomogeneityScale />}
        {activeActIndex === 4 && <PaperStagePendulumDerivation />}
        {activeActIndex === 5 && <PaperStageVernierCaliper />}
      </div>

      {/* Pedagogical Deep Dive & Exam Trap Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Real-World Historical Case */}
        <div className="bg-white border-2 border-black rounded-xl p-4 sm:p-5 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">🚀</span>
            <h5 className="font-mono font-bold text-xs uppercase tracking-wide text-zinc-900">
              Historical & Real-World Reality Check
            </h5>
          </div>
          <p className="font-mono text-xs sm:text-sm text-zinc-700 leading-relaxed">
            {currentAct.historicalCase}
          </p>
        </div>

        {/* Competitive Exam Trap (JEE / NEET Focus) */}
        <div className="bg-rose-50/80 border-2 border-rose-300 rounded-xl p-4 sm:p-5 shadow-[4px_4px_0px_#f43f5e]">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">⚠️</span>
            <h5 className="font-mono font-bold text-xs uppercase tracking-wide text-rose-900">
              Exam Trap & Misconception Alert
            </h5>
          </div>
          <p className="font-mono text-xs sm:text-sm text-rose-950 leading-relaxed">
            {currentAct.examTrap}
          </p>
        </div>
      </div>

      {/* Act Summary Footer & Navigation shortcut banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-100 border border-zinc-300 rounded-lg p-3 sm:p-4 text-xs font-mono">
        <div className="flex items-center gap-2 text-zinc-800">
          <span className="font-bold text-indigo-700">Act {currentAct.id} Key Takeaway:</span>
          <span>{currentAct.summaryBullet}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-zinc-500 hidden md:inline">Use keyboard ← → to change slides</span>
          <button
            onClick={() => {
              if (activeActIndex < ACTS.length - 1) {
                setActiveActIndex(activeActIndex + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                setActiveActIndex(0);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="px-3 py-1 bg-black text-white rounded font-bold hover:bg-zinc-800 transition-colors"
          >
            {activeActIndex < ACTS.length - 1 ? `Proceed to Act ${activeActIndex + 2} →` : "Restart Slideshow ↺"}
          </button>
        </div>
      </div>
    </div>
  );
}

