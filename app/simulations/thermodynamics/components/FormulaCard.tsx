import React from "react";

export default function ThermodynamicsFormulaCard() {
  return (
    <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] font-mono text-xs flex flex-col gap-4">
      <div className="border-b-2 border-black pb-2 flex items-center justify-between">
        <h3 className="text-sm font-extrabold uppercase text-black">
          Thermodynamic Equations &amp; Work
        </h3>
        <span className="text-[10px] text-zinc-500 font-bold uppercase">First Law</span>
      </div>

      <div className="space-y-2">
        <div className="p-2.5 bg-zinc-50 border border-zinc-200 rounded">
          <div className="text-[10px] text-zinc-500 font-bold mb-0.5">First Law of Thermodynamics:</div>
          <div className="text-black font-extrabold text-sm">ΔQ = ΔU + W</div>
        </div>

        <div className="p-2.5 bg-zinc-50 border border-zinc-200 rounded">
          <div className="text-[10px] text-zinc-500 font-bold mb-0.5">General Work Done by Gas:</div>
          <div className="text-indigo-800 font-bold">W = ∫ P · dV  (Area under P–V Curve)</div>
        </div>

        <div className="p-2.5 bg-zinc-50 border border-zinc-200 rounded">
          <div className="text-[10px] text-zinc-500 font-bold mb-0.5">Isothermal Process (T = Const):</div>
          <div className="text-emerald-700 font-bold">W = n R T · ln(V_f / V_i) ,  ΔU = 0</div>
        </div>

        <div className="p-2.5 bg-zinc-50 border border-zinc-200 rounded">
          <div className="text-[10px] text-zinc-500 font-bold mb-0.5">Adiabatic Process (Q = 0):</div>
          <div className="text-purple-700 font-bold">P V^γ = Const ,  W = (P_i V_i − P_f V_f)/(γ − 1)</div>
        </div>

        <div className="p-2.5 bg-zinc-50 border border-zinc-200 rounded">
          <div className="text-[10px] text-zinc-500 font-bold mb-0.5">Isobaric Process (P = Const):</div>
          <div className="text-amber-800 font-bold">W = P · (V_f − V_i) = n R ΔT</div>
        </div>
      </div>

      <div className="p-3 bg-zinc-100 border border-zinc-300 rounded text-[11px] text-zinc-700 leading-relaxed">
        <span className="font-extrabold text-black block mb-1">Microscopic Work Mechanism:</span>
        When the piston compresses inward, gas molecules rebound off the advancing face with increased speed, gaining kinetic energy (work done ON gas, W &lt; 0). During expansion, molecules rebound off a receding face, losing speed and performing work (W &gt; 0).
      </div>
    </div>
  );
}

