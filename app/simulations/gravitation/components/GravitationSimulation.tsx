"use client";

import React, { useState, useEffect, useRef } from "react";
import GravitationFormulaCard from "./FormulaCard";

export default function GravitationSimulation() {
  const [altitudeKm, setAltitudeKm] = useState(1200); // km above surface
  const [planetMassExp, setPlanetMassExp] = useState(1); // multiplier (1.0 = Earth mass)
  const [isPlaying, setIsPlaying] = useState(true);

  // Constants (scaled for visual canvas)
  const GM = 80000 * planetMassExp;
  const planetRadiusPx = 50;

  // Dynamic satellite state
  const [sat, setSat] = useState({
    x: 0,
    y: -140,
    vx: 24,
    vy: 0,
    trail: [] as Array<{ x: number; y: number }>,
  });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  // Circular orbital velocity for current radius
  const currentR = Math.hypot(sat.x, sat.y);
  const circularV = Math.sqrt(GM / Math.max(currentR, 1));
  const currentV = Math.hypot(sat.vx, sat.vy);
  const periodEst = 2 * Math.PI * Math.sqrt(Math.pow(currentR, 3) / GM);

  const handleResetCircular = () => {
    const r = planetRadiusPx + altitudeKm * 0.08;
    const v = Math.sqrt(GM / r);
    setSat({
      x: 0,
      y: -r,
      vx: v,
      vy: 0,
      trail: [],
    });
  };

  useEffect(() => {
    handleResetCircular();
  }, [altitudeKm, planetMassExp]);

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      if (isPlaying) {
        setSat((prev) => {
          let { x, y, vx, vy, trail } = prev;

          // Symplectic Verlet integration sub-steps for orbital stability
          const subSteps = 4;
          const subDt = dt / subSteps;

          for (let s = 0; s < subSteps; s++) {
            const r = Math.hypot(x, y);
            if (r > planetRadiusPx) {
              const fMag = GM / (r * r);
              const ax = -fMag * (x / r);
              const ay = -fMag * (y / r);

              vx += ax * subDt;
              vy += ay * subDt;
              x += vx * subDt;
              y += vy * subDt;
            }
          }

          const newTrail = [...trail, { x, y }];
          if (newTrail.length > 220) newTrail.shift();

          return { x, y, vx, vy, trail: newTrail };
        });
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

          const centerX = w / 2;
          const centerY = h / 2;

          ctx.translate(centerX, centerY);

          // Starfield subtle dots
          ctx.fillStyle = "#d4d4d8";
          for (let i = 0; i < 40; i++) {
            const sx = ((i * 73) % w) - w / 2;
            const sy = ((i * 127) % h) - h / 2;
            ctx.fillRect(sx, sy, 1.5, 1.5);
          }

          // Central Planet (Earth style with hand-drawn rings)
          ctx.fillStyle = "#fafafa";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, planetRadiusPx, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Planet internal continents / line details
          ctx.strokeStyle = "#71717a";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(-10, -10, 18, 0.2, 2.8);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(15, 15, 20, 3.2, 5.8);
          ctx.stroke();

          ctx.font = "bold 11px monospace";
          ctx.fillStyle = "#000000";
          ctx.textAlign = "center";
          ctx.fillText("PLANET", 0, 4);

          // Orbit Trail
          if (sat.trail.length > 1) {
            ctx.strokeStyle = "#2563eb";
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            for (let i = 0; i < sat.trail.length; i++) {
              const pt = sat.trail[i];
              if (i === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            }
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Satellite
          ctx.save();
          ctx.translate(sat.x, sat.y);

          // Body
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2;
          ctx.fillRect(-6, -6, 12, 12);
          ctx.strokeRect(-6, -6, 12, 12);

          // Solar panels
          ctx.fillStyle = "#3b82f6";
          ctx.fillRect(-18, -4, 10, 8);
          ctx.strokeRect(-18, -4, 10, 8);
          ctx.fillRect(8, -4, 10, 8);
          ctx.strokeRect(8, -4, 10, 8);

          ctx.restore();

          // Gravitational Force Vector (Pointing towards planet center)
          ctx.strokeStyle = "#dc2626"; // Red
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sat.x, sat.y);
          const fScale = 0.25;
          ctx.lineTo(sat.x * (1 - fScale), sat.y * (1 - fScale));
          ctx.stroke();
          ctx.fillStyle = "#dc2626";
          ctx.beginPath();
          ctx.arc(sat.x * (1 - fScale), sat.y * (1 - fScale), 3, 0, Math.PI * 2);
          ctx.fill();

          // Velocity Vector (Tangential)
          ctx.strokeStyle = "#059669"; // Emerald
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(sat.x, sat.y);
          ctx.lineTo(sat.x + sat.vx * 2.5, sat.y + sat.vy * 2.5);
          ctx.stroke();
          ctx.fillStyle = "#059669";
          ctx.beginPath();
          ctx.arc(sat.x + sat.vx * 2.5, sat.y + sat.vy * 2.5, 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, GM, planetRadiusPx, sat]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Orbital Canvas */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        <div className="relative w-full h-[460px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
          <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Orbital Speed: <span className="text-emerald-600">{currentV.toFixed(1)} km/s</span>
            </span>
            <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
              Radius: <span className="text-blue-600">{(currentR * 60).toFixed(0)} km</span>
            </span>
          </div>

          <div className="absolute top-3 right-4 z-10 flex items-center gap-3 font-mono text-[11px] bg-white/95 px-3 py-1 rounded border border-black shadow-[2px_2px_0px_#000]">
            <span className="flex items-center gap-1 text-emerald-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span> Velocity (v)
            </span>
            <span className="flex items-center gap-1 text-red-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-600"></span> Gravity (F_g)
            </span>
          </div>

          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 font-mono">
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Circular Velocity (v_c)</span>
            <span className="text-base font-bold text-emerald-600">{circularV.toFixed(1)} km/s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Escape Velocity (v_e)</span>
            <span className="text-base font-bold text-black">{(circularV * Math.SQRT2).toFixed(1)} km/s</span>
          </div>
          <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
            <span className="text-zinc-500 uppercase text-[10px] block">Est. Orbit Period (T)</span>
            <span className="text-base font-bold text-blue-600">{periodEst.toFixed(1)} s</span>
          </div>
        </div>
      </div>

      {/* Right: Controllers & Equations */}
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
                onClick={handleResetCircular}
                className="px-3 py-1 bg-white text-black font-bold rounded border border-black hover:bg-zinc-100 transition-colors"
              >
                Reset Orbit
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Orbital Altitude:</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{altitudeKm} km</span>
              </div>
              <input
                type="range"
                min="400"
                max="2500"
                step="50"
                value={altitudeKm}
                onChange={(e) => setAltitudeKm(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Planet Mass Multiplier:</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{planetMassExp}×</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={planetMassExp}
                onChange={(e) => setPlanetMassExp(Number(e.target.value))}
                className="w-full accent-black cursor-pointer"
              />
            </div>
          </div>

          {/* Orbit Presets */}
          <div className="pt-3 border-t border-zinc-200">
            <span className="text-[11px] font-bold text-zinc-600 block mb-1.5">Presets:</span>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <button
                type="button"
                onClick={() => { setAltitudeKm(600); handleResetCircular(); }}
                className="py-1 px-1 bg-zinc-50 border border-black rounded font-bold hover:bg-zinc-100"
              >
                Low Earth Orbit (LEO)
              </button>
              <button
                type="button"
                onClick={() => { setAltitudeKm(2000); handleResetCircular(); }}
                className="py-1 px-1 bg-zinc-50 border border-black rounded font-bold hover:bg-zinc-100"
              >
                High Satellite Orbit
              </button>
            </div>
          </div>
        </div>

        {/* Server Rendered Formula Card */}
        <GravitationFormulaCard />
      </div>
    </div>
  );
}
