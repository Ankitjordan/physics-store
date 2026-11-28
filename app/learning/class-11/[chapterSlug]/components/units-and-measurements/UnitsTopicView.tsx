"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

const StageFallback = () => (
  <div className="w-full h-[340px] bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] flex flex-col items-center justify-center gap-3 font-mono">
    <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
    <span className="text-xs text-zinc-500 font-bold">Initializing Interactive Caliper...</span>
  </div>
);

const PaperStageVernierCaliper = dynamic(() => import("./PaperStageVernierCaliper"), {
  ssr: false,
  loading: StageFallback,
});

interface TopicData {
  id: number;
  title: string;
  tag: string;
  subtitle: string;
}

const TOPICS: TopicData[] = [
  {
    id: 1,
    tag: "Topic 01 // Foundation",
    title: "The SI System & Fundamental Measurement",
    subtitle: "Understanding Q = n × u, the 7 Invariant Base Standards, and Dimensionless Radians",
  },
  {
    id: 2,
    tag: "Topic 02 // Analytical",
    title: "Dimensional Analysis & Principle of Homogeneity",
    subtitle: "Decoding the genetic DNA of physical laws, balancing terms, and deriving formulas",
  },
  {
    id: 3,
    tag: "Topic 03 // Laboratory",
    title: "Precision Instruments: Vernier Caliper & Error Analysis",
    subtitle: "Measuring with 0.1 mm precision, reading coincidences, and calibrating zero error",
  },
];

export default function UnitsTopicView() {
  const [activeTopicIdx, setActiveTopicIdx] = useState<number>(0);
  const currentTopic = TOPICS[activeTopicIdx];

  const handlePrev = () => {
    setActiveTopicIdx((prev) => Math.max(0, prev - 1));
    window.scrollTo({ top: 220, behavior: "smooth" });
  };

  const handleNext = () => {
    setActiveTopicIdx((prev) => Math.min(TOPICS.length - 1, prev + 1));
    window.scrollTo({ top: 220, behavior: "smooth" });
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Topic Switcher Bar */}
      <div className="bg-white border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-zinc-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black text-white">
              Course Syllabus
            </span>
            <span className="text-xs text-zinc-500 font-bold">
              Topic {activeTopicIdx + 1} of {TOPICS.length}
            </span>
          </div>

          {/* Quick topic jump pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {TOPICS.map((topic, idx) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  setActiveTopicIdx(idx);
                  window.scrollTo({ top: 220, behavior: "smooth" });
                }}
                className={`px-3 py-1 text-xs font-bold rounded-lg border transition-all ${
                  idx === activeTopicIdx
                    ? "bg-black text-white border-black shadow-[2px_2px_0px_#000] -translate-y-0.5"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-300"
                }`}
              >
                Topic {topic.id}
              </button>
            ))}
          </div>
        </div>

        {/* Current Topic Header & Top Nav Buttons */}
        <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
              {currentTopic.tag}
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-black mt-1 tracking-tight">
              {currentTopic.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 mt-0.5">
              {currentTopic.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeTopicIdx === 0}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                activeTopicIdx === 0
                  ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                  : "bg-white hover:bg-zinc-100 text-black border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none"
              }`}
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeTopicIdx === TOPICS.length - 1}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                activeTopicIdx === TOPICS.length - 1
                  ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
                  : "bg-black hover:bg-zinc-800 text-white border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none"
              }`}
            >
              Next Topic →
            </button>
          </div>
        </div>
      </div>

      {/* TOPIC 1: THE SI SYSTEM & MEASUREMENT */}
      {activeTopicIdx === 0 && (
        <div className="space-y-6">
          {/* Section 1: The Measurement Axiom */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">1.1</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                The Fundamental Axiom of Measurement: Q = n × u
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              In physics, a measurement of any physical quantity <span className="font-bold">Q</span> is never a bare number. It is fundamentally a ratio comparison against an agreed invariant standard unit <span className="font-bold">u</span>:
            </p>

            <div className="p-3 bg-zinc-50 border-2 border-black rounded-lg text-center font-bold text-sm text-black shadow-[2px_2px_0px_#000]">
              Q = n₁ · u₁ = n₂ · u₂ = Constant
            </div>

            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              Because the magnitude of quantity <span className="font-bold">Q</span> is invariant, the numerical value <span className="font-bold">n</span> is inversely proportional to the magnitude of the unit <span className="font-bold">u</span> (<span className="font-bold text-blue-700">n ∝ 1/u</span>). If you measure a rod with meters instead of centimeters, the unit is 100 times larger, so the numerical count is 100 times smaller.
            </p>

            {/* Historical Cautionary Note */}
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg text-xs text-amber-900 leading-relaxed">
              <span className="font-bold text-amber-950">Real-World Case (NASA 1999): </span>
              The $125 million Mars Climate Orbiter was lost because one engineering team calculated thruster impulse in Imperial pound-seconds while the spacecraft computer expected SI newton-seconds. A mismatch in <span className="font-bold">u</span> caused the orbiter to disintegrate in the Martian atmosphere.
            </div>
          </div>

          {/* Section 2: The 7 SI Base Units */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">1.2</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                The Seven Fundamental Base Units (SI)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              Every mechanical, thermal, electrical, and optical phenomenon in classical physics can be synthesized from exactly seven independent fundamental units:
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-zinc-300 rounded-lg">
                <thead className="bg-zinc-100 text-black font-extrabold border-b border-zinc-300">
                  <tr>
                    <th className="p-2.5">Base Quantity</th>
                    <th className="p-2.5">SI Unit Name</th>
                    <th className="p-2.5">Symbol</th>
                    <th className="p-2.5">Dimension</th>
                    <th className="p-2.5">Modern Standard Anchor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-800">
                  <tr>
                    <td className="p-2.5 font-bold">Length</td>
                    <td className="p-2.5">metre</td>
                    <td className="p-2.5 font-mono font-bold">m</td>
                    <td className="p-2.5 font-mono font-bold">[L]</td>
                    <td className="p-2.5">Distance light travels in 1/299,792,458 s</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Mass</td>
                    <td className="p-2.5">kilogram</td>
                    <td className="p-2.5 font-mono font-bold">kg</td>
                    <td className="p-2.5 font-mono font-bold">[M]</td>
                    <td className="p-2.5">Defined by fixing Planck constant h = 6.626×10⁻³⁴ J·s</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Time</td>
                    <td className="p-2.5">second</td>
                    <td className="p-2.5 font-mono font-bold">s</td>
                    <td className="p-2.5 font-mono font-bold">[T]</td>
                    <td className="p-2.5">9,192,631,770 periods of Caesium-133 radiation</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Electric Current</td>
                    <td className="p-2.5">ampere</td>
                    <td className="p-2.5 font-mono font-bold">A</td>
                    <td className="p-2.5 font-mono font-bold">[I] or [A]</td>
                    <td className="p-2.5">Defined by elementary charge e = 1.602×10⁻¹⁹ C</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Thermodynamic Temp</td>
                    <td className="p-2.5">kelvin</td>
                    <td className="p-2.5 font-mono font-bold">K</td>
                    <td className="p-2.5 font-mono font-bold">[K] or [θ]</td>
                    <td className="p-2.5">Boltzmann constant k = 1.380×10⁻²³ J/K</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Amount of Substance</td>
                    <td className="p-2.5">mole</td>
                    <td className="p-2.5 font-mono font-bold">mol</td>
                    <td className="p-2.5 font-mono font-bold">[mol]</td>
                    <td className="p-2.5">Avogadro constant N_A = 6.022×10²³ mol⁻¹</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold">Luminous Intensity</td>
                    <td className="p-2.5">candela</td>
                    <td className="p-2.5 font-mono font-bold">cd</td>
                    <td className="p-2.5 font-mono font-bold">[cd]</td>
                    <td className="p-2.5">Luminous efficacy of 540×10¹² Hz radiation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3: Supplementary Units (Radian & Steradian) */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">1.3</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Supplementary Angular Units: Radians &amp; Steradians
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-zinc-50 border border-zinc-300 rounded-lg space-y-2">
                <span className="font-extrabold text-black text-sm block">1. Plane Angle (Radian, rad)</span>
                <p className="text-xs text-zinc-700 leading-relaxed">
                  Defined as the ratio of subtended arc length <span className="font-bold">s</span> to radius <span className="font-bold">R</span>:
                </p>
                <div className="p-2 bg-white border border-zinc-200 rounded font-bold text-center text-xs text-indigo-700">
                  θ = s / R  (1 rad ≈ 57.3°, 2π rad = 360°)
                </div>
                <p className="text-[11px] text-zinc-600">
                  Since arc length is [L] and radius is [L], <span className="font-bold text-black">[θ] = [L]/[L] = [M⁰ L⁰ T⁰]</span>.
                </p>
              </div>

              <div className="p-4 bg-zinc-50 border border-zinc-300 rounded-lg space-y-2">
                <span className="font-extrabold text-black text-sm block">2. Solid Angle (Steradian, sr)</span>
                <p className="text-xs text-zinc-700 leading-relaxed">
                  Defined as the ratio of spherical surface area <span className="font-bold">A</span> to radius squared <span className="font-bold">R²</span>:
                </p>
                <div className="p-2 bg-white border border-zinc-200 rounded font-bold text-center text-xs text-emerald-700">
                  Ω = A / R²  (Complete sphere = 4π sr)
                </div>
                <p className="text-[11px] text-zinc-600">
                  Since area is [L²] and radius squared is [L²], <span className="font-bold text-black">[Ω] = [L²]/[L²] = [M⁰ L⁰ T⁰]</span>.
                </p>
              </div>
            </div>

            {/* Exam Trap */}
            <div className="p-3 bg-rose-50 border-2 border-rose-300 rounded-lg text-xs text-rose-950 leading-relaxed shadow-[2px_2px_0px_#f43f5e]">
              <span className="font-bold">Crucial Exam Trap (JEE / NEET / CBSE): </span>
              A physical quantity can have <span className="font-bold underline">units</span> without having <span className="font-bold underline">dimensions</span> (e.g. angle has unit radian, but is dimensionless). However, a quantity can <span className="font-bold underline">never</span> have dimensions without having a unit!
            </div>
          </div>
        </div>
      )}

      {/* TOPIC 2: DIMENSIONAL ANALYSIS */}
      {activeTopicIdx === 1 && (
        <div className="space-y-6">
          {/* Section 1: Dimensions of Physical Quantities */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">2.1</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Dimensions &amp; The Dimensional Formula [M^a L^b T^c]
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              The <span className="font-bold">dimensions</span> of a physical quantity are the powers to which fundamental units are raised to represent that quantity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">VELOCITY [v]</span>
                <span className="font-mono font-extrabold text-black text-sm">[M⁰ L¹ T⁻¹]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Displacement / Time</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">ACCELERATION [a]</span>
                <span className="font-mono font-extrabold text-black text-sm">[M⁰ L¹ T⁻²]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Velocity / Time</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">FORCE [F]</span>
                <span className="font-mono font-extrabold text-blue-700 text-sm">[M¹ L¹ T⁻²]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Mass × Acceleration</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">WORK / ENERGY [W]</span>
                <span className="font-mono font-extrabold text-emerald-700 text-sm">[M¹ L² T⁻²]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Force × Displacement</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">POWER [P]</span>
                <span className="font-mono font-extrabold text-black text-sm">[M¹ L² T⁻³]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Work / Time</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">PRESSURE / STRESS</span>
                <span className="font-mono font-extrabold text-black text-sm">[M¹ L⁻¹ T⁻²]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Force / Area</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">GRAV. CONSTANT [G]</span>
                <span className="font-mono font-extrabold text-indigo-700 text-sm">[M⁻¹ L³ T⁻²]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">F · r² / m₁m₂</span>
              </div>
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                <span className="font-bold block text-zinc-500 text-[10px]">VISCOSITY [η]</span>
                <span className="font-mono font-extrabold text-purple-700 text-sm">[M¹ L⁻¹ T⁻¹]</span>
                <span className="block text-[10px] text-zinc-600 mt-1">Stokes Law F/(6πηrv)</span>
              </div>
            </div>
          </div>

          {/* Section 2: Principle of Homogeneity */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">2.2</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                The Principle of Homogeneity of Dimensions
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              In mathematics, 5 + 3 = 8. But in physics, you cannot add 5 kilograms to 3 seconds. The <span className="font-bold">Principle of Homogeneity</span> states:
            </p>

            <div className="p-4 bg-zinc-50 border-2 border-black rounded-lg text-xs leading-relaxed space-y-2">
              <div className="font-bold text-black text-sm">
                In any valid physical equation: [LHS Term] = [RHS Term 1] = [RHS Term 2]
              </div>
              <div className="text-zinc-700">
                Example: <span className="font-bold font-mono">s = u·t + ½ a·t²</span>
                <br />
                • Term [s] = <span className="font-bold">[L]</span>
                <br />
                • Term [u·t] = <span className="font-bold">[L T⁻¹] · [T] = [L]</span>
                <br />
                • Term [½ a·t²] = <span className="font-bold">[L T⁻²] · [T²] = [L]</span>
                <br />
                Since each term has dimensions of Length <span className="font-bold">[L]</span>, the equation is dimensionally consistent!
              </div>
            </div>

            {/* Invariance rules */}
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg text-xs text-amber-900 leading-relaxed">
              <span className="font-bold text-amber-950">Important Rule for Functions: </span>
              Arguments of trigonometric functions (e.g., <span className="font-bold font-mono">sin(kx - ωt)</span>), exponential functions (<span className="font-bold font-mono">e^(-αt)</span>), and logarithmic functions must always be strictly <span className="font-bold">dimensionless</span>! Thus, <span className="font-mono">[k] = [1/x] = [L⁻¹]</span> and <span className="font-mono">[ω] = [1/t] = [T⁻¹]</span>.
            </div>
          </div>

          {/* Section 3: Lord Rayleigh's Method (Deriving Laws) */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">2.3</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Deriving Physical Laws: Lord Rayleigh's Method
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              Dimensional analysis allows us to deduce how a quantity depends on other variables without solving complex differential equations.
            </p>

            <div className="p-4 bg-zinc-50 border border-zinc-300 rounded-lg text-xs space-y-2">
              <span className="font-bold text-black text-sm block">Case Study: Time Period of a Simple Pendulum</span>
              <p className="text-zinc-700">
                Assume period <span className="font-bold">T</span> depends on bob mass <span className="font-bold">m</span>, string length <span className="font-bold">L</span>, and gravity <span className="font-bold">g</span>:
              </p>
              <div className="p-2 bg-white rounded border border-zinc-200 font-mono text-center">
                T = k · m^a · L^b · g^c
              </div>
              <div className="space-y-1 text-zinc-700 pt-1">
                <div>1. Write dimensional equation: <span className="font-mono font-bold">[M⁰ L⁰ T¹] = [M]^a · [L]^b · [L T⁻²]^c = [M^a L^(b+c) T^(-2c)]</span></div>
                <div>2. Equate powers of M: <span className="font-bold text-rose-600">a = 0</span> (The period is completely independent of the bob's mass!)</div>
                <div>3. Equate powers of T: <span className="font-mono">-2c = 1 ⟹ c = -½</span></div>
                <div>4. Equate powers of L: <span className="font-mono">b + c = 0 ⟹ b = ½</span></div>
                <div className="pt-2 font-bold text-black text-sm">
                  ⟹ T = k · L^(½) · g^(-½) = k · √(L / g)
                </div>
              </div>
            </div>

            {/* Limitations Callout */}
            <div className="p-3 bg-zinc-100 border border-zinc-300 rounded-lg text-xs text-zinc-700 leading-relaxed">
              <span className="font-bold text-black">Limitations of Dimensional Analysis: </span>
              1. Cannot determine the dimensionless numerical constant <span className="font-bold font-mono">k = 2π</span>.
              2. Cannot derive relations involving sum/difference of terms (e.g. <span className="font-mono">s = ut + ½at²</span>).
              3. Fails if a mechanical quantity depends on more than 3 independent variables (since we only have three equations: M, L, T).
            </div>
          </div>
        </div>
      )}

      {/* TOPIC 3: MEASURING INSTRUMENTS & VERNIER CALIPER (With Draggable Lab!) */}
      {activeTopicIdx === 2 && (
        <div className="space-y-6">
          {/* Section 1: Pierre Vernier's Principle */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">3.1</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Pierre Vernier's Principle &amp; Least Count Derivation
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
              A standard millimeter ruler can only read down to 1 mm. To measure fractions of a millimeter without optical magnification, Pierre Vernier (1631) designed a sliding scale where <span className="font-bold">n divisions of the Vernier scale equal (n − 1) divisions of the Main scale</span>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                <span className="font-bold text-black text-xs block">Least Count (LC) Formula:</span>
                <div className="p-2 bg-white rounded border border-zinc-200 font-mono font-bold text-emerald-800 text-center">
                  LC = 1 MSD − 1 VSD
                </div>
                <p className="text-zinc-600">
                  In a standard metric caliper:
                  <br />
                  • 1 Main Scale Division (MSD) = 1 mm
                  <br />
                  • 10 Vernier Divisions (VSD) = 9 MSD = 9 mm
                  <br />
                  • 1 VSD = 9/10 mm = 0.9 mm
                  <br />
                  <span className="font-bold text-black">• LC = 1.0 mm − 0.9 mm = 0.1 mm (0.01 cm)</span>
                </p>
              </div>

              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                <span className="font-bold text-black text-xs block">Total Measurement Formula:</span>
                <div className="p-2 bg-white rounded border border-zinc-200 font-mono font-bold text-indigo-800 text-center">
                  Total = MSR + (VSR × LC) − Zero Error
                </div>
                <p className="text-zinc-600">
                  • <span className="font-bold">MSR (Main Scale Reading):</span> The last whole millimeter division passed by the Vernier zero line.
                  <br />
                  • <span className="font-bold">VSR (Vernier Scale Reading):</span> The division line on the Vernier scale that aligns exactly with any line on the Main scale.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Interactive Draggable Vernier Caliper Lab */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">3.2</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Live Instrument Laboratory: Drag &amp; Measure
              </h3>
            </div>
            {/* The Draggable Vernier Caliper Simulation */}
            <PaperStageVernierCaliper />
          </div>

          {/* Section 3: Zero Errors & Error Propagation */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b-2 border-zinc-100">
              <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold">3.3</span>
              <h3 className="text-base sm:text-lg font-extrabold text-black">
                Zero Error Corrections &amp; Uncertainty Propagation
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                <span className="font-bold text-black block">1. Positive Zero Error (+e):</span>
                <p className="text-zinc-700 leading-relaxed">
                  When the jaws touch firmly, the Vernier 0 mark lies to the <span className="font-bold">right</span> of the Main Scale 0 mark. The instrument overestimates the reading.
                </p>
                <div className="p-2 bg-white rounded border border-zinc-200 font-mono font-bold text-amber-800 text-center">
                  True Value = Observed Reading − (+e)
                </div>
              </div>

              <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                <span className="font-bold text-black block">2. Negative Zero Error (−e):</span>
                <p className="text-zinc-700 leading-relaxed">
                  When the jaws touch firmly, the Vernier 0 mark lies to the <span className="font-bold">left</span> of the Main Scale 0 mark. The instrument underestimates the reading.
                </p>
                <div className="p-2 bg-white rounded border border-zinc-200 font-mono font-bold text-blue-800 text-center">
                  True Value = Observed Reading − (−e) = Observed + e
                </div>
              </div>
            </div>

            {/* Error Propagation Rules */}
            <div className="p-4 bg-zinc-50 border-2 border-black rounded-lg text-xs space-y-2">
              <span className="font-bold text-black text-sm block">Error Propagation in Multiplication &amp; Powers:</span>
              <p className="text-zinc-700 leading-relaxed">
                If a quantity <span className="font-bold font-mono">Z = A^p · B^q / C^r</span>, the maximum fractional and percentage errors always <span className="font-bold underline">add</span>, never subtract:
              </p>
              <div className="p-2.5 bg-white border border-zinc-300 rounded font-mono font-bold text-center text-rose-700 text-xs">
                (ΔZ / Z) = p · (ΔA / A) + q · (ΔB / B) + r · (ΔC / C)
              </div>
              <p className="text-[11px] text-zinc-600">
                Notice: The quantity raised to the highest power contributes the greatest fractional error to the final result.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000]">
        <button
          type="button"
          onClick={handlePrev}
          disabled={activeTopicIdx === 0}
          className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all ${
            activeTopicIdx === 0
              ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
              : "bg-white hover:bg-zinc-100 text-black border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none"
          }`}
        >
          ← {activeTopicIdx === 0 ? "First Topic" : `Previous: ${TOPICS[activeTopicIdx - 1].title.split("&")[0]}`}
        </button>

        <span className="text-xs font-bold text-zinc-500">
          Topic {activeTopicIdx + 1} of {TOPICS.length}
        </span>

        <button
          type="button"
          onClick={handleNext}
          disabled={activeTopicIdx === TOPICS.length - 1}
          className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all ${
            activeTopicIdx === TOPICS.length - 1
              ? "bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed"
              : "bg-black hover:bg-zinc-800 text-white border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none"
          }`}
        >
          {activeTopicIdx === TOPICS.length - 1 ? "Completed Chapter" : `Next: ${TOPICS[activeTopicIdx + 1].title.split("&")[0]} →`}
        </button>
      </div>
    </div>
  );
}

