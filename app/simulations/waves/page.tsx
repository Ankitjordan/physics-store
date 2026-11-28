import type { Metadata } from "next";
import WavesHeader from "./components/Header";
import WavesSimulation from "./components/WavesSimulation";

export const metadata: Metadata = {
  title: "Waves & Travelling Wave Simulator | Class 11 Physics Lab",
  description: "Interactive wave mechanics simulation visualizing transverse travelling waves, standing wave nodes, frequency, and wavelength.",
};

// Pure Server Component
export default function WavesPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-6 max-w-7xl mx-auto">
      <WavesHeader />
      <WavesSimulation />
    </main>
  );
}


