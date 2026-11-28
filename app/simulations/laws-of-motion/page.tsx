import type { Metadata } from "next";
import LawsOfMotionHeader from "./components/Header";
import InclineSimulation from "./components/InclineSimulation";

export const metadata: Metadata = {
  title: "Laws of Motion & Friction | Class 11 Physics Lab",
  description:
    "Interactive simulation of a block on an inclined plane with static and kinetic friction, normal force, and Newton's second law.",
};

// Pure Server Component
export default function LawsOfMotionPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <LawsOfMotionHeader />
      <InclineSimulation />
    </main>
  );
}
