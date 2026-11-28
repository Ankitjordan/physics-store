import React from "react";

export default function PendulumFormulaCard() {
  return (
    <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[4px_4px_0px_#000] font-mono text-xs">
      <h3 className="font-extrabold uppercase mb-2 text-black">Pendulum Equations</h3>
      <div className="space-y-1.5 text-zinc-800 text-[11px]">
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Small-Angle Period: <span className="font-bold">T = 2π√(L / g)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Restoring Torque: <span className="font-bold">τ = −mgL · sin(θ)</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Differential Eq: <span className="font-bold">d²θ/dt² + (g/L)sinθ = 0</span>
        </div>
        <div className="p-1.5 bg-white rounded border border-zinc-300">
          • Large-Angle Correction: <span className="font-bold">T ≈ T₀ · (1 + θ₀² / 16)</span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-zinc-200 text-[10px] text-zinc-600 leading-normal">
        <span className="font-bold text-zinc-800">Small Angle Rule:</span> $T = 2\pi\sqrt{L/g}$ holds accurately only when $\sin\theta \approx \theta$ (i.e. $\theta &lt; 15^\circ$). Beyond this, the period increases with initial amplitude $\theta_0$.
      </div>
    </div>
  );
}

