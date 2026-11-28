"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { SimulationThumbnail } from "@/components/simulations/SimulationThumbnails";
import CrayonClassPreview from "@/app/learning/components/CrayonClassPreview";

type SimulationKey =
  | "ground"
  | "building"
  | "incline"
  | "shm"
  | "pendulum"
  | "collisions"
  | "workEnergy"
  | "gravitation"
  | "fluid"
  | "gas"
  | "thermal"
  | "waves"
  | "thermodynamics";

interface SimulationItem {
  id: SimulationKey;
  title: string;
  chapter: string;
  badge: string;
  description: string;
  href: string;
  previewTitle: string;
  previewSummary: string;
  formulas: string[];
}

interface LearningClassItem {
  grade: "class-11" | "class-12";
  title: string;
  roman: string;
  badge: string;
  subBadge: string;
  description: string;
  href: string;
}

const LEARNING_CLASSES: LearningClassItem[] = [
  {
    grade: "class-11",
    title: "Class 11 Physics",
    roman: "Class XI",
    badge: "14 Chapters",
    subBadge: "10 Labs",
    description: "Part I & II: Kinematics, Dynamics, Gravitation, Solids, Fluids, Thermodynamics, SHM & Waves.",
    href: "/learning/class-11",
  },
  {
    grade: "class-12",
    title: "Class 12 Physics",
    roman: "Class XII",
    badge: "14 Chapters",
    subBadge: "Modern Physics",
    description: "Part I & II: Electrostatics, Magnetism, AC Currents, Ray & Wave Optics, Atoms, Nuclei & Semiconductors.",
    href: "/learning/class-12",
  },
];

const SIMULATIONS: SimulationItem[] = [
  {
    id: "ground",
    title: "Ground Projectile",
    chapter: "Motion in a Plane",
    badge: "Kinematics",
    description: "Symmetric parabolic launch from flat ground with live ux and uy velocity vectors.",
    href: "/simulations/projectile/projectile-ground",
    previewTitle: "Ground-to-Ground Kinematics",
    previewSummary: "Classic symmetric flight path. Observe constant horizontal velocity ux and vertical gravity deceleration.",
    formulas: ["T = 2u_y / g", "H = u_y² / 2g", "R = (u² sin 2θ) / g"],
  },
  {
    id: "building",
    title: "Building Projectile",
    chapter: "Motion in a Plane",
    badge: "Kinematics",
    description: "Elevated launch from a building rooftop diving down to ground level.",
    href: "/simulations/projectile/projectile-building",
    previewTitle: "Elevated Rooftop Kinematics",
    previewSummary: "Asymmetric trajectory launched from tower height h. Supports horizontal and angled launches.",
    formulas: ["T = (u_y + √(u_y² + 2gh)) / g", "H = h + u_y² / 2g", "v_impact = √(u² + 2gh)"],
  },
  {
    id: "incline",
    title: "Laws of Motion & Friction",
    chapter: "Laws of Motion",
    badge: "Dynamics",
    description: "Block on inclined plane. Observe static friction, impending motion, sliding, and normal forces.",
    href: "/simulations/laws-of-motion",
    previewTitle: "Inclined Plane & Friction Dynamics",
    previewSummary: "Push block up or down incline. Observe free-body diagram vectors (N, mg, f, F_app) in real time.",
    formulas: ["N = mg·cosθ", "f_s(max) = μ_s·N", "a = (F − mg·sinθ − f) / m"],
  },
  {
    id: "shm",
    title: "Simple Harmonic Motion",
    chapter: "Oscillations",
    badge: "Oscillations",
    description: "Spring-mass oscillator with live displacement x(t), velocity v(t), and energy graphs.",
    href: "/simulations/shm",
    previewTitle: "Spring-Mass Harmonic Oscillator",
    previewSummary: "Coiled spring oscillating with Hooke's law. Track continuous kinetic vs potential energy interchange.",
    formulas: ["T = 2π√(m / k)", "x(t) = A·cos(ωt + φ)", "E = ½ k A²"],
  },
  {
    id: "pendulum",
    title: "Simple Pendulum",
    chapter: "Oscillations",
    badge: "Oscillations",
    description: "Nonlinear simple pendulum exploring small-angle period vs celestial gravities (Earth, Moon, Jupiter).",
    href: "/simulations/pendulum",
    previewTitle: "Simple Pendulum Mechanics",
    previewSummary: "Observe nonlinear swinging bob with tangential velocity vectors and restoring torque.",
    formulas: ["T = 2π√(L / g)", "τ = −mgL·sinθ", "d²θ/dt² + (g/L)sinθ = 0"],
  },
  {
    id: "collisions",
    title: "Momentum & Collisions",
    chapter: "Laws of Motion / Work & Energy",
    badge: "Conservation",
    description: "1D collision track with 2 moving masses. Compare momentum conservation and restitution.",
    href: "/simulations/collisions",
    previewTitle: "1D Momentum & Elastic Collisions",
    previewSummary: "Observe elastic (e=1) and inelastic (e<1) collisions with conservation of linear momentum.",
    formulas: ["m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂", "e = −(v₂ − v₁) / (u₂ − u₁)"],
  },
  {
    id: "workEnergy",
    title: "Work, Energy & Power",
    chapter: "Work, Energy & Power",
    badge: "Energy",
    description: "Moving block demonstrating work-energy theorem with live energy and power bars.",
    href: "/simulations/work-energy",
    previewTitle: "Work-Energy Theorem",
    previewSummary: "Inspect work done by applied forces and friction dissipation converting into kinetic energy.",
    formulas: ["W_net = ΔK = ½mv² − ½mu²", "P = F · v"],
  },
  {
    id: "gravitation",
    title: "Gravitation & Satellite",
    chapter: "Gravitation",
    badge: "Astrophysics",
    description: "Orbital mechanics around central planet. Observe circular vs elliptical Keplerian orbits.",
    href: "/simulations/gravitation",
    previewTitle: "Gravitation & Satellite Orbits",
    previewSummary: "Simulate circular orbital speed, gravitational force vectors, and escape velocity.",
    formulas: ["v_o = √(GM / r)", "v_e = √(2GM / R)", "T² ∝ r³"],
  },
  {
    id: "fluid",
    title: "Fluid Mechanics & Bernoulli",
    chapter: "Fluids",
    badge: "Fluids",
    description: "Venturi meter fluid flow. Visualizes continuity equation and Bernoulli pressure drop.",
    href: "/simulations/fluid-mechanics",
    previewTitle: "Venturi Tube & Bernoulli Principle",
    previewSummary: "Fluid accelerates through constricted pipe throat causing measurable pressure reduction.",
    formulas: ["A₁v₁ = A₂v₂", "P₁ − P₂ = ½ρ(v₂² − v₁²)", "P = P₀ + ρgh"],
  },
  {
    id: "gas",
    title: "Kinetic Theory of Gases",
    chapter: "Kinetic Theory",
    badge: "Thermodynamics",
    description: "Gas molecules in container with movable piston demonstrating pressure from wall collisions.",
    href: "/simulations/kinetic-theory",
    previewTitle: "Ideal Gas & Molecular Collisions",
    previewSummary: "Molecules colliding elastically with walls. Track temperature, RMS velocity, and container volume.",
    formulas: ["PV = N k_B T", "v_rms = √(3RT / M)"],
  },
  {
    id: "thermal",
    title: "Thermal Physics",
    chapter: "Thermal Properties",
    badge: "Heat",
    description: "Linear thermal expansion of metal rods with micrometer gauge and heater power.",
    href: "/simulations/thermal-physics",
    previewTitle: "Thermal Expansion & Specific Heat",
    previewSummary: "Observe rod expanding under heat power across Copper, Aluminum, Brass, and Steel.",
    formulas: ["ΔL = L₀ · α · ΔT", "Q = m · c · ΔT"],
  },
  {
    id: "waves",
    title: "Waves on a String",
    chapter: "Waves",
    badge: "Wave Mechanics",
    description: "Transverse travelling waves and standing wave nodes/antinodes with particle oscillation.",
    href: "/simulations/waves",
    previewTitle: "Transverse & Standing Waves",
    previewSummary: "Visualize wave propagation speed v = fλ and purely vertical particle motion.",
    formulas: ["v = f · λ", "y = A·sin(kx − ωt)", "k = 2π / λ"],
  },
  {
    id: "thermodynamics",
    title: "Thermodynamics & Piston",
    chapter: "Thermodynamics",
    badge: "Work & Cycles",
    description: "Movable cylinder piston with live P–V diagram, shaded work done W = ∫P dV, and First Law.",
    href: "/simulations/thermodynamics",
    previewTitle: "Thermodynamics: Work Done & P-V Diagram",
    previewSummary: "Compress or expand the piston to observe P-V indicator curves, shaded work area W = ∫P dV, and First Law energy exchanges.",
    formulas: ["ΔQ = ΔU + W", "W = ∫ P dV", "W_iso = nRT ln(V_f / V_i)"],
  },
];

export default function GlobalNavbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [activeSimId, setActiveSimId] = useState<SimulationKey>("ground");
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isLearningDropdownOpen, setIsLearningDropdownOpen] = useState<boolean>(false);
  const [activeLearningGrade, setActiveLearningGrade] = useState<"class-11" | "class-12">("class-11");
  const learningTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeSim = SIMULATIONS.find((s) => s.id === activeSimId) || SIMULATIONS[0];
  const activeClass = LEARNING_CLASSES.find((c) => c.grade === activeLearningGrade) || LEARNING_CLASSES[0];

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsLearningDropdownOpen(false);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 200);
  };

  const handleLearningMouseEnter = () => {
    if (learningTimeoutRef.current) {
      clearTimeout(learningTimeoutRef.current);
      learningTimeoutRef.current = null;
    }
    setIsDropdownOpen(false);
    setIsLearningDropdownOpen(true);
  };

  const handleLearningMouseLeave = () => {
    learningTimeoutRef.current = setTimeout(() => {
      setIsLearningDropdownOpen(false);
    }, 200);
  };

  return (
    <nav
      className="h-16 border-b-2 border-black bg-white px-6 flex items-center justify-between shadow-sm sticky top-0 shrink-0"
      style={{ zIndex: 99999, overflow: "visible" }}
    >
      {/* 1. Left Side: Brand Logo */}
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2.5 hover:opacity-85 transition-opacity">
          <div className="w-9 h-9 relative flex items-center justify-center rounded border-2 border-black bg-white overflow-hidden shadow-[2px_2px_0px_#000]">
            <Image
              src="/images/a-star.png"
              alt="Logo"
              width={34}
              height={34}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-mono text-base tracking-wider uppercase text-black font-extrabold hidden sm:inline-block">
            PHYSICS LAB
          </span>
        </Link>
      </div>

      {/* 2. Center: Navigation Options */}
      <div className="flex items-center gap-7 md:gap-9">
        {/* Nav Option: Learning Mega Menu Dropdown */}
        <div
          className="relative py-3"
          onMouseEnter={handleLearningMouseEnter}
          onMouseLeave={handleLearningMouseLeave}
        >
          <div className="flex items-center gap-1">
            <Link
              href="/learning"
              onClick={() => setIsLearningDropdownOpen(false)}
              className={`flex items-center gap-1.5 font-mono text-sm font-extrabold uppercase tracking-wider transition-colors ${
                isLearningDropdownOpen
                  ? "text-black underline underline-offset-4 decoration-2"
                  : "text-zinc-700 hover:text-black"
              }`}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              <span>Learning</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsLearningDropdownOpen((prev) => !prev)}
              aria-expanded={isLearningDropdownOpen}
              aria-haspopup="true"
              className="text-zinc-700 hover:text-black p-0.5 focus:outline-none"
            >
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isLearningDropdownOpen ? "rotate-180" : "rotate-0"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          {/* Invisible hover bridge */}
          {isLearningDropdownOpen && (
            <div
              className="absolute top-full left-0 w-full h-3"
              style={{ zIndex: 100000 }}
            />
          )}

          {/* Mega Dropdown Menu for Learning */}
          {isLearningDropdownOpen && (
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-[min(740px,calc(100vw-24px))] bg-white border-2 border-black rounded-xl shadow-[6px_6px_0px_#000] p-5 animate-in fade-in slide-in-from-top-1 duration-150"
              style={{ zIndex: 100000 }}
              onMouseEnter={handleLearningMouseEnter}
              onMouseLeave={handleLearningMouseLeave}
            >
              <div className="grid grid-cols-12 gap-5">
                {/* Left Column: Class List */}
                <div className="col-span-5 flex flex-col justify-between border-r-2 border-zinc-200 pr-4">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 font-extrabold uppercase tracking-widest mb-3">
                      <span>CBSE Curriculum</span>
                      <span className="text-zinc-700">2 Grades</span>
                    </div>

                    <div className="space-y-2">
                      {LEARNING_CLASSES.map((cls) => {
                        const isSelected = activeLearningGrade === cls.grade;
                        return (
                          <Link
                            key={cls.grade}
                            href={cls.href}
                            onMouseEnter={() => setActiveLearningGrade(cls.grade)}
                            onClick={() => setIsLearningDropdownOpen(false)}
                            className={`block p-3 rounded-lg border-2 transition-all ${
                              isSelected
                                ? "bg-black text-white border-black shadow-[3px_3px_0px_#71717a]"
                                : "bg-white text-black border-zinc-200 hover:border-black hover:bg-zinc-50"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-mono text-sm font-extrabold">
                                {cls.title}
                              </span>
                              <span
                                className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 font-bold ${
                                  isSelected
                                    ? "bg-zinc-800 text-zinc-200 border-zinc-700"
                                    : "bg-zinc-100 text-zinc-600 border-zinc-300"
                                }`}
                              >
                                {cls.roman}
                              </span>
                            </div>
                            <span
                              className={`text-[11px] font-mono block ${
                                isSelected ? "text-zinc-300" : "text-zinc-500"
                              }`}
                            >
                              {cls.badge} • {cls.subBadge}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hub Link */}
                  <div className="pt-3 border-t-2 border-zinc-100 mt-4">
                    <Link
                      href="/learning"
                      onClick={() => setIsLearningDropdownOpen(false)}
                      className="text-xs font-mono font-bold text-black hover:underline flex items-center justify-between"
                    >
                      <span>Explore Curriculum Hub</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Active Class Preview with Crayon Drawing */}
                <div className="col-span-7 flex flex-col justify-between bg-zinc-50 p-4 rounded-lg border-2 border-black">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500">
                        {activeClass.title} Curriculum
                      </span>
                      <span className="text-[10px] font-mono font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {activeClass.roman}
                      </span>
                    </div>

                    <h4 className="text-base font-mono font-extrabold text-black mb-2">
                      {activeClass.title} Syllabus
                    </h4>

                    {/* Hand-drawn Crayon Illustration */}
                    <div className="w-full">
                      <CrayonClassPreview grade={activeClass.grade} />
                    </div>

                    <p className="text-xs font-mono text-zinc-600 leading-relaxed mb-3">
                      {activeClass.description}
                    </p>
                  </div>

                  <Link
                    href={activeClass.href}
                    onClick={() => setIsLearningDropdownOpen(false)}
                    className="w-full py-2 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded border border-black text-center transition-colors shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
                  >
                    Launch {activeClass.title} Syllabus →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Nav Option: Simulations Mega Menu */}
        <div
          className="relative py-3"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className={`flex items-center gap-1.5 font-mono text-sm font-extrabold uppercase tracking-wider transition-colors ${
              isDropdownOpen
                ? "text-black underline underline-offset-4 decoration-2"
                : "text-zinc-700 hover:text-black"
            }`}
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
          >
            <span>Simulations</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isDropdownOpen ? "rotate-180" : "rotate-0"
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {/* Invisible hover bridge */}
          {isDropdownOpen && (
            <div
              className="absolute top-full left-0 w-full h-3"
              style={{ zIndex: 100000 }}
            />
          )}

          {/* Mega Dropdown Menu */}
          {isDropdownOpen && (
            <div
              className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-[min(800px,calc(100vw-24px))] bg-white border-2 border-black rounded-xl shadow-[6px_6px_0px_#000] p-5 animate-in fade-in slide-in-from-top-1 duration-150"
              style={{ zIndex: 100000 }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="grid grid-cols-12 gap-5">
                {/* Left Column: Scrollable Simulation List */}
                <div className="col-span-6 flex flex-col justify-between border-r-2 border-zinc-200 pr-4">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 font-extrabold uppercase tracking-widest mb-2.5">
                      <span>Class 11 CBSE Modules</span>
                      <span className="text-zinc-700">{SIMULATIONS.length} Modules</span>
                    </div>

                    <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
                      {SIMULATIONS.map((sim) => {
                        const isSelected = activeSimId === sim.id;
                        return (
                          <Link
                            key={sim.id}
                            href={sim.href}
                            onMouseEnter={() => setActiveSimId(sim.id)}
                            onClick={() => setIsDropdownOpen(false)}
                            className={`block p-2 rounded border transition-all ${
                              isSelected
                                ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                                : "bg-white text-black border-zinc-200 hover:border-black hover:bg-zinc-50"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold truncate">
                                {sim.title}
                              </span>
                              <span
                                className={`text-[9px] font-mono px-1 py-0.2 rounded border shrink-0 ml-2 ${
                                  isSelected
                                    ? "bg-zinc-800 text-zinc-200 border-zinc-700"
                                    : "bg-zinc-100 text-zinc-600 border-zinc-300"
                                }`}
                              >
                                {sim.badge}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hub Link */}
                  <div className="pt-3 border-t-2 border-zinc-100 mt-3">
                    <Link
                      href="/simulations"
                      onClick={() => setIsDropdownOpen(false)}
                      className="text-xs font-mono font-bold text-black hover:underline flex items-center justify-between"
                    >
                      <span>Explore All 11 Simulations Hub</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Active Simulation Preview */}
                <div className="col-span-6 flex flex-col justify-between bg-zinc-50 p-4 rounded-lg border-2 border-black">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500">
                        {activeSim.chapter}
                      </span>
                      <span className="text-[10px] font-mono font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {activeSim.badge}
                      </span>
                    </div>

                    <h4 className="text-base font-mono font-extrabold text-black mb-1.5">
                      {activeSim.previewTitle}
                    </h4>

                    {/* Light Thumbnail SVG Illustration */}
                    <div className="w-full h-32 bg-white rounded border-2 border-black flex items-center justify-center relative overflow-hidden mb-3 shadow-inner">
                      <SimulationThumbnail id={activeSim.id} />
                    </div>

                    <p className="text-xs font-mono text-zinc-600 leading-relaxed mb-3">
                      {activeSim.previewSummary}
                    </p>

                    {/* Key Formulas */}
                    <div className="bg-white border-2 border-black rounded p-3 shadow-[2px_2px_0px_#000] mb-4">
                      <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase mb-1.5">
                        Governing Equations
                      </div>
                      <div className="space-y-1">
                        {activeSim.formulas.map((formula, idx) => (
                          <div
                            key={idx}
                            className="font-mono text-xs text-black font-semibold bg-zinc-50 px-2 py-1 rounded border border-zinc-200"
                          >
                            {formula}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    href={activeSim.href}
                    onClick={() => setIsDropdownOpen(false)}
                    className="w-full py-2 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded border border-black text-center transition-colors shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
                  >
                    Launch {activeSim.title} →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Nav Option: Practice Link */}
        <Link
          href="/practice"
          className="font-mono text-sm font-extrabold uppercase tracking-wider text-zinc-700 hover:text-black transition-colors"
        >
          Practice
        </Link>
      </div>

      {/* 3. Right Side: Hub Button */}
      <div className="flex items-center gap-3">
        <Link
          href="/simulations"
          className="px-3.5 py-1.5 rounded bg-black text-white font-mono text-xs font-bold border-2 border-black hover:bg-zinc-800 transition-transform shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5"
        >
          Browse All (12) →
        </Link>
      </div>
    </nav>
  );
}
