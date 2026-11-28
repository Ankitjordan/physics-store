import type { Metadata } from "next";
import SHMHeader from "./components/Header";
import SHMSimulation from "./components/SHMSimulation";

export const metadata: Metadata = {
  title: "Simple Harmonic Motion (SHM) | Class 11 Physics Lab",
  description: "Interactive spring-mass oscillator with real-time displacement, velocity, and energy graphs.",
};

// Pure Server Component
export default function SHMPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <SHMHeader />
      <SHMSimulation />
    </main>
  );
}
