"use client";

import React, { useState, useEffect, useRef } from "react";
import WorkEnergyFormulaCard from "./FormulaCard";

export default function WorkEnergySimulation() {
  const [mass, setMass] = useState(5); // kg
  const [appliedForce, setAppliedForce] = useState(40); // N
  const [muK, setMuK] = useState(0.2); // friction coeff
  const [isPlaying, setIsPlaying] = useState(true);

  // Dynamic state
  const [s, setS] = useState(0); // displacement (m)
  const [v, setV] = useState(0); // velocity (m/s)

  // Direct physics ref for 60fps symplectic Euler
  const physRef = useRef({ s: 0, v: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  const g = 9.8;
  const fK = muK * mass * g; // friction force
  const fNet = Math.max(0, appliedForce - fK);
  const a = fNet / mass;

  const handleReset = () => {
    physRef.current = { s: 0, v: 0 };
    setS(0);
    setV(0);
  };

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        const curr = physRef.current;
        curr.v += a * dt;
        curr.s += curr.v * dt;

        // Loop seamlessly once displacement reaches track end (18m)
        if (curr.s > 18) {
          curr.s = 0;
          curr.v = 0;
        }

        setS(curr.s);
        setV(curr.v);
      }

      // Render
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const w = canvas.clientWidth;
          const h = canvas.clientHeight;
          const dpr = window.devicePixelRatio || 1;
          if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
            canvas.width = w * dpr;
            canvas.height = h * dpr;
          }
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, w, h);

          const groundY = h * 0.68;
          const trackLeft = 50;
          const trackRight = w - 50;

          // Ground line
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(trackLeft, groundY);
          ctx.lineTo(trackRight, groundY);
          ctx.stroke();

          // Hatching
          for (let x = trackLeft + 10; x < trackRight; x += 18) {
            ctx.beginPath();
            ctx.moveTo(x, groundY);
            ctx.lineTo(x - 10, groundY + 12);
            ctx.strokeStyle = "#a1a1aa";
            ctx.stroke();
          }

          // Distance markings
          const pxPerM = 28;
          ctx.font = "10px monospace";
          ctx.fillStyle = "#71717a";
          for (let m = 0; m <= 20; m += 2) {
            const mx = trackLeft + 30 + m * pxPerM;
            if (mx < trackRight - 20) {
              ctx.beginPath();
              ctx.moveTo(mx, groundY);
              ctx.lineTo(mx, groundY + 6);
              ctx.strokeStyle = "#71717a";
              ctx.stroke();
              ctx.fillText(`${m}m`, mx - 6, groundY + 20);
            }
          }

          // Block position
          const startX = trackLeft + 30;
          const currS = physRef.current.s;
          const blockX = startX + (currS % 18) * pxPerM;
          const blockW = 65;
          const blockH = 50;
          const blockY = groundY - blockH;

          // Block
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.fillRect(blockX, blockY, blockW, blockH);
          ctx.strokeRect(blockX, blockY, blockW, blockH);

          ctx.fillStyle = "#000000";
          ctx.font = "bold 12px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`${mass} kg`, blockX + blockW / 2, blockY + blockH / 2 + 4);

          // Force F arrow
          if (appliedForce > 0) {
            const fLen = (appliedForce / 80) * 60;
            ctx.strokeStyle = "#2563eb"; // Blue
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(blockX + blockW, blockY + blockH / 2);
            ctx.lineTo(blockX + blockW + fLen, blockY + blockH / 2);
            ctx.stroke();
            ctx.fillStyle = "#2563eb";
            ctx.beginPath();
            ctx.arc(blockX + blockW + fLen, blockY + blockH / 2, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText(`F = ${appliedForce}N`, blockX + blockW + fLen / 2, blockY + blockH / 2 - 8);
          }

          // Friction f arrow
          if (fK > 0) {
            const frLen = (fK / 80) * 60;
            ctx.strokeStyle = "#dc2626"; // Red
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(blockX, groundY);
            ctx.lineTo(blockX - frLen, groundY);
            ctx.stroke();
            ctx.fillStyle = "#dc2626";
            ctx.beginPath();
            ctx.arc(blockX - frLen, groundY, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText(`f = ${fK.toFixed(1)}N`, blockX - frLen / 2, groundY - 8);
          }

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, mass, appliedForce, muK, a, s, v, fK]);

  // Work & Energy calculations
  const workApplied = appliedForce * s;
  const workFriction = fK * s;
  const kineticEnergy = 0.5 * mass * v * v;
  const power = appliedForce * v;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Visualizer */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="relative w-full h-[380px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Displacement: <span className="text-blue-600">{s.toFixed(2)} m</span>
            </span>
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Velocity: <span className="text-emerald-600">{v.toFixed(2)} m/s</span>
            </span>
          </div>
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Work-Energy Bar Graph Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Work Done by Force (W_F)</span>
            <span className="text-base font-bold text-blue-600">+{workApplied.toFixed(1)} J</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Work by Friction (W_f)</span>
            <span className="text-base font-bold text-red-600">−{workFriction.toFixed(1)} J</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Kinetic Energy (KE)</span>
            <span className="text-base font-bold text-emerald-600">{kineticEnergy.toFixed(1)} J</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Instant Power (P)</span>
            <span className="text-base font-bold text-black">{power.toFixed(1)} W</span>
          </div>
        </div>
      </div>

      {/* Right: Controls & Formulas */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] font-mono text-xs flex flex-col gap-4">
          <div className="flex items-center justify-between border-b-2 border-black pb-3">
            <h2 className="text-base font-extrabold uppercase text-black">Controllers</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1 bg-black text-white font-bold rounded border border-black hover:bg-zinc-800 transition-colors"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1 bg-white text-black font-bold rounded border border-black hover:bg-zinc-100 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Applied Force (F):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{appliedForce} N</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={appliedForce}
                onChange={(e) => setAppliedForce(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Mass (m):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{mass} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={mass}
                onChange={(e) => setMass(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Friction Coeff (μ_k):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{muK}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="0.6"
                step="0.05"
                value={muK}
                onChange={(e) => setMuK(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </div>

          {/* Presets */}
          <div className="pt-3 border-t border-zinc-200">
            <span className="text-[11px] font-bold text-zinc-600 block mb-1.5">Presets:</span>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => { setAppliedForce(50); setMuK(0); handleReset(); }}
                className="py-1 px-1 bg-zinc-50 border border-black rounded font-bold hover:bg-zinc-100"
              >
                Frictionless (μ=0)
              </button>
              <button
                type="button"
                onClick={() => { setAppliedForce(fK); handleReset(); }}
                className="py-1 px-1 bg-zinc-50 border border-black rounded font-bold hover:bg-zinc-100"
              >
                Balanced (F = f_k)
              </button>
            </div>
          </div>
        </div>

        {/* Server Rendered Formula Card */}
        <WorkEnergyFormulaCard />
      </div>
    </div>
  );
}
