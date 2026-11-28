import React from "react";

export default function WavesFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Wave Equations</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Wave Velocity: <span className="font-bold">v = f · λ = ω / k</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Harmonic Wave: <span className="font-bold">y(x,t) = A · sin(kx − ωt)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Angular Parameters: <span className="font-bold">k = 2π/λ,  ω = 2πf</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Standing Wave: <span className="font-bold">y = 2A · sin(kx) · cos(ωt)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Particle Velocity: <span className="font-bold">v_p = ∂y/∂t = −ωA · cos(kx − ωt)</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Transverse Motion:</span> In a transverse wave on a string, individual particles oscillate perpendicular to the propagation axis. Notice the red bead moving strictly up and down with maximum velocity at zero displacement.
      </div>
    </div>
  );
}

