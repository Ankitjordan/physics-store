import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Projectile Motion Types | Physics Lab",
  description: "Select between Ground Projectile and Building Projectile motion simulations",
};

/**
 * Server Component: Projectile type selection hub with 2 cards
 */
export default function ProjectileHubPage() {
  return (
    <div className="flex-1 flex flex-col justify-between font-sans overflow-y-auto">
      <main className="max-w-4xl mx-auto w-full px-6 py-12 flex-1 flex flex-col items-center justify-center">

        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-mono font-extrabold text-black mb-3 tracking-tight">
            Select Simulation Type
          </h1>
          <p className="text-sm font-mono text-zinc-600 max-w-md mx-auto">
            Explore kinematics with instantaneous velocity vectors across different launch environments.
          </p>
        </div>

        {/* 2 Cards: Ground Projectile & Building Projectile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          {/* Card 1: Ground Projectile */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[5px_5px_0px_#000] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            <div>
              {/* Card Header & Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded border-2 border-black bg-black text-white">
                  Ground Level
                </span>
                <span className="text-xs font-mono text-zinc-500 font-semibold">
                  Flat Surface
                </span>
              </div>


              {/* Hand-Drawn Sketch Icon/Illustration */}
              <div className="h-28 w-full bg-zinc-50 rounded-lg border-2 border-black flex items-center justify-center relative overflow-hidden mb-5">
                <svg
                  className="w-full h-full p-2"
                  viewBox="0 0 200 90"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Ground Line */}
                  <line x1="15" y1="72" x2="185" y2="72" stroke="#18181b" strokeWidth="2.5" />
                  <line x1="15" y1="76" x2="185" y2="76" stroke="#71717a" strokeWidth="1.5" />
                  {/* Ground Hatch marks */}
                  <line x1="30" y1="77" x2="20" y2="87" stroke="#a1a1aa" strokeWidth="1.2" />
                  <line x1="60" y1="77" x2="50" y2="87" stroke="#a1a1aa" strokeWidth="1.2" />
                  <line x1="90" y1="77" x2="80" y2="87" stroke="#a1a1aa" strokeWidth="1.2" />
                  <line x1="120" y1="77" x2="110" y2="87" stroke="#a1a1aa" strokeWidth="1.2" />
                  <line x1="150" y1="77" x2="140" y2="87" stroke="#a1a1aa" strokeWidth="1.2" />
                  {/* Trajectory Parabola */}
                  <path
                    d="M 35 72 Q 100 8 165 72"
                    stroke="#71717a"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* Ball at peak */}
                  <circle cx="100" cy="24" r="10" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                  {/* Vector ux */}
                  <line x1="100" y1="24" x2="132" y2="24" stroke="#18181b" strokeWidth="2" />
                  <polygon points="132,21 138,24 132,27" fill="#18181b" />
                </svg>
              </div>

              <h2 className="text-xl font-mono font-extrabold text-black mb-2">
                Ground Projectile
              </h2>
              <p className="text-xs font-mono text-zinc-600 leading-relaxed mb-4">
                Classic symmetric trajectory launched from ground level. Observe constant horizontal velocity $u_x$ and vertical deceleration under gravity.
              </p>

              {/* Key Formulas */}
              <div className="bg-zinc-50 border border-zinc-300 rounded p-2.5 text-[11px] font-mono text-zinc-700 space-y-1 mb-6">
                <div>• Time: <span className="font-bold">T = 2u_y / g</span></div>
                <div>• Max Height: <span className="font-bold">H = u_y² / 2g</span></div>
                <div>• Range: <span className="font-bold">R = (u² sin 2θ) / g</span></div>
              </div>
            </div>

            <Link
              href="/projectile/projectile-ground"
              className="w-full py-2.5 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded-lg border-2 border-black transition-all text-center block shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
            >
              Launch Ground Simulation →
            </Link>
          </div>

          {/* Card 2: Building Projectile */}
          <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[5px_5px_0px_#000] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            <div>
              {/* Card Header & Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded border-2 border-black bg-black text-white">
                  Elevated Launch
                </span>
                <span className="text-xs font-mono text-zinc-500 font-semibold">
                  From Tower
                </span>
              </div>


              {/* Hand-Drawn Sketch Icon/Illustration */}
              <div className="h-28 w-full bg-zinc-50 rounded-lg border-2 border-black flex items-center justify-center relative overflow-hidden mb-5">
                <svg
                  className="w-full h-full p-2"
                  viewBox="0 0 200 90"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Ground Line */}
                  <line x1="15" y1="72" x2="185" y2="72" stroke="#18181b" strokeWidth="2.5" />
                  <line x1="15" y1="76" x2="185" y2="76" stroke="#71717a" strokeWidth="1.5" />
                  {/* Building Block */}
                  <rect x="25" y="28" width="38" height="44" fill="#f4f4f5" stroke="#18181b" strokeWidth="2.5" />
                  {/* Building windows */}
                  <line x1="33" y1="42" x2="43" y2="42" stroke="#18181b" strokeWidth="1.8" />
                  <line x1="47" y1="42" x2="57" y2="42" stroke="#18181b" strokeWidth="1.8" />
                  <line x1="33" y1="56" x2="43" y2="56" stroke="#18181b" strokeWidth="1.8" />
                  <line x1="47" y1="56" x2="57" y2="56" stroke="#18181b" strokeWidth="1.8" />
                  {/* Trajectory Parabola diving off the rooftop */}
                  <path
                    d="M 63 28 Q 105 28 165 72"
                    stroke="#71717a"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* Ball in air */}
                  <circle cx="110" cy="42" r="9" fill="#ffffff" stroke="#18181b" strokeWidth="2.5" />
                  {/* Vectors */}
                  <line x1="110" y1="42" x2="134" y2="42" stroke="#18181b" strokeWidth="1.8" />
                  <polygon points="134,39 140,42 134,45" fill="#18181b" />
                  <line x1="110" y1="42" x2="110" y2="60" stroke="#18181b" strokeWidth="1.8" />
                  <polygon points="107,60 110,66 113,60" fill="#18181b" />
                </svg>
              </div>

              <h2 className="text-xl font-mono font-extrabold text-black mb-2">
                Building Projectile
              </h2>
              <p className="text-xs font-mono text-zinc-600 leading-relaxed mb-4">
                Launch from the rooftop of a building or tower of height $h$. Test horizontal $(\theta = 0^\circ)$ or angled launches with asymmetric trajectory arcs.
              </p>

              {/* Key Formulas */}
              <div className="bg-zinc-50 border border-zinc-300 rounded p-2.5 text-[11px] font-mono text-zinc-700 space-y-1 mb-6">
                <div>• Time: <span className="font-bold">T = (u_y + √(u_y² + 2gh)) / g</span></div>
                <div>• Peak Height: <span className="font-bold">H = h + u_y² / 2g</span></div>
                <div>• Impact Speed: <span className="font-bold">v = √(u² + 2gh)</span></div>
              </div>
            </div>

            <Link
              href="/projectile/projectile-building"
              className="w-full py-2.5 bg-black hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded-lg border-2 border-black transition-all text-center block shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
            >
              Launch Building Simulation →
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t-2 border-black py-4 text-center text-xs font-mono text-zinc-500">
        Hand-Drawn Physics • Ground & Building Trajectories
      </footer>
    </div>
  );
}
