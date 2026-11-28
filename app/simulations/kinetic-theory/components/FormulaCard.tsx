import React from "react";

export default function KineticTheoryFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Ideal Gas Equations</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Ideal Gas Equation: <span className="font-bold">P · V = N · k_B · T</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • RMS Velocity: <span className="font-bold">v_rms = √(3RT / M) = √(3k_BT / m)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Kinetic Pressure: <span className="font-bold">P = ⅓ · ρ · v_rms²</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Average Kinetic Energy: <span className="font-bold">⟨E_k⟩ = ³⁄₂ · k_B · T</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Microscopic Origins of Pressure:</span> Pressure arises from the continuous elastic momentum collisions of gas particles colliding against the container boundary. Doubling absolute temperature increases v_rms by √2 and raises kinetic wall impulse.
      </div>
    </div>
  );
}
