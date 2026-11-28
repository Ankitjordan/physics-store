"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LearningChapter } from "@/lib/learningData";
import { useBookTransition } from "@/components/folio/useBookTransition";

const StageFallback = () => (
  <div className="w-full h-[360px] bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] flex flex-col items-center justify-center gap-3 font-mono">
    <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
    <span className="text-xs text-zinc-500 font-bold">Initializing Flight Stage...</span>
  </div>
);

const PaperStagePlaneProjectile = dynamic(() => import("./PaperStagePlaneProjectile"), {
  ssr: false,
  loading: StageFallback,
});

interface MotionInPlaneBookPageProps {
  chapter: LearningChapter;
  initialPage?: number;
}

const TOPICS = [
  { id: 1, title: "Vectors & Scalars", section: "§ 1" },
  { id: 2, title: "Vector Resolution", section: "§ 2" },
  { id: 3, title: "Projectile Flight Lab", section: "§ 3" },
  { id: 4, title: "Circular Motion", section: "§ 4" },
];

export default function MotionInPlaneBookPage({
  chapter,
  initialPage = 1,
}: MotionInPlaneBookPageProps) {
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
                  Chapter 03
                </span>
                <span className="text-zinc-600 font-bold uppercase">
                  {chapter.unit} • Class XI Physics
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-mono font-black text-black tracking-tight mb-3">
                Motion in a Plane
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
                    • R = u² sin(2θ) / g
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • H_max = u² sin²θ / 2g
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • T = 2u sinθ / g
                  </div>
                  <div className="p-2 bg-zinc-50 border border-zinc-300 rounded font-bold text-black">
                    • a_c = v² / r = ω² r
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION 1.1: Vectors & Rectangular Resolution */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 1.1
                </span>
                <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Vector Quantities &amp; Orthogonal Component Resolution
                </h2>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-800 leading-relaxed">
                In two-dimensional kinematics, physical vectors (position <span className="font-bold">r</span>, velocity <span className="font-bold">v</span>, acceleration <span className="font-bold">a</span>) possess both magnitude and direction. Any arbitrary vector <span className="font-bold">A</span> lying in the xy-plane resolves into mutually perpendicular components:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border-2 border-black rounded-lg space-y-1.5 shadow-[2px_2px_0px_#000]">
                  <span className="font-bold text-black block">Rectangular Components:</span>
                  <div className="p-2 bg-white rounded border border-zinc-300 font-bold text-indigo-700 text-center">
                    A = A_x î + A_y ĵ &nbsp;=&nbsp; (A cos θ) î + (A sin θ) ĵ
                  </div>
                  <p className="text-zinc-600">
                    Magnitude: |A| = √(A_x² + A_y²) &nbsp;|&nbsp; Angle: tan θ = A_y / A_x
                  </p>
                </div>

                <div className="p-3.5 bg-zinc-50 border-2 border-black rounded-lg space-y-1.5 shadow-[2px_2px_0px_#000]">
                  <span className="font-bold text-black block">Parallelogram Law of Addition:</span>
                  <div className="p-2 bg-white rounded border border-zinc-300 font-bold text-emerald-700 text-center">
                    R = √(A² + B² + 2AB cos θ)
                  </div>
                  <p className="text-zinc-600">
                    Direction: tan α = (B sin θ) / (A + B cos θ)
                  </p>
                </div>
              </div>
            </section>

            {/* SECTION 1.2: Vector Products */}
            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 1.2
                </span>
                <h2 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Scalar (Dot) and Vector (Cross) Products
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">• Scalar Product (A · B):</span>
                  <div className="p-1.5 bg-white border border-zinc-200 rounded font-bold text-center text-blue-800">
                    A · B = |A| |B| cos θ = A_x B_x + A_y B_y + A_z B_z
                  </div>
                  <p className="text-zinc-600">Commutative: A · B = B · A. Zero when orthogonal (θ = 90°).</p>
                </div>

                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">• Vector Product (A × B):</span>
                  <div className="p-1.5 bg-white border border-zinc-200 rounded font-bold text-center text-purple-800">
                    A × B = |A| |B| sin θ n̂ = (A_y B_z − A_z B_y) î + ...
                  </div>
                  <p className="text-zinc-600">Anti-commutative: A × B = −(B × A). Direction given by right-hand thumb rule.</p>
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
                Topic 02 // Kinematic Independence
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Galileo's Principle of Superposition &amp; Parabolic Trajectory
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Two-dimensional flight as two independent, simultaneous one-dimensional motions along orthogonal axes.
              </p>
            </div>

            <section className="space-y-4">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 2.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Orthogonal Kinematic Independence
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-700 leading-relaxed">
                Horizontal motion proceeds with zero acceleration (<span className="font-bold">a_x = 0</span>), while vertical motion experiences constant downward acceleration due to gravity (<span className="font-bold">a_y = −g</span>):
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-emerald-800 block">Horizontal Motion (Unaccelerated):</span>
                  <div>• u_x = u cos θ = constant</div>
                  <div>• x(t) = (u cos θ) · t &nbsp;⟹&nbsp; t = x / (u cos θ)</div>
                </div>

                <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1.5">
                  <span className="font-bold text-blue-800 block">Vertical Motion (Gravity Accelerating):</span>
                  <div>• u_y = u sin θ − g t</div>
                  <div>• y(t) = (u sin θ) · t − ½ g t²</div>
                </div>
              </div>
            </section>

            <section className="space-y-3 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 2.2
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  The Equation of Trajectory (Parabola Proof)
                </h3>
              </div>

              <div className="p-4 bg-zinc-50 border-2 border-black rounded-lg space-y-2 text-xs font-mono">
                <span className="font-bold text-black block">Substituting t = x / (u cos θ) into y(t):</span>
                <div className="p-2.5 bg-white border border-zinc-300 rounded font-bold text-center text-sm text-indigo-900 shadow-sm">
                  y = x · tan θ − [g / (2 u² cos² θ)] · x²
                </div>
                <p className="text-zinc-600 leading-relaxed">
                  Comparing with general equation of a parabola <span className="font-bold">y = ax + bx²</span> (where a = tan θ, b = −g / (2u² cos² θ)), this mathematically proves that the trajectory of a projectile launched under gravity in vacuum is strictly a <span className="font-bold underline">parabola</span>.
                </p>
              </div>
            </section>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="border-b-2 border-black pb-3">
              <span className="text-[11px] font-mono uppercase text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                Topic 03 // Interactive Laboratory
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Projectile Mechanics &amp; Range Extremum Analysis
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Interactive flight simulation, time of flight, peak altitude, and complementary angle theorems.
              </p>
            </div>

            {/* DIAGRAM SHOWN FIRST (ABOVE TEXT) */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-extrabold text-black uppercase flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Figure 3.1: Interactive Crayon Projectile Flight Stage
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  Live Velocity Vectors &amp; Sliders
                </span>
              </div>

              {/* The Interactive Plane Projectile Simulation */}
              <PaperStagePlaneProjectile />
            </section>

            {/* Analytical Derivations below the simulation */}
            <section className="space-y-4 pt-2">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 3.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Key Flight Formulae &amp; Range Optimization
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">1. Total Time of Flight (T):</span>
                  <div className="p-1.5 bg-white rounded border border-zinc-200 font-bold text-center text-blue-700">
                    T = (2 u sin θ) / g
                  </div>
                  <p className="text-zinc-500 text-[11px]">Time to ascend equals time to descend: t_up = t_down = u sin θ / g.</p>
                </div>

                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">2. Maximum Height (H_max):</span>
                  <div className="p-1.5 bg-white rounded border border-zinc-200 font-bold text-center text-purple-700">
                    H = (u² sin² θ) / (2 g)
                  </div>
                  <p className="text-zinc-500 text-[11px]">Vertical velocity vy drops to zero at the highest trajectory apex.</p>
                </div>

                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">3. Horizontal Range (R):</span>
                  <div className="p-1.5 bg-white rounded border border-zinc-200 font-bold text-center text-rose-700">
                    R = (u² sin 2θ) / g
                  </div>
                  <p className="text-zinc-500 text-[11px]">Max range R_max = u² / g occurs at angle θ = 45° where sin 2θ = 1.</p>
                </div>
              </div>

              {/* Complementary Angles Rule */}
              <div className="p-3.5 bg-amber-50/90 border-2 border-amber-300 rounded-lg text-xs font-mono text-amber-950 space-y-1">
                <span className="font-bold block">Complementary Angles Theorem:</span>
                <p className="text-zinc-800 leading-relaxed">
                  For a given initial launch speed u, the horizontal range is <span className="font-bold underline">identical</span> for two complementary launch angles θ and (90° − θ), because sin(2(90° − θ)) = sin(180° − 2θ) = sin 2θ. A projectile fired at 30° achieves the exact same landing distance as one fired at 60°.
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
                Topic 04 // Circular Kinematics
              </span>
              <h2 className="text-2xl sm:text-3xl font-mono font-black text-black mt-1">
                Uniform Circular Motion &amp; Centripetal Acceleration
              </h2>
              <p className="text-xs sm:text-sm font-mono text-zinc-600">
                Continuous directional acceleration, angular velocity ω, period T, and centripetal force.
              </p>
            </div>

            <section className="space-y-3">
              <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-200">
                <span className="text-xs px-2 py-0.5 bg-black text-white rounded font-bold font-mono">
                  § 4.1
                </span>
                <h3 className="text-base sm:text-lg font-mono font-extrabold text-black">
                  Centripetal Acceleration Derivation: a_c = v² / r = ω² r
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-mono text-zinc-700 leading-relaxed">
                When a particle traverses a circular trajectory of radius <span className="font-bold">r</span> at constant speed <span className="font-bold">v</span>, its speed is constant but its velocity vector continuously rotates. The rate of change of direction produces an acceleration directed radially inward toward the center:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">• Kinematic Relations:</span>
                  <div>• Angular displacement: θ = s / r</div>
                  <div>• Angular velocity: ω = dθ/dt = v / r = 2π / T = 2π f</div>
                  <div>• Linear velocity: v = r · ω</div>
                </div>

                <div className="p-3 bg-zinc-50 border border-zinc-300 rounded-lg space-y-1">
                  <span className="font-bold text-black block">• Centripetal Force Requirement:</span>
                  <div>• a_c = v² / r = ω² r = 4π² r / T²</div>
                  <div>• Required Inward Force: F_c = m · a_c = m v² / r</div>
                  <div className="text-zinc-500 text-[11px] pt-1">Centripetal force is not a new force; it is provided by tension, friction, or gravity.</div>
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
              NCERT Class XI • Kinematics &amp; Vectors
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

