import type { Metadata } from "next";
import BuildingSimulationContainer from "./components/BuildingSimulationContainer";

export const metadata: Metadata = {
  title: "Building Projectile Simulation | Physics Lab",
  description: "Hand-drawn simulation of projectile motion launched from a building rooftop",
};

/**
 * Server Component: Building Projectile page (/projectile/projectile-building)
 */
export default function BuildingProjectilePage() {
  return (
    <main className="flex-1 w-full h-full relative overflow-hidden bg-white select-none flex flex-col">
      <BuildingSimulationContainer />
    </main>
  );
}
