import type { Metadata } from "next";
import CollisionsHeader from "./components/Header";
import CollisionsSimulation from "./components/CollisionsSimulation";

export const metadata: Metadata = {
  title: "Momentum & Collisions | Class 11 Physics Lab",
  description: "Interactive 1D collision simulator exploring conservation of momentum, elastic and inelastic collisions.",
};

// Pure Server Component
export default function CollisionsPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <CollisionsHeader />
      <CollisionsSimulation />
    </main>
  );
}
