import type { Metadata } from "next";
import WorkEnergyHeader from "./components/Header";
import WorkEnergySimulation from "./components/WorkEnergySimulation";

export const metadata: Metadata = {
  title: "Work, Energy & Power | Class 11 Physics Lab",
  description: "Interactive work-energy theorem simulation tracking kinetic energy, work done by forces, friction dissipation, and power.",
};

// Pure Server Component
export default function WorkEnergyPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <WorkEnergyHeader />
      <WorkEnergySimulation />
    </main>
  );
}
