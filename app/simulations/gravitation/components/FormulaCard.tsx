import React from "react";

export default function GravitationFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Gravitational Mechanics</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Orbital Velocity: <span className="font-bold">v_o = √(GM / r)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Escape Velocity: <span className="font-bold">v_e = √(2GM / R) = √2 · v_o</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Kepler&apos;s 3rd Law: <span className="font-bold">T² = (4π² / GM) · r³</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Centripetal Balance: <span className="font-bold">m v_o² / r = G M m / r²</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Satellite Principles:</span> Orbital speed depends strictly on central planet mass $M$ and orbit radius $r$, independent of satellite mass $m$.
      </div>
    </div>
  );
}

