import type { Metadata } from "next";
import Link from "next/link";
import { SimulationThumbnail } from "@/components/simulations/SimulationThumbnails";

export const metadata: Metadata = {
  title: "Class 11 CBSE Physics Simulations | Interactive Physics Lab",
  description: "Comprehensive suite of 12 interactive Class 11 CBSE Physics simulations covering mechanics, oscillations, gravitation, fluids, and thermodynamics.",
};

interface SimCard {
  id: string;
  title: string;
  chapter: string;
  chapterNum: string;
  href: string;
  badge: string;
  desc: string;
  formula: string;
  parameters: string;
}

const ALL_SIMULATIONS: SimCard[] = [
  {
    id: "projectile",
    title: "Projectile Motion",
    chapter: "Motion in a Plane",
    chapterNum: "Chapter 4",
    href: "/simulations/projectile",
    badge: "Kinematics",
    desc: "Symmetric and elevated 2D trajectory flight with instantaneous ux and uy orthogonal velocity vectors.",
    formula: "R = (u² sin 2θ) / g  |  H = u_y² / 2g",
    parameters: "Angle θ, Launch Speed u, Gravity g, Elevation h",
  },
  {
    id: "incline",
    title: "Laws of Motion & Friction",
    chapter: "Laws of Motion",
    chapterNum: "Chapter 5",
    href: "/simulations/laws-of-motion",
    badge: "Dynamics",
    desc: "Block on an inclined plane. Observe static equilibrium, impending motion, sliding acceleration, and normal force.",
    formula: "N = mg·cosθ  |  f_s(max) = μ_s·N  |  F = ma",
    parameters: "Mass m, Applied Force F, Angle θ, Friction μ_s, μ_k",
  },
  {
    id: "shm",
    title: "Simple Harmonic Motion",
    chapter: "Oscillations",
    chapterNum: "Chapter 14",
    href: "/simulations/shm",
    badge: "Oscillations",
    desc: "Spring-mass harmonic oscillator with real-time displacement, velocity, acceleration graphs, and energy bars.",
    formula: "T = 2π√(m / k)  |  E = ½ k A²",
    parameters: "Mass m, Spring Constant k, Amplitude A, Damping b",
  },
  {
    id: "pendulum",
    title: "Simple Pendulum",
    chapter: "Oscillations",
    chapterNum: "Chapter 14",
    href: "/simulations/pendulum",
    badge: "Oscillations",
    desc: "Nonlinear simple pendulum exploring small-angle period formula vs large-angle nonlinear swing across celestial gravities.",
    formula: "T = 2π√(L / g)  |  τ = −mgL·sinθ",
    parameters: "Length L, Initial Angle θ₀, Gravity g (Earth, Moon, Jupiter)",
  },
  {
    id: "collisions",
    title: "Momentum & Collisions",
    chapter: "Laws of Motion / Work & Energy",
    chapterNum: "Chapter 5 & 6",
    href: "/simulations/collisions",
    badge: "Conservation",
    desc: "1D collision track with 2 moving masses. Compare velocities before and after, momentum conservation, and restitution.",
    formula: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂  |  e = −(v₂ − v₁) / (u₂ − u₁)",
    parameters: "Masses m₁, m₂, Velocities u₁, u₂, Restitution e",
  },
  {
    id: "workEnergy",
    title: "Work, Energy & Power",
    chapter: "Work, Energy & Power",
    chapterNum: "Chapter 6",
    href: "/simulations/work-energy",
    badge: "Energy",
    desc: "Moving block demonstrating the work-energy theorem with live energy tracking, work done by friction, and instant power.",
    formula: "W_net = ΔK = ½mv² − ½mu²  |  P = F · v",
    parameters: "Mass m, Applied Force F, Friction μ, Displacement s",
  },
  {
    id: "gravitation",
    title: "Gravitation & Satellite Motion",
    chapter: "Gravitation",
    chapterNum: "Chapter 8",
    href: "/simulations/gravitation",
    badge: "Astrophysics",
    desc: "Orbital mechanics around central planet. Observe circular vs elliptical Keplerian orbits, orbital velocity, and escape speed.",
    formula: "v_o = √(GM / r)  |  v_e = √(2GM / R)  |  T² ∝ r³",
    parameters: "Planet Mass M, Orbit Altitude h, Orbit Radius r",
  },
  {
    id: "fluid",
    title: "Fluid Mechanics & Bernoulli",
    chapter: "Mechanical Properties of Fluids",
    chapterNum: "Chapter 10",
    href: "/simulations/fluid-mechanics",
    badge: "Fluids",
    desc: "Venturi meter fluid flow. Visualizes continuity equation, Bernoulli pressure differential, and manometer fluid height.",
    formula: "A₁v₁ = A₂v₂  |  P₁ − P₂ = ½ρ(v₂² − v₁²)",
    parameters: "Fluid Density ρ, Pipe Radii r₁, r₂, Flow Speed v₁",
  },
  {
    id: "thermodynamics",
    title: "Thermodynamics & Work",
    chapter: "Thermodynamics",
    chapterNum: "Chapter 11",
    href: "/simulations/thermodynamics",
    badge: "Thermal Dynamics",
    desc: "Movable cylinder piston with real-time P–V diagram, shaded work done W = ∫P dV, and First Law energy exchanges.",
    formula: "ΔQ = ΔU + W  |  W = ∫ P dV  |  W_iso = nRT ln(V_f / V_i)",
    parameters: "Process (Isothermal, Adiabatic, Isobaric, Isochoric), Volume V, Temperature T, Molecules N",
  },
  {
    id: "gas",
    title: "Kinetic Theory of Gases",
    chapter: "Kinetic Theory",
    chapterNum: "Chapter 13",
    href: "/simulations/kinetic-theory",
    badge: "Thermodynamics",
    desc: "Gas molecules in container with movable piston. Demonstrates pressure from molecular wall collisions and RMS speed.",
    formula: "PV = N k_B T  |  v_rms = √(3RT / M)",
    parameters: "Temperature T, Number of Molecules N, Volume V",
  },
  {
    id: "thermal",
    title: "Thermal Physics & Expansion",
    chapter: "Thermal Properties of Matter",
    chapterNum: "Chapter 11",
    href: "/simulations/thermal-physics",
    badge: "Heat",
    desc: "Linear thermal expansion of metal rods with micrometer dial indicator, heater power, and specific heat capacity.",
    formula: "ΔL = L₀ · α · ΔT  |  Q = m · c · ΔT",
    parameters: "Material (Copper, Al, Iron), Heat Power P, Mass m",
  },
  {
    id: "waves",
    title: "Waves on a String",
    chapter: "Waves",
    chapterNum: "Chapter 15",
    href: "/simulations/waves",
    badge: "Wave Mechanics",
    desc: "Transverse travelling waves and standing wave nodes/antinodes. Observe particle vs wave velocity and wavelength measurements.",
    formula: "v = f · λ  |  y = A·sin(kx − ωt)",
    parameters: "Frequency f, Wavelength λ, Wave Speed v, Amplitude A",
  },
];

export default function SimulationsHubPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 py-10 px-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block px-3 py-1 rounded-full border border-black bg-white text-xs font-mono font-bold mb-3 shadow-[2px_2px_0px_#000]">
            CBSE CLASS 11 PHYSICS SUITE
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-mono font-extrabold text-black tracking-tight mb-4">
            Interactive Physics Simulations
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 font-mono max-w-2xl mx-auto leading-relaxed">
            Hands-on visual laboratories designed to build deep physical intuition with real-time vector math, differential equations, and interactive controls.
          </p>
        </div>

        {/* Grid of Simulation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ALL_SIMULATIONS.map((sim) => (
            <div
              key={sim.href}
              className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] flex flex-col justify-between hover:-translate-y-1 transition-transform"
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black text-white">
                    {sim.chapterNum}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-zinc-300 text-zinc-600">
                    {sim.badge}
                  </span>
                </div>

                {/* Hand-Drawn Sketch Preview Photo / Illustration */}
                <div className="h-28 w-full bg-zinc-50 rounded-lg border-2 border-black flex items-center justify-center relative overflow-hidden mb-4 shadow-inner">
                  <SimulationThumbnail id={sim.id} />
                </div>

                <div className="text-xs font-mono text-zinc-500 mb-1">{sim.chapter}</div>
                <h3 className="text-lg font-mono font-bold text-black mb-2">
                  {sim.title}
                </h3>
                <p className="text-xs font-mono text-zinc-600 leading-relaxed mb-4">
                  {sim.desc}
                </p>

                {/* Parameters & Formulas */}
                <div className="space-y-2 mb-5">
                  <div className="bg-zinc-50 p-2 rounded border border-zinc-200 text-[11px] font-mono">
                    <span className="text-zinc-500 block text-[9px] uppercase font-bold">Key Formula</span>
                    <span className="font-bold text-black">{sim.formula}</span>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">
                    <span className="font-bold text-zinc-700">Inputs:</span> {sim.parameters}
                  </div>
                </div>
              </div>

              {/* Launch CTA */}
              <Link
                href={sim.href}
                className="w-full py-2 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded border border-black text-center transition-colors shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
              >
                Launch Simulation →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
