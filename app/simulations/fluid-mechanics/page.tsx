import type { Metadata } from "next";
import FluidHeader from "./components/Header";
import FluidSimulation from "./components/FluidSimulation";

export const metadata: Metadata = {
  title: "Fluid Mechanics & Bernoulli Principle | Class 11 Physics Lab",
  description: "Interactive Venturi tube and fluid flow simulation visualizing equation of continuity and Bernoulli pressure differentials.",
};

// Pure Server Component
export default function FluidMechanicsPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <FluidHeader />
      <FluidSimulation />
    </main>
  );
}


