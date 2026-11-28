import type { Metadata } from "next";
import PendulumHeader from "./components/Header";
import PendulumSimulation from "./components/PendulumSimulation";

export const metadata: Metadata = {
  title: "Simple Pendulum | Class 11 Physics Lab",
  description: "Interactive simple pendulum simulation testing string length, gravity environments, and nonlinear angles.",
};

// Pure Server Component
export default function PendulumPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <PendulumHeader />
      <PendulumSimulation />
    </main>
  );
}
