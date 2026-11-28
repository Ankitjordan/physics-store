import type { Metadata } from "next";
import GroundSimulationContainer from "./components/GroundSimulationContainer";

export const metadata: Metadata = {
  title: "Ground Projectile Simulation | Physics Lab",
  description: "Hand-drawn simulation of projectile motion launched from ground level",
};

/**
 * Server Component: Ground Projectile page (/projectile/projectile-ground)
 */
export default function GroundProjectilePage() {
  return (
    <main className="flex-1 w-full h-full relative overflow-hidden bg-white select-none flex flex-col">
      <GroundSimulationContainer />
    </main>
  );
}
