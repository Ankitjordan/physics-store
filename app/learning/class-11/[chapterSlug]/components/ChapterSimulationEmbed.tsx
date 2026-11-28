"use client";

import React from "react";
import dynamic from "next/dynamic";

const SimFallback = ({ label }: { label: string }) => (
  <div className="w-full h-[400px] bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_#000] flex flex-col items-center justify-center gap-3 font-mono">
    <div className="w-7 h-7 border-3 border-black border-t-transparent rounded-full animate-spin" />
    <span className="text-xs text-zinc-600 font-bold">
      Mounting Experimental Workbench ({label})...
    </span>
  </div>
);

const InclineSimulation = dynamic(
  () => import("@/app/simulations/laws-of-motion/components/InclineSimulation"),
  { ssr: false, loading: () => <SimFallback label="Inclined Plane & Friction Dynamics" /> }
);

const WorkEnergySimulation = dynamic(
  () => import("@/app/simulations/work-energy/components/WorkEnergySimulation"),
  { ssr: false, loading: () => <SimFallback label="Work-Energy Mechanical Dynamics" /> }
);

const GravitationSimulation = dynamic(
  () => import("@/app/simulations/gravitation/components/GravitationSimulation"),
  { ssr: false, loading: () => <SimFallback label="Orbital Gravitational Field Mechanics" /> }
);

const CollisionsSimulation = dynamic(
  () => import("@/app/simulations/collisions/components/CollisionsSimulation"),
  { ssr: false, loading: () => <SimFallback label="1D Momentum & Impact Restitution" /> }
);

const ThermalSimulation = dynamic(
  () => import("@/app/simulations/thermal-physics/components/ThermalSimulation"),
  { ssr: false, loading: () => <SimFallback label="Linear Thermal Expansion & Specific Heat" /> }
);

const GasSimulation = dynamic(
  () => import("@/app/simulations/kinetic-theory/components/GasSimulation"),
  { ssr: false, loading: () => <SimFallback label="Ideal Gas Kinetic Molecular Collisions" /> }
);

const SHMSimulation = dynamic(
  () => import("@/app/simulations/shm/components/SHMSimulation"),
  { ssr: false, loading: () => <SimFallback label="Harmonic Oscillator & Phase Dynamics" /> }
);

const WavesSimulation = dynamic(
  () => import("@/app/simulations/waves/components/WavesSimulation"),
  { ssr: false, loading: () => <SimFallback label="Transverse & Standing Waves Rig" /> }
);

const GroundSimulation = dynamic(
  () => import("@/app/simulations/projectile/projectile-ground/components/GroundSimulationContainer"),
  { ssr: false, loading: () => <SimFallback label="Kinematics Trajectory Sandbox" /> }
);

const ThermodynamicsSimulation = dynamic(
  () => import("@/app/simulations/thermodynamics/components/ThermodynamicsSimulation"),
  { ssr: false, loading: () => <SimFallback label="Thermodynamic P-V Diagram & Work" /> }
);

interface ChapterSimulationEmbedProps {
  slug: string;
}

export default function ChapterSimulationEmbed({ slug }: ChapterSimulationEmbedProps) {
  let simComponent: React.ReactNode = null;

  switch (slug) {
    case "thermodynamics":
      simComponent = <ThermodynamicsSimulation />;
      break;
    case "laws-of-motion":
      simComponent = <InclineSimulation />;
      break;
    case "work-energy-and-power":
      simComponent = <WorkEnergySimulation />;
      break;
    case "gravitation":
      simComponent = <GravitationSimulation />;
      break;
    case "system-of-particles-and-rotational-motion":
      simComponent = <CollisionsSimulation />;
      break;
    case "thermal-properties-of-matter":
      simComponent = <ThermalSimulation />;
      break;
    case "kinetic-theory":
      simComponent = <GasSimulation />;
      break;
    case "oscillations":
      simComponent = <SHMSimulation />;
      break;
    case "waves":
      simComponent = <WavesSimulation />;
      break;
    case "motion-in-a-straight-line":
      simComponent = <GroundSimulation />;
      break;
    default:
      return null;
  }

  return (
    <div className="w-full my-6 font-mono">
      <div className="flex items-center justify-between pb-2 mb-3 border-b-2 border-zinc-200">
        <span className="text-xs font-mono font-extrabold text-black uppercase flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          Interactive Experimental Workbench (Live Simulation)
        </span>
        <span className="text-[11px] text-zinc-500 hidden sm:inline">
          Full Parameter Adjustment &amp; Real-Time Feedback
        </span>
      </div>

      <div className="w-full rounded-2xl border-2 border-black bg-zinc-50 p-2 sm:p-4 shadow-[6px_6px_0px_#000] overflow-x-auto">
        {simComponent}
      </div>
    </div>
  );
}

