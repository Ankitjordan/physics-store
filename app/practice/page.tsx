import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Physics Practice Arena | CBSE Class 11 & 12 Problems",
  description:
    "Interactive physics practice challenges: conceptual questions, numerical derivations, formula drills, and graphical problem-solving.",
};

const PRACTICE_MODULES = [
  {
    id: "thermo-pv",
    title: "Thermodynamics Work & P–V Loops",
    grade: "Class 11",
    chapter: "Chapter 11: Thermodynamics",
    difficulty: "Advanced",
    color: "bg-purple-500",
    description:
      "Calculate cyclic work done W = ∮P dV for Carnot and Otto cycles. Determine heat absorbed and thermal efficiency η.",
    questionCount: "12 Problems",
    href: "/simulations/thermodynamics",
  },
  {
    id: "kinematics-projectile",
    title: "Projectile & 2D Kinematics",
    grade: "Class 11",
    chapter: "Chapter 3: Motion in a Plane",
    difficulty: "Core",
    color: "bg-blue-500",
    description:
      "Solve maximum height, time of flight, and horizontal range problems with varying launch angles and elevated initial positions.",
    questionCount: "15 Problems",
    href: "/simulations/projectile",
  },
  {
    id: "newton-friction",
    title: "Inclined Plane & Friction Forces",
    grade: "Class 11",
    chapter: "Chapter 4: Laws of Motion",
    difficulty: "Core",
    color: "bg-red-500",
    description:
      "Construct free-body diagrams, calculate normal force, static friction limits (f_s ≤ μ_s N), and acceleration on inclines.",
    questionCount: "14 Problems",
    href: "/simulations/laws-of-motion",
  },
  {
    id: "work-energy",
    title: "Work-Energy Theorem & Springs",
    grade: "Class 11",
    chapter: "Chapter 5: Work, Energy & Power",
    difficulty: "Core",
    color: "bg-emerald-500",
    description:
      "Calculate work done by variable forces W = ∫F dx, kinetic vs potential energy conversion in springs, and power output.",
    questionCount: "10 Problems",
    href: "/simulations/work-energy",
  },
  {
    id: "shm-oscillations",
    title: "Harmonic Oscillations & Pendulum",
    grade: "Class 11",
    chapter: "Chapter 13: Oscillations",
    difficulty: "Intermediate",
    color: "bg-indigo-500",
    description:
      "Analyze phase constants, velocity maxima v_max = ωA, total mechanical energy, and period variation with gravity.",
    questionCount: "12 Problems",
    href: "/simulations/shm",
  },
  {
    id: "fluid-dynamics",
    title: "Bernoulli Principle & Venturi Flow",
    grade: "Class 11",
    chapter: "Chapter 9: Mechanical Properties of Fluids",
    difficulty: "Intermediate",
    color: "bg-cyan-500",
    description:
      "Apply the continuity equation A₁v₁ = A₂v₂ and Bernoulli equation to calculate pressure drops and flow speeds in constricted pipes.",
    questionCount: "8 Problems",
    href: "/simulations/fluid-mechanics",
  },
];

export default function PracticePage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-8 max-w-7xl mx-auto font-mono">
      {/* Breadcrumb Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs mb-3">
        <div className="flex items-center gap-2 text-zinc-500 font-bold">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-black font-extrabold">Practice Arena</span>
        </div>
        <span className="px-2.5 py-0.5 rounded border border-black bg-zinc-100 font-extrabold text-black uppercase text-[11px] shadow-[2px_2px_0px_#000]">
          Active Problem Solving
        </span>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl md:text-4xl font-extrabold text-black tracking-tight mb-2">
          Physics Practice &amp; Problem Sets
        </h1>
        <p className="text-xs md:text-sm text-zinc-600 max-w-2xl leading-relaxed">
          Master physics through rigorous numerical problems, graphical analysis, and interactive thought experiments.
          Each problem set is paired with our live physics visualizers for immediate intuition.
        </p>
      </div>

      {/* Grid of Practice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {PRACTICE_MODULES.map((mod) => (
          <div
            key={mod.id}
            className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 rounded border border-black bg-black text-white text-[10px] font-extrabold uppercase">
                  {mod.grade}
                </span>
                <span className="text-[10px] font-bold text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">
                  {mod.difficulty}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-black mb-1">
                {mod.title}
              </h3>
              <span className="text-[11px] text-zinc-500 font-bold block mb-3">
                {mod.chapter}
              </span>

              <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                {mod.description}
              </p>
            </div>

            <div className="pt-3 border-t-2 border-zinc-100 flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-zinc-800">
                {mod.questionCount}
              </span>
              <Link
                href={mod.href}
                className="px-3.5 py-1.5 rounded-lg border-2 border-black bg-black text-white hover:bg-zinc-800 text-xs font-bold transition-all shadow-[2px_2px_0px_#71717a] flex items-center gap-1.5"
              >
                <span>Launch Practice</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

