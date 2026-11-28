import type { Metadata } from "next";
import GravitationHeader from "./components/Header";
import GravitationSimulation from "./components/GravitationSimulation";

export const metadata: Metadata = {
  title: "Gravitation & Satellite Motion | Class 11 Physics Lab",
  description: "Interactive satellite orbit and gravitation simulator exploring orbital velocity, Kepler's laws, and escape velocity.",
};

export default function GravitationPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <GravitationHeader />
      <GravitationSimulation />
    </main>
  );
}


