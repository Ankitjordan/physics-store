import type { Metadata } from "next";
import ThermodynamicsHeader from "./components/Header";
import ThermodynamicsSimulation from "./components/ThermodynamicsSimulation";

export const metadata: Metadata = {
  title: "Thermodynamics: Work Done & P-V Diagram | Class 11 Physics Lab",
  description:
    "Interactive thermodynamic cylinder with movable piston. Compress or expand the gas to observe thermodynamic processes, dynamic P-V indicator trajectories, and real-time work done integration W = ∫P dV.",
};

export default function ThermodynamicsPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <ThermodynamicsHeader />
      <ThermodynamicsSimulation />
    </main>
  );
}

