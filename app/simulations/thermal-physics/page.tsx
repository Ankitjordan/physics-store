import type { Metadata } from "next";
import ThermalHeader from "./components/Header";
import ThermalSimulation from "./components/ThermalSimulation";

export const metadata: Metadata = {
  title: "Thermal Physics & Expansion | Class 11 Physics Lab",
  description: "Interactive thermal physics simulator demonstrating linear thermal expansion of solids and specific heat capacity.",
};

// Pure Server Component
export default function ThermalPhysicsPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <ThermalHeader />
      <ThermalSimulation />
    </main>
  );
}


