import React from "react";

export default function WorkEnergyFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Work-Energy Theorem</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Theorem: <span className="font-bold">W_net = ΔK = ½mv² − ½mu₀²</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Work of Force: <span className="font-bold">W_F = F · s · cos(0°) = F · s</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Work of Friction: <span className="font-bold">W_f = −f_k · s = −μ_k mg · s</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Instantaneous Power: <span className="font-bold">P = dW/dt = F · v</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Physical Insight:</span> The net work done on an object equals the change in its kinetic energy. Friction converts mechanical energy into thermal dissipation.
      </div>
    </div>
  );
}

