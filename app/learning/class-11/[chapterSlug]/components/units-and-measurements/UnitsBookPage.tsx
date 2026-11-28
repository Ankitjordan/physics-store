"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LearningChapter } from "@/lib/learningData";
import { useBookTransition } from "@/components/folio/useBookTransition";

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

interface UnitsBookPageProps {
  chapter: LearningChapter;
  initialPage?: number;
}

const TOPICS = [
  { id: 1, title: "Axioms & SI Units", section: "§ 1" },
  { id: 2, title: "Dimensional Analysis", section: "§ 2" },
  { id: 3, title: "Vernier Caliper Lab", section: "§ 3" },
  { id: 4, title: "Conversions & Errors", section: "§ 4" },
];

export default function UnitsBookPage({
  chapter,
  initialPage = 1,
}: UnitsBookPageProps) {
  const {
    page,
    animationClass,
    goToPage,
    containerRef,
  } = useBookTransition({ totalPages: 4, initialPage });

  const totalPages = 4;

  // Render Page Content
  const renderPageContent = (pageNum: number) => {
    switch (pageNum) {
      case 1:
        return (
          <div className="space-y-6">
            {/* CHAPTER HEADING BANNER (Shown ONLY on Page 1) */}
            <div className="border-b-2 border-black pb-5">
              <div className="flex items-center gap-2 mb-2 font-mono text-xs">
                <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white font-extrabold uppercase">
                  Chapter 01
                </span>
                <span className="text-zinc-600 font-bold uppercase">
                  {chapter.unit} • Class XI Physics
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-mono font-black text-black tracking-tight mb-3">
                Units and Measurements
              </h1>

              <p className="font-mono text-xs sm:text-sm text-zinc-700 leading-relaxed max-w-4xl">
                {chapter.summary}
              </p>

              {/* Fundamental Equations Bar */}
              <div className="mt-4 pt-3 border-t border-zinc-200">
                <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-400 mb-1.5 block tracking-wider">
                  Governing Relations &amp; Axioms
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • Q = n₁ u₁ = n₂ u₂
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • [Force] = [M L T⁻²]
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • [Energy] = [M L² T⁻²]
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • 1 rad = s / R ≈ 57.3°
                  </div>
                </div>
              </div>
            </div>

            {/* TOPIC 1: The Measurement Axiom */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 1.1
                </span>
                <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  The Fundamental Axiom of Measurement: Q = n × u
                </h2>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-800 leading-relaxed">
                Measurement is fundamentally a ratio comparison against an agreed invariant standard unit <span className="font-bold">u</span>. The magnitude of any physical quantity <span className="font-bold">Q</span> is expressed as:
              </p>

              <div className="p-3 bg-zinc-50 border-2 border-black rounded-lg text-center font-mono font-bold text-sm text-black shadow-[2px_2px_0px_#000]">
                Q = n₁ · u₁ = n₂ · u₂ = Constant &nbsp;⟹&nbsp; n ∝ 1/u
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-700 leading-relaxed">
                Because <span className="font-bold">Q</span> is constant, if a larger unit is chosen, the numerical value <span className="font-bold">n</span> must decrease proportionally. Measuring a table with meters instead of centimeters increases the unit size by 100, reducing the count by 100.
              </p>

              {/* NASA Case Study Box */}
              <div className="p-3 bg-amber-50/80 border border-amber-300 rounded-lg text-xs font-mono text-amber-900 leading-relaxed">
                <span className="font-bold text-amber-950">Historical Note (NASA 1999): </span>
                The $125M Mars Climate Orbiter was lost when Lockheed Martin's ground software reported impulse in Imperial pound-seconds while NASA navigation expected SI newton-seconds. The mismatched unit caused the probe to enter Mars atmosphere at lethal depth.
              </div>
            </section>

            {/* The 7 SI Base Units */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 1.2
                </span>
                <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  The Seven Fundamental Base Units (SI System)
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border border-zinc-300 rounded-lg">
                  <thead className="bg-zinc-100 text-black font-extrabold border-b border-zinc-300">
                    <tr>
                      <th className="p-2.5">Base Quantity</th>
                      <th className="p-2.5">Unit Name</th>
                      <th className="p-2.5">Symbol</th>
                      <th className="p-2.5">Dimension</th>
                      <th className="p-2.5">Definition Standard</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-zinc-800">
                    <tr>
                      <td className="p-2.5 font-bold">Length</td>
                      <td className="p-2.5">metre</td>
                      <td className="p-2.5 font-bold text-black">m</td>
                      <td className="p-2.5 font-bold text-blue-700">[L]</td>
                      <td className="p-2.5">Distance light travels in 1/299,792,458 s</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Mass</td>
                      <td className="p-2.5">kilogram</td>
                      <td className="p-2.5 font-bold text-black">kg</td>
                      <td className="p-2.5 font-bold text-blue-700">[M]</td>
                      <td className="p-2.5">Anchored by fixing Planck constant h = 6.626×10⁻³⁴ J·s</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Time</td>
                      <td className="p-2.5">second</td>
                      <td className="p-2.5 font-bold text-black">s</td>
                      <td className="p-2.5 font-bold text-blue-700">[T]</td>
                      <td className="p-2.5">9,192,631,770 cycles of Caesium-133 hyperfine transition</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Electric Current</td>
                      <td className="p-2.5">ampere</td>
                      <td className="p-2.5 font-bold text-black">A</td>
                      <td className="p-2.5 font-bold text-blue-700">[I] or [A]</td>
                      <td className="p-2.5">Defined by elementary charge e = 1.602×10⁻¹⁹ C</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Thermodynamic Temp</td>
                      <td className="p-2.5">kelvin</td>
                      <td className="p-2.5 font-bold text-black">K</td>
                      <td className="p-2.5 font-bold text-blue-700">[K]</td>
                      <td className="p-2.5">Boltzmann constant k = 1.380×10⁻²³ J/K</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Amount of Substance</td>
                      <td className="p-2.5">mole</td>
                      <td className="p-2.5 font-bold text-black">mol</td>
                      <td className="p-2.5 font-bold text-blue-700">[mol]</td>
                      <td className="p-2.5">Avogadro constant N_A = 6.022×10²³ mol⁻¹</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Luminous Intensity</td>
                      <td className="p-2.5">candela</td>
                      <td className="p-2.5 font-bold text-black">cd</td>
                      <td className="p-2.5 font-bold text-blue-700">[cd]</td>
                      <td className="p-2.5">Luminous efficacy of monochromatic 540×10¹² Hz source</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Supplementary Angular Units */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 1.3
                </span>
                <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Supplementary Units: Radian &amp; Steradian
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-extrabold text-black block">1. Plane Angle (Radian, rad):</span>
                  <p className="text-zinc-700">Ratio of arc length <span className="font-bold">s</span> to radius <span className="font-bold">R</span>:</p>
                  <div className="p-1.5 bg-white border border-zinc-200 rounded font-bold text-center text-indigo-700">
                    θ = s / R &nbsp;(1 rad ≈ 57.3°, 2π rad = 360°)
                  </div>
                  <span className="text-[10px] text-zinc-500 block">[θ] = [L]/[L] = [M⁰ L⁰ T⁰] (Dimensionless)</span>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-extrabold text-black block">2. Solid Angle (Steradian, sr):</span>
                  <p className="text-zinc-700">Ratio of intercepted spherical area <span className="font-bold">A</span> to <span className="font-bold">R²</span>:</p>
                  <div className="p-1.5 bg-white border border-zinc-200 rounded font-bold text-center text-emerald-700">
                    Ω = A / R² &nbsp;(Full sphere = 4π sr)
                  </div>
                  <span className="text-[10px] text-zinc-500 block">[Ω] = [L²]/[L²] = [M⁰ L⁰ T⁰] (Dimensionless)</span>
                </div>
              </div>

              <div className="p-3 bg-rose-50 border-2 border-rose-300 rounded-lg text-xs font-mono text-rose-950">
                <span className="font-bold">Exam Trap: </span>
                A quantity can possess <span className="font-bold underline">units</span> without having <span className="font-bold underline">dimensions</span> (like radians). But a quantity can <span className="font-bold underline">never</span> possess dimensions without having a unit.
              </div>
            </section>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {/* Page Header (No chapter heading on Page 2) */}
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                Topic 02 // Analytical Physics
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Dimensional Analysis &amp; Principle of Homogeneity
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Deconstructing physics into fundamental powers [M^a L^b T^c] and balancing algebraic terms.
              </p>
            </div>

            {/* Section 2.1: Derived Dimensions */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 2.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Dimensional Formulas of Mechanical Quantities
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">VELOCITY</span>
                  <span className="text-sm font-bold text-black">[M⁰ L¹ T⁻¹]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">Displacement / Time</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">ACCELERATION</span>
                  <span className="text-sm font-bold text-black">[M⁰ L¹ T⁻²]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">Velocity / Time</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">FORCE</span>
                  <span className="text-sm font-bold text-blue-700">[M¹ L¹ T⁻²]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">Mass × Accel</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">WORK / ENERGY</span>
                  <span className="text-sm font-bold text-emerald-700">[M¹ L² T⁻²]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">Force × Distance</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">POWER</span>
                  <span className="text-sm font-bold text-black">[M¹ L² T⁻³]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">Work / Time</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">PRESSURE</span>
                  <span className="text-sm font-bold text-black">[M¹ L⁻¹ T⁻²]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">Force / Area</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">GRAV. CONSTANT (G)</span>
                  <span className="text-sm font-bold text-indigo-700">[M⁻¹ L³ T⁻²]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">F·r² / m²</span>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="text-[10px] text-zinc-500 block font-bold">VISCOSITY (η)</span>
                  <span className="text-sm font-bold text-purple-700">[M¹ L⁻¹ T⁻¹]</span>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">F / (6πηrv)</span>
                </div>
              </div>
            </section>

            {/* Section 2.2: Principle of Homogeneity */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 2.2
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  The Principle of Homogeneity
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-800 leading-relaxed">
                In physics, only quantities with identical dimensions can be added or subtracted. For any physical equation <span className="font-bold">A + B = C</span>, it is strictly required that:
              </p>

              <div className="p-3.5 bg-zinc-50 border-2 border-black rounded-lg font-mono text-xs space-y-1.5">
                <div className="font-bold text-black text-sm text-center">
                  [A] = [B] = [C]
                </div>
                <div className="text-zinc-700 pt-1 border-t border-zinc-200">
                  Example: In kinematic displacement <span className="font-bold">s = u·t + ½ a·t²</span>:
                  <br />
                  • [s] = <span className="font-bold text-black">[L]</span>
                  <br />
                  • [u·t] = [L T⁻¹] · [T] = <span className="font-bold text-black">[L]</span>
                  <br />
                  • [½ a·t²] = [L T⁻²] · [T²] = <span className="font-bold text-black">[L]</span>
                  <br />
                  All terms have dimension [L], proving dimensional homogeneity!
                </div>
              </div>

              {/* Function argument dimensionless rule */}
              <div className="p-3 bg-amber-50/80 border border-amber-300 rounded-lg text-xs font-mono text-amber-900 leading-relaxed">
                <span className="font-bold text-amber-950">Mathematical Invariance Rule: </span>
                Any argument passed into trigonometric (<span className="font-bold">sin, cos, tan</span>), exponential (<span className="font-bold">exp</span>), or logarithmic (<span className="font-bold">ln</span>) functions must be dimensionless. In <span className="font-bold">y = A·sin(kx − ωt)</span>, both <span className="font-bold">kx</span> and <span className="font-bold">ωt</span> must equal [M⁰ L⁰ T⁰]. Hence <span className="font-bold">[k] = [L⁻¹]</span> and <span className="font-bold">[ω] = [T⁻¹]</span>.
              </div>
            </section>

            {/* Section 2.3: Deriving Laws (Lord Rayleigh's Method) */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 2.3
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Deriving Physical Laws: Lord Rayleigh's Method
                </h3>
              </div>

              <div className="p-4 bg-zinc-50 border border-zinc-300 rounded-lg text-xs font-mono space-y-2">
                <span className="font-bold text-black text-sm block">Case Study: Simple Pendulum Time Period</span>
                <p className="text-zinc-700">
                  Hypothesize that Period <span className="font-bold">T</span> depends on bob mass <span className="font-bold">m</span>, length <span className="font-bold">L</span>, and gravity <span className="font-bold">g</span>:
                </p>
                <div className="p-2 bg-white rounded border border-zinc-200 text-center font-bold text-black">
                  T = k · m^a · L^b · g^c
                </div>
                <div className="space-y-1 text-zinc-700">
                  <div>1. Substitute dimensions: <span className="font-bold">[M⁰ L⁰ T¹] = [M]^a [L]^b [L T⁻²]^c</span></div>
                  <div>2. Equate mass powers: <span className="font-bold text-rose-600">a = 0</span> (The tempo does not depend on bob weight at all!)</div>
                  <div>3. Equate time powers: <span className="font-bold">−2c = 1 ⟹ c = −½</span></div>
                  <div>4. Equate length powers: <span className="font-bold">b + c = 0 ⟹ b = ½</span></div>
                  <div className="pt-2 font-bold text-black text-sm border-t border-zinc-200">
                    ⟹ T = 2π √(L / g)
                  </div>
                </div>
              </div>
            </section>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {/* Page Header (No chapter heading on Page 3) */}
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                Topic 03 // Laboratory Instruments
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Precision Instruments: The Vernier Caliper &amp; Error Analysis
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Interactive mechanical Vernier Caliper, least count derivation, zero error corrections, and uncertainty propagation.
              </p>
            </div>

            {/* DIAGRAM SHOWN FIRST (ABOVE TEXT) */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-extrabold text-black uppercase flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Figure 1.1: Functional Mechanical Vernier Caliper (Interactive)
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  Direct Mouse / Touch Dragging Enabled
                </span>
              </div>

              {/* The Draggable Vernier Caliper Simulation placed at the top */}
              <PaperStageVernierCaliper />
            </section>

            {/* Theory & Formulas Below the Diagram */}
            <section className="space-y-4 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 3.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Pierre Vernier's Principle &amp; Least Count Derivation
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">Least Count (LC) Formula:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-emerald-800 text-center">
                    LC = 1 MSD − 1 VSD
                  </div>
                  <p className="text-zinc-600 leading-relaxed">
                    • 1 Main Scale Division (MSD) = 1.0 mm
                    <br />
                    • 10 Vernier Divisions (VSD) = 9 MSD = 9.0 mm
                    <br />
                    • 1 VSD = 0.9 mm
                    <br />
                    <span className="font-bold text-black">• LC = 1.0 mm − 0.9 mm = 0.1 mm (0.01 cm)</span>
                  </p>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">Measurement Reading Formula:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-indigo-800 text-center">
                    Total = MSR + (VSR × LC) − Zero Error
                  </div>
                  <p className="text-zinc-600 leading-relaxed">
                    • <span className="font-bold">MSR:</span> Main scale mark before Vernier zero.
                    <br />
                    • <span className="font-bold">VSR:</span> Exact Vernier line coinciding with any main line.
                  </p>
                </div>
              </div>
            </section>

            {/* Zero Errors & Uncertainty */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 3.2
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Zero Error Calibration &amp; Error Propagation
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">Positive Zero Error (+e):</span>
                  <p className="text-zinc-600">Vernier 0 lies to the <span className="font-bold">right</span> of Main 0 when closed. Instrument over-reads.</p>
                  <div className="p-1.5 bg-white rounded border border-zinc-200 font-bold text-amber-800 text-center">
                    True = Observed − (+e)
                  </div>
                </div>

                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">Negative Zero Error (−e):</span>
                  <p className="text-zinc-600">Vernier 0 lies to the <span className="font-bold">left</span> of Main 0 when closed. Instrument under-reads.</p>
                  <div className="p-1.5 bg-white rounded border border-zinc-200 font-bold text-blue-800 text-center">
                    True = Observed − (−e) = Observed + e
                  </div>
                </div>
              </div>

              {/* Error Propagation Rule */}
              <div className="p-4 bg-zinc-50 border-2 border-black rounded-lg text-xs font-mono space-y-1.5">
                <span className="font-bold text-black text-sm block">Error Propagation Rule in Products &amp; Powers:</span>
                <p className="text-zinc-700 leading-relaxed">
                  For a relation <span className="font-bold">Z = A^p · B^q / C^r</span>, fractional errors always <span className="font-bold underline">add</span>:
                </p>
                <div className="p-2 bg-white border border-zinc-300 rounded font-bold text-center text-rose-700">
                  (ΔZ / Z) = p · (ΔA / A) + q · (ΔB / B) + r · (ΔC / C)
                </div>
              </div>
            </section>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            {/* Page Header (No chapter heading on Page 4) */}
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                Topic 04 // Numerical Applications &amp; Accuracy
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Unit Conversions, Significant Figures &amp; Limits
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                System conversions, precision boundaries, arithmetic rounding rules, and dimensional constraints.
              </p>
            </div>

            {/* § 4.1: System Conversion Method */}
            <section className="space-y-3">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 4.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Conversion of Physical Units Across Systems: n₂ = n₁ · [M₁/M₂]^a [L₁/L₂]^b [T₁/T₂]^c
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-700 leading-relaxed">
                Since physical quantity Q = n₁ u₁ = n₂ u₂ remains invariant, changing the units from System 1 (SI) to System 2 (CGS) yields:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-2">
                  <span className="font-bold text-black block">Example 1: Convert 1 Joule (SI) to ergs (CGS)</span>
                  <div className="text-zinc-600 space-y-1">
                    <div>• Dimension of Work: [M¹ L² T⁻²] (a=1, b=2, c=-2)</div>
                    <div>• n₂ = 1 · [1 kg / 1 g]¹ · [1 m / 1 cm]² · [1 s / 1 s]⁻²</div>
                    <div>• n₂ = 1 · [1000]¹ · [100]² · [1]⁻² = 10³ · 10⁴ = 10⁷</div>
                    <div className="font-bold text-black pt-1 bg-white p-2 rounded border border-zinc-200">
                      ⟹ 1 Joule = 10⁷ ergs
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-2">
                  <span className="font-bold text-black block">Example 2: Convert 1 Newton (SI) to dynes (CGS)</span>
                  <div className="text-zinc-600 space-y-1">
                    <div>• Dimension of Force: [M¹ L¹ T⁻²] (a=1, b=1, c=-2)</div>
                    <div>• n₂ = 1 · [1000 g / 1 g]¹ · [100 cm / 1 cm]¹ · [1]⁻²</div>
                    <div>• n₂ = 1 · 10³ · 10² = 10⁵</div>
                    <div className="font-bold text-black pt-1 bg-white p-2 rounded border border-zinc-200">
                      ⟹ 1 Newton = 10⁵ dynes
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* § 4.2: Significant Figures Rules */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 4.2
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Universal Rules for Significant Figures (Precision Bounds)
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2.5 bg-zinc-50 border border-zinc-300 rounded">
                  <span className="font-bold text-black block mb-1">1. Non-zero digits</span>
                  <p className="text-zinc-600">All non-zero digits are significant. <span className="font-bold text-black">2875 m</span> has 4 s.f.</p>
                </div>
                <div className="p-2.5 bg-zinc-50 border border-zinc-300 rounded">
                  <span className="font-bold text-black block mb-1">2. Trapped zeros</span>
                  <p className="text-zinc-600">Zeros between non-zeros are always significant. <span className="font-bold text-black">40.08 s</span> has 4 s.f.</p>
                </div>
                <div className="p-2.5 bg-zinc-50 border border-zinc-300 rounded">
                  <span className="font-bold text-black block mb-1">3. Leading zeros</span>
                  <p className="text-zinc-600">Leading zeros before first non-zero are never significant. <span className="font-bold text-black">0.0052 g</span> has 2 s.f.</p>
                </div>
                <div className="p-2.5 bg-zinc-50 border border-zinc-300 rounded">
                  <span className="font-bold text-black block mb-1">4. Trailing zeros</span>
                  <p className="text-zinc-600">Trailing zeros with decimal are significant. <span className="font-bold text-black">5.200 kg</span> has 4 s.f.</p>
                </div>
              </div>

              <div className="p-3 bg-amber-50/90 border-2 border-amber-300 rounded-lg text-xs font-mono text-amber-950 space-y-1">
                <span className="font-bold block">Rounding in Arithmetic:</span>
                <div>• <span className="font-bold">Multiplication / Division:</span> The final calculated result cannot have more significant figures than the least precise input measurement.</div>
                <div>• <span className="font-bold">Addition / Subtraction:</span> The result retains only as many decimal places as the number having the least decimal places.</div>
              </div>
            </section>

            {/* § 4.3: Limitations of Dimensional Analysis */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 4.3
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Fundamental Limitations of Dimensional Analysis
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="font-bold text-red-700 block mb-1">1. Dimensionless Constants:</span>
                  <p className="text-zinc-600">Values like 2π, ½, or √2 cannot be deduced dimensionally; only experimental or calculus derivation provides them.</p>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="font-bold text-red-700 block mb-1">2. Transcendental Functions:</span>
                  <p className="text-zinc-600">Equations involving sin(ωt), e^(kx), or ln(x) cannot be derived since arguments must remain dimensionless [M⁰ L⁰ T⁰].</p>
                </div>
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg">
                  <span className="font-bold text-red-700 block mb-1">3. Sum of Terms:</span>
                  <p className="text-zinc-600">Relations with additions like s = ut + ½at² cannot be derived purely by equating power products of base dimensions.</p>
                </div>
              </div>
            </section>
          </div>
        );

      default:
        return null;
    }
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
              NCERT Class XI • Physical World &amp; Measurement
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
            <span>{page > 1 ? `Previous: ${TOPICS[page - 2].title}` : "First Page"}</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-zinc-600 font-bold">
            <div className="flex items-center gap-1.5">
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goToPage(t.id)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    t.id === page ? "bg-black w-6" : "bg-zinc-300 hover:bg-zinc-500"
                  }`}
                  aria-label={`Jump to page ${t.id}`}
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
            <span>{page < totalPages ? `Next: ${TOPICS[page].title}` : "Chapter Completed"}</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

