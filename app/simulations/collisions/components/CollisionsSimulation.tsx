"use client";

import React, { useState, useEffect, useRef } from "react";
import CollisionsFormulaCard from "./FormulaCard";

export default function CollisionsSimulation() {
  const [m1, setM1] = useState(4); // kg
  const [m2, setM2] = useState(2); // kg
  const [u1, setU1] = useState(3); // m/s
  const [u2, setU2] = useState(-2); // m/s
  const [e, setE] = useState(1); // coefficient of restitution
  const [isPlaying, setIsPlaying] = useState(true);

  // Dynamic positions & velocities
  const [state, setState] = useState({
    x1: 180,
    x2: 460,
    v1: 3,
    v2: -2,
    hasCollided: false,
    collisionCount: 0,
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  const handleReset = () => {
    setState({
      x1: 180,
      x2: 460,
      v1: u1,
      v2: u2,
      hasCollided: false,
      collisionCount: 0,
    });
  };

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        setState((prev) => {
          let { x1, x2, v1, v2, hasCollided, collisionCount } = prev;

          // Ball Radii proportional to cube root of mass
          const r1 = 18 + Math.cbrt(m1) * 7;
          const r2 = 18 + Math.cbrt(m2) * 7;

          const pxPerMeter = 60;
          x1 += v1 * pxPerMeter * dt;
          x2 += v2 * pxPerMeter * dt;

          // Track Boundaries
          const trackLeft = 70;
          const trackRight = 630;

          if (x1 - r1 <= trackLeft) {
            x1 = trackLeft + r1;
            v1 = -v1;
          }
          if (x2 + r2 >= trackRight) {
            x2 = trackRight - r2;
            v2 = -v2;
          }

          // Ball-to-Ball Collision Detection
          const dist = x2 - x1;
          const minDist = r1 + r2;

          if (dist <= minDist && v1 > v2) {
            // Exact Physics with Restitution e
            const newV1 = ((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / (m1 + m2);
            const newV2 = ((1 + e) * m1 * v1 + (m2 - e * m1) * v2) / (m1 + m2);

            v1 = newV1;
            v2 = newV2;
            hasCollided = true;
            collisionCount++;

            // Separate slightly along collision normal to prevent sticking
            const overlap = (minDist - dist) + 1;
            x1 -= overlap / 2;
            x2 += overlap / 2;
          }

          return { x1, x2, v1, v2, hasCollided, collisionCount };
        });
      }

      // Draw Air-Track on Canvas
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

          const trackLeft = 70;
          const trackRight = w - 70;
          const trackY = h * 0.65;

          // Air-track base
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(trackLeft, trackY);
          ctx.lineTo(trackRight, trackY);
          ctx.stroke();

          // End bumpers
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(trackLeft, trackY - 45);
          ctx.lineTo(trackLeft, trackY);
          ctx.moveTo(trackRight, trackY - 45);
          ctx.lineTo(trackRight, trackY);
          ctx.stroke();

          // Air-track holes (dotted)
          ctx.fillStyle = "#a1a1aa";
          for (let x = trackLeft + 15; x < trackRight; x += 20) {
            ctx.beginPath();
            ctx.arc(x, trackY + 8, 2, 0, Math.PI * 2);
            ctx.fill();
          }

          // Ball 1
          const r1 = 18 + Math.cbrt(m1) * 7;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#2563eb"; // Blue
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(state.x1, trackY - r1, r1, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#000000";
          ctx.font = "bold 11px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`m₁=${m1}kg`, state.x1, trackY - r1 + 4);

          // Vector 1 arrow
          if (Math.abs(state.v1) > 0.1) {
            const vLen = state.v1 * 22;
            ctx.strokeStyle = "#2563eb";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(state.x1, trackY - r1 - 18);
            ctx.lineTo(state.x1 + vLen, trackY - r1 - 18);
            ctx.stroke();
            ctx.fillStyle = "#2563eb";
            ctx.beginPath();
            ctx.arc(state.x1 + vLen, trackY - r1 - 18, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText(`${state.v1.toFixed(1)} m/s`, state.x1 + vLen / 2, trackY - r1 - 25);
          }

          // Ball 2
          const r2 = 18 + Math.cbrt(m2) * 7;
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#dc2626"; // Red
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(state.x2, trackY - r2, r2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#000000";
          ctx.font = "bold 11px monospace";
          ctx.textAlign = "center";
          ctx.fillText(`m₂=${m2}kg`, state.x2, trackY - r2 + 4);

          // Vector 2 arrow
          if (Math.abs(state.v2) > 0.1) {
            const vLen = state.v2 * 22;
            ctx.strokeStyle = "#dc2626";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(state.x2, trackY - r2 - 18);
            ctx.lineTo(state.x2 + vLen, trackY - r2 - 18);
            ctx.stroke();
            ctx.fillStyle = "#dc2626";
            ctx.beginPath();
            ctx.arc(state.x2 + vLen, trackY - r2 - 18, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText(`${state.v2.toFixed(1)} m/s`, state.x2 + vLen / 2, trackY - r2 - 25);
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
  }, [isPlaying, m1, m2, e, state]);

  // Momentum & Kinetic Energies
  const p1 = m1 * state.v1;
  const p2 = m2 * state.v2;
  const pTotal = p1 + p2;

  const ke1 = 0.5 * m1 * state.v1 * state.v1;
  const ke2 = 0.5 * m2 * state.v2 * state.v2;
  const keTotal = ke1 + ke2;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Air Track Canvas & Metrics */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="relative w-full h-[380px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Type: {e === 1 ? "Elastic (e=1)" : e === 0 ? "Perfect Inelastic (e=0)" : `Partially Inelastic (e=${e})`}
            </span>
          </div>
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Conservation Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Momentum p₁</span>
            <span className="text-base font-bold text-blue-600">{p1.toFixed(1)} kg·m/s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Momentum p₂</span>
            <span className="text-base font-bold text-red-600">{p2.toFixed(1)} kg·m/s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Total Momentum (P)</span>
            <span className="text-base font-bold text-black">{pTotal.toFixed(1)} kg·m/s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Total Kinetic Energy</span>
            <span className="text-base font-bold text-emerald-600">{keTotal.toFixed(1)} J</span>
          </div>
        </div>
      </div>

      {/* Right: Controllers & Presets */}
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
                <span className="text-blue-600">Mass 1 (m₁):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{m1} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={m1}
                onChange={(e) => setM1(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span className="text-red-600">Mass 2 (m₂):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{m2} kg</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={m2}
                onChange={(e) => setM2(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span className="text-blue-600">Initial Velocity u₁:</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{u1} m/s</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                value={u1}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setU1(val);
                  setState((prev) => ({ ...prev, v1: val }));
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span className="text-red-600">Initial Velocity u₂:</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{u2} m/s</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                value={u2}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setU2(val);
                  setState((prev) => ({ ...prev, v2: val }));
                }}
                className="w-full accent-red-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Restitution (e):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{e}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={e}
                onChange={(e) => setE(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
              <div className="text-[10px] text-zinc-500 mt-0.5">1.0 = Perfectly Elastic, 0.0 = Completely Inelastic</div>
            </div>
          </div>

          {/* Presets */}
          <div className="pt-3 border-t border-zinc-200">
            <span className="text-[11px] font-bold text-zinc-600 block mb-1.5">Classic Scenarios:</span>
            <div className="grid grid-cols-3 gap-1.5 text-[10px]">
              <button
                type="button"
                onClick={() => { setM1(3); setM2(3); setU1(4); setU2(-4); setE(1); handleReset(); }}
                className="py-1 rounded border border-black bg-zinc-50 hover:bg-zinc-100 font-bold text-center"
              >
                Equal Masses
              </button>
              <button
                type="button"
                onClick={() => { setM1(8); setM2(2); setU1(3); setU2(0); setE(1); handleReset(); }}
                className="py-1 rounded border border-black bg-zinc-50 hover:bg-zinc-100 font-bold text-center"
              >
                Heavy vs Light
              </button>
              <button
                type="button"
                onClick={() => { setM1(4); setM2(4); setU1(4); setU2(0); setE(0); handleReset(); }}
                className="py-1 rounded border border-black bg-zinc-50 hover:bg-zinc-100 font-bold text-center"
              >
                Stick Together
              </button>
            </div>
          </div>
        </div>

        {/* Server Rendered Formula Card */}
        <CollisionsFormulaCard />
      </div>
    </div>
  );
}
