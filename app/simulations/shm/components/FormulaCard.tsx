import React from "react";

export default function SHMFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Oscillation Formulas</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Time Period: <span className="font-bold">T = 2π√(m / k)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Position: <span className="font-bold">x(t) = A·cos(ωt + φ)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Velocity: <span className="font-bold">v(t) = −Aω·sin(ωt + φ)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Acceleration: <span className="font-bold">a(t) = −ω²·x(t)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Total Energy: <span className="font-bold">E = ½ k A² = ½ m v² + ½ k x²</span>
        </div>
      </div>
    </div>
  );
}

