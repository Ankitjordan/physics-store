"use client";

import React, { useState, useEffect, useRef } from "react";
import SHMFormulaCard from "./FormulaCard";

export default function SHMSimulation() {
  const [mass, setMass] = useState(2); // kg
  const [k, setK] = useState(50); // N/m
  const [amplitude, setAmplitude] = useState(1.5); // m
  const [damping, setDamping] = useState(0); // Damping coefficient b
  const [isPlaying, setIsPlaying] = useState(true);

  // Dynamic state
  const [x, setX] = useState(amplitude);
  const [v, setV] = useState(0);

  // Direct ref for continuous 60fps symplectic physics integration
  const physRef = useRef({ x: amplitude, v: 0 });

  // Graph history
  const historyRef = useRef<Array<{ t: number; x: number; v: number; a: number }>>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const graphCanvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  // Derived physics
  const omega = Math.sqrt(k / mass);
  const period = 2 * Math.PI / omega;
  const frequency = 1 / period;

  const handleReset = () => {
    physRef.current = { x: amplitude, v: 0 };
    setX(amplitude);
    setV(0);
    historyRef.current = [];
  };

  useEffect(() => {
    physRef.current = { x: amplitude, v: 0 };
    setX(amplitude);
    setV(0);
  }, [amplitude]);

  useEffect(() => {
    let lastTime = performance.now();
    let simTime = 0;

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        simTime += dt;

        // Rigorous Symplectic / Semi-Implicit Euler Step
        const curr = physRef.current;
        const springF = -k * curr.x;
        const dampingF = -damping * curr.v;
        const acc = (springF + dampingF) / mass;

        // Velocity first
        curr.v += acc * dt;
        // Position using updated velocity (exact energy-conserving symplectic Euler)
        curr.x += curr.v * dt;

        historyRef.current.push({ t: simTime, x: curr.x, v: curr.v, a: acc });
        if (historyRef.current.length > 250) historyRef.current.shift();

        setX(curr.x);
        setV(curr.v);
      }

      // Draw Main Spring-Mass Canvas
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

          const currX = physRef.current.x;
          const currV = physRef.current.v;

          const wallX = 60;
          const groundY = h * 0.65;
          const equilibriumX = w * 0.52;
          const scalePxPerM = 75;

          const blockX = equilibriumX + currX * scalePxPerM;
          const blockW = 60;
          const blockH = 50;
          const blockY = groundY - blockH;

          // Wall
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(wallX, groundY - 140);
          ctx.lineTo(wallX, groundY);
          ctx.stroke();

          // Wall Hatching
          for (let y = groundY - 130; y < groundY; y += 14) {
            ctx.beginPath();
            ctx.moveTo(wallX, y);
            ctx.lineTo(wallX - 12, y + 10);
            ctx.strokeStyle = "#71717a";
            ctx.stroke();
          }

          // Frictionless Ground Line
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(wallX, groundY);
          ctx.lineTo(w - 30, groundY);
          ctx.stroke();

          // Equilibrium Dashed Line (x = 0)
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = "#9ca3af";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(equilibriumX, groundY - 130);
          ctx.lineTo(equilibriumX, groundY + 25);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.font = "bold 11px monospace";
          ctx.fillStyle = "#71717a";
          ctx.fillText("x = 0 (Mean Position)", equilibriumX - 60, groundY + 38);

          // Draw Coiled Spring from wall to block
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(wallX, blockY + blockH / 2);

          const springStartX = wallX + 15;
          const springEndX = blockX;
          const springWidth = springEndX - springStartX;
          const coils = 16;
          const coilStep = springWidth / coils;
          const coilAmp = 18;

          ctx.lineTo(springStartX, blockY + blockH / 2);
          for (let i = 0; i < coils; i++) {
            const cx = springStartX + i * coilStep + coilStep / 2;
            const cy = blockY + blockH / 2 + (i % 2 === 0 ? -coilAmp : coilAmp);
            ctx.lineTo(cx, cy);
          }
          ctx.lineTo(springEndX, blockY + blockH / 2);
          ctx.stroke();

          // Draw Mass Block
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.fillRect(blockX, blockY, blockW, blockH);
          ctx.strokeRect(blockX, blockY, blockW, blockH);

          // Block Mass text
          ctx.fillStyle = "#000000";
          ctx.font = "bold 13px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`${mass} kg`, blockX + blockW / 2, blockY + blockH / 2 + 5);

          // Displacement vector arrow from equilibrium
          if (Math.abs(currX) > 0.05) {
            ctx.strokeStyle = "#2563eb"; // Blue
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(equilibriumX, groundY - 95);
            ctx.lineTo(blockX + blockW / 2, groundY - 95);
            ctx.stroke();
            ctx.fillStyle = "#2563eb";
            ctx.beginPath();
            ctx.arc(blockX + blockW / 2, groundY - 95, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = "bold 11px monospace";
            ctx.fillText(`x = ${currX.toFixed(2)}m`, (equilibriumX + blockX + blockW / 2) / 2, groundY - 105);
          }

          // Velocity vector arrow from block center
          if (Math.abs(currV) > 0.05) {
            const vLen = currV * 28;
            ctx.strokeStyle = "#059669"; // Emerald
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(blockX + blockW / 2, blockY + blockH / 2);
            ctx.lineTo(blockX + blockW / 2 + vLen, blockY + blockH / 2);
            ctx.stroke();
            ctx.fillStyle = "#059669";
            ctx.beginPath();
            ctx.arc(blockX + blockW / 2 + vLen, blockY + blockH / 2, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.font = "bold 10px monospace";
            ctx.fillText("v", blockX + blockW / 2 + vLen, blockY + blockH / 2 - 8);
          }

          ctx.restore();
        }
      }

      // Draw Graphs Canvas
      const graphCanvas = graphCanvasRef.current;
      if (graphCanvas) {
        const gCtx = graphCanvas.getContext("2d");
        if (gCtx) {
          const gw = graphCanvas.clientWidth;
          const gh = graphCanvas.clientHeight;
          const dpr = window.devicePixelRatio || 1;
          if (graphCanvas.width !== gw * dpr || graphCanvas.height !== gh * dpr) {
            graphCanvas.width = gw * dpr;
            graphCanvas.height = gh * dpr;
          }
          gCtx.save();
          gCtx.scale(dpr, dpr);
          gCtx.clearRect(0, 0, gw, gh);

          const midY = gh / 2;

          // Zero axis
          gCtx.strokeStyle = "#d4d4d8";
          gCtx.lineWidth = 1;
          gCtx.beginPath();
          gCtx.moveTo(0, midY);
          gCtx.lineTo(gw, midY);
          gCtx.stroke();

          const pts = historyRef.current;
          if (pts.length > 2) {
            const dx = gw / 250;

            // 1. Draw Position x(t) curve in Blue
            gCtx.strokeStyle = "#2563eb";
            gCtx.lineWidth = 2;
            gCtx.beginPath();
            for (let i = 0; i < pts.length; i++) {
              const px = i * dx;
              const py = midY - pts[i].x * 22;
              if (i === 0) gCtx.moveTo(px, py);
              else gCtx.lineTo(px, py);
            }
            gCtx.stroke();

            // 2. Draw Velocity v(t) curve in Emerald
            gCtx.strokeStyle = "#059669";
            gCtx.lineWidth = 1.5;
            gCtx.setLineDash([3, 3]);
            gCtx.beginPath();
            for (let i = 0; i < pts.length; i++) {
              const px = i * dx;
              const py = midY - pts[i].v * 10;
              if (i === 0) gCtx.moveTo(px, py);
              else gCtx.lineTo(px, py);
            }
            gCtx.stroke();
            gCtx.setLineDash([]);
          }

          gCtx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, k, mass, damping, amplitude, x, v]);

  const kineticE = 0.5 * mass * v * v;
  const potentialE = 0.5 * k * x * x;
  const totalE = kineticE + potentialE;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Simulation & Live Waveforms */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        {/* Main Visualizer */}
        <div className="relative w-full h-[340px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              x = <span className="text-blue-600">{x.toFixed(2)} m</span>
            </span>
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              v = <span className="text-emerald-600">{v.toFixed(2)} m/s</span>
            </span>
          </div>
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Real-time Oscillograph Graph */}
        <div className="bg-white border-2 border-black rounded-xl p-3 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-200 mb-2 font-mono text-xs">
            <span className="font-bold text-black uppercase">Live Waveform Graph</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-blue-600 font-bold text-[11px]">
                <span className="w-3 h-0.5 bg-blue-600 inline-block"></span> x(t) Displacement
              </span>
              <span className="flex items-center gap-1 text-emerald-600 font-bold text-[11px]">
                <span className="w-3 h-0.5 border-t border-dashed border-emerald-600 inline-block"></span> v(t) Velocity
              </span>
            </div>
          </div>
          <div className="relative w-full h-[120px] bg-zinc-50 rounded border border-zinc-200 overflow-hidden">
            <canvas ref={graphCanvasRef} className="w-full h-full block" />
          </div>
        </div>

        {/* Energy Breakdown Bar */}
        <div className="grid grid-cols-3 gap-3 font-mono text-xs">
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Kinetic Energy (KE)</span>
            <span className="text-base font-bold text-emerald-600">{kineticE.toFixed(1)} J</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Potential Energy (PE)</span>
            <span className="text-base font-bold text-blue-600">{potentialE.toFixed(1)} J</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Total Mechanical Energy</span>
            <span className="text-base font-bold text-black">{totalE.toFixed(1)} J</span>
          </div>
        </div>
      </div>

      {/* Right: Controllers & Governing Equations */}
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
                <span>Spring Constant (k):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{k} N/m</span>
              </div>
              <input
                type="range"
                min="10"
                max="150"
                value={k}
                onChange={(e) => setK(Number(e.target.value))}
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
                min="0.5"
                max="10"
                step="0.5"
                value={mass}
                onChange={(e) => setMass(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Initial Amplitude (A):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{amplitude} m</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={amplitude}
                onChange={(e) => {
                  setAmplitude(Number(e.target.value));
                  setX(Number(e.target.value));
                  setV(0);
                }}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Damping (b):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{damping}</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={damping}
                onChange={(e) => setDamping(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="text-[10px] text-zinc-500 mt-0.5">0 = undamped, &gt;0 = damped</div>
            </div>
          </div>

          {/* Calculated Parameters */}
          <div className="pt-3 border-t border-zinc-200 space-y-1.5 text-[11px]">
            <div className="flex justify-between">
              <span className="text-zinc-600">Angular Frequency (ω):</span>
              <span className="font-bold">{omega.toFixed(2)} rad/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Time Period (T):</span>
              <span className="font-bold">{period.toFixed(2)} s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-600">Frequency (f):</span>
              <span className="font-bold">{frequency.toFixed(2)} Hz</span>
            </div>
          </div>
        </div>

        {/* Server Rendered Formula Card */}
        <SHMFormulaCard />
      </div>
    </div>
  );
}
