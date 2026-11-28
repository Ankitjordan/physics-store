import type { Metadata } from "next";
import KineticTheoryHeader from "./components/Header";
import GasSimulation from "./components/GasSimulation";

export const metadata: Metadata = {
  title: "Kinetic Theory of Gases | Class 11 Physics Lab",
  description: "Interactive ideal gas simulation demonstrating molecular collisions, pressure-volume relationships, and RMS velocity.",
};

// Pure Server Component
export default function KineticTheoryPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <KineticTheoryHeader />
      <GasSimulation />
    </main>
  );
}


