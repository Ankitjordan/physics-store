"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LearningChapter } from "@/lib/learningData";
import { useBookTransition } from "@/components/folio/useBookTransition";

const StageFallback = () => (
  <div className="w-full h-[360px] bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] flex flex-col items-center justify-center gap-3 font-mono">
    <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
    <span className="text-xs text-zinc-500 font-bold">Initializing Water Dynamics Stage...</span>
  </div>
);

const PaperStageWaterFluid = dynamic(() => import("./PaperStageWaterFluid"), {
  ssr: false,
  loading: StageFallback,
});

interface FluidsBookPageProps {
  chapter: LearningChapter;
  initialPage?: number;
}

const TOPICS = [
  { id: 1, title: "Pascal's Law", section: "§ 1" },
  { id: 2, title: "Hydrostatics & Buoyancy", section: "§ 2" },
  { id: 3, title: "Bernoulli Water Lab", section: "§ 3" },
  { id: 4, title: "Viscosity & Surface Tension", section: "§ 4" },
];

export default function FluidsBookPage({
  chapter,
  initialPage = 1,
}: FluidsBookPageProps) {
  const {
    page,
    animationClass,
    goToPage,
    containerRef,
  } = useBookTransition({ totalPages: 4, initialPage });

  const totalPages = 4;

  const renderPageContent = (pageNum: number) => {
    switch (pageNum) {
      case 1:
        return (
          <div className="space-y-6">
            {/* CHAPTER HEADING BANNER (Shown ONLY on Page 1) */}
            <div className="border-b-2 border-black pb-5">
              <div className="flex items-center gap-2 mb-2 font-mono text-xs">
                <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white font-extrabold uppercase">
                  Chapter 09
                </span>
                <span className="text-zinc-600 font-bold uppercase">
                  {chapter.unit} • Class XI Physics
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-mono font-black text-black tracking-tight mb-3">
                Mechanical Properties of Fluids
              </h1>

              <p className="font-mono text-xs sm:text-sm text-zinc-700 leading-relaxed max-w-4xl">
                {chapter.summary}
              </p>

              {/* Governing Equations Bar */}
              <div className="mt-4 pt-3 border-t border-zinc-200">
                <span className="text-[10px] font-mono font-extrabold uppercase text-zinc-400 mb-1.5 block tracking-wider">
                  Governing Relations &amp; Axioms
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono">
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • P = P₀ + ρ g h
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • A₁ v₁ = A₂ v₂
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • P + ½ρv² + ρgh = C
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • F_v = 6πηrv
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 1.1: Hydrostatic Pressure */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 1.1
                </span>
                <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Fluid Pressure &amp; Variation with Depth (P = P₀ + ρgh)
                </h2>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-800 leading-relaxed">
                Fluids (liquids and gases) lack shear rigidity and cannot sustain tangential stress at rest. Fluid pressure is defined as the normal thrust force exerted per unit surface area: <span className="font-bold">P = dF_⊥ / dA</span>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border-2 border-black rounded-lg space-y-1.5 shadow-[2px_2px_0px_#000]">
                  <span className="font-bold text-black block">Absolute Pressure at Depth h:</span>
                  <div className="p-2 bg-white rounded border border-zinc-300 font-bold text-indigo-700 text-center">
                    P = P_atm + ρ · g · h
                  </div>
                  <p className="text-zinc-600">
                    Gauge Pressure: P_gauge = P − P_atm = ρ g h. Hydrostatic pressure depends only on vertical depth, not on vessel shape (Hydrostatic Paradox).
                  </p>
                </div>

                <div className="p-3.5 bg-zinc-50 border-2 border-black rounded-lg space-y-1.5 shadow-[2px_2px_0px_#000]">
                  <span className="font-bold text-black block">Pascal's Principle &amp; Hydraulic Lift:</span>
                  <div className="p-2 bg-white rounded border border-zinc-300 font-bold text-emerald-700 text-center">
                    F₁ / A₁ = F₂ / A₂ &nbsp;⟹&nbsp; F₂ = F₁ · (A₂ / A₁)
                  </div>
                  <p className="text-zinc-600">
                    Pressure applied to an enclosed incompressible fluid is transmitted undiminished in all directions throughout the liquid.
                  </p>
                </div>
              </div>
            </section>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                Topic 02 // Buoyancy &amp; Floatation
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Archimedes' Principle &amp; Upthrust Mechanics
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Origin of upward buoyant forces, displaced fluid mass, equilibrium floatation, and apparent weight.
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 2.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Archimedes' Law of Upthrust: F_B = ρ_fluid · V_disp · g
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-700 leading-relaxed">
                When a body is wholly or partially immersed in a fluid, the pressure on its bottom surface exceeds that on its top surface due to hydrostatic depth gradient. This net upward resultant force is called Buoyant Force (<span className="font-bold">F_B</span>):
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">• Floatation Equilibrium Condition:</span>
                  <div>• If ρ_body &lt; ρ_fluid: Body floats with fraction (ρ_body / ρ_fluid) submerged.</div>
                  <div>• If ρ_body = ρ_fluid: Body floats neutrally submerged anywhere in the fluid.</div>
                  <div>• If ρ_body &gt; ρ_fluid: Weight exceeds buoyancy; body sinks to the bottom.</div>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">• Apparent Weight in Liquid:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-center text-rose-700">
                    W_apparent = W_actual − F_B = V · g · (ρ_body − ρ_fluid)
                  </div>
                  <p className="text-zinc-600">Loss of weight equals weight of the liquid displaced.</p>
                </div>
              </div>
            </section>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-cyan-700 font-bold bg-cyan-50 px-2 py-0.5 rounded border border-cyan-300">
                Topic 03 // Interactive Laboratory
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Hydrodynamics: Continuity Equation &amp; Bernoulli's Principle
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Interactive water streamlines, Venturi constriction head, and conservation of mechanical energy per unit volume.
              </p>
            </div>

            {/* DIAGRAM SHOWN FIRST (ABOVE TEXT) */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-extrabold text-black uppercase flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  Figure 9.1: Interactive Water Streamlines &amp; Venturi Differential Manometer
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  Live Water Flow &amp; Density Controls
                </span>
              </div>

              {/* The Interactive Water Simulation */}
              <PaperStageWaterFluid />
            </section>

            {/* Theoretical Derivations */}
            <section className="space-y-4 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 3.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  The Equation of Continuity &amp; Bernoulli's Energy Conservation
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">1. Mass Continuity Equation:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-center text-blue-700">
                    A₁ · v₁ = A₂ · v₂ = Constant &nbsp;(Volume Flow Rate Q)
                  </div>
                  <p className="text-zinc-600">
                    For an incompressible fluid, mass entering per second must equal mass exiting. Narrowing the pipe by 2× increases fluid speed by 4×.
                  </p>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">2. Bernoulli's Theorem:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-center text-indigo-700">
                    P + ½ ρ v² + ρ g h = Constant
                  </div>
                  <p className="text-zinc-600">
                    Sum of static pressure energy, kinetic energy per volume, and potential energy per volume remains invariant along a streamline.
                  </p>
                </div>
              </div>

              {/* Venturi Meter Formula */}
              <div className="p-3.5 bg-blue-50/90 border-2 border-blue-300 rounded-lg text-xs font-mono text-blue-950 space-y-1">
                <span className="font-bold block">Venturi Tube Pressure Drop:</span>
                <p className="text-zinc-800 leading-relaxed">
                  In a horizontal pipe (h₁ = h₂), pressure difference between wide pipe and constriction throat is directly proportional to speed squared difference: <span className="font-bold">P₁ − P₂ = ½ ρ (v₂² − v₁²) = ρ_m g Δh</span>. This principle governs spray atomizers, airplane wing lift (aerofoil), and carburetor fuel injection.
                </p>
              </div>
            </section>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                Topic 04 // Viscosity &amp; Surface Physics
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Stokes' Law, Terminal Velocity &amp; Surface Tension
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Internal shear friction, raindrop terminal settling velocity, cohesive surface energy, and capillary rise.
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 4.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Stokes' Viscous Drag &amp; Terminal Speed (v_t)
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">• Stokes' Law for Spherical Particle:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-center text-purple-800">
                    F_viscous = 6 π η r v
                  </div>
                  <p className="text-zinc-600">Viscous drag opposing motion is proportional to coefficient of viscosity η, particle radius r, and speed v.</p>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-black block">• Terminal Settling Velocity:</span>
                  <div className="p-2 bg-white rounded border border-zinc-200 font-bold text-center text-emerald-800">
                    v_t = [2 r² (ρ − σ) g] / (9 η)
                  </div>
                  <p className="text-zinc-600">Reached when downward gravity equals the sum of upward buoyancy and viscous drag (a = 0).</p>
                </div>
              </div>
            </section>

            {/* Surface Tension and Capillarity */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 4.2
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Surface Tension &amp; Capillary Ascent (Jurin's Law)
                </h3>
              </div>

              <div className="p-3.5 bg-zinc-50 border-2 border-black rounded-lg space-y-2 text-xs font-mono">
                <span className="font-bold text-black block">Capillary Height Formula:</span>
                <div className="p-2 bg-white border border-zinc-200 rounded font-bold text-center text-indigo-900">
                  h = (2 T cos θ) / (ρ · g · r)
                </div>
                <p className="text-zinc-700 leading-relaxed">
                  Liquid rises in a narrow bore tube of radius r if contact angle θ &lt; 90° (water on glass wets the wall with concave meniscus). Liquid depresses if θ &gt; 90° (mercury on glass forms convex meniscus).
                </p>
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
              NCERT Class XI • Properties of Bulk Matter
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

