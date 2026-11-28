"use client";

import React, { useState, useEffect, useRef } from "react";
import FluidFormulaCard from "./FormulaCard";

export default function FluidSimulation() {
  const [r1, setR1] = useState(50); // px (wide pipe radius)
  const [r2, setR2] = useState(24); // px (constriction throat radius)
  const [v1, setV1] = useState(2.0); // m/s (inlet speed)
  const [fluidDensity, setFluidDensity] = useState(1000); // kg/m³ (water)
  const [isPlaying, setIsPlaying] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  // Particles flowing through pipe
  const particlesRef = useRef<Array<{ x: number; relY: number }>>([]);

  // Physics calculation
  const a1 = Math.PI * (r1 * r1);
  const a2 = Math.PI * (r2 * r2);
  const v2 = v1 * (a1 / a2); // by continuity
  const deltaP = 0.5 * fluidDensity * (v2 * v2 - v1 * v1); // Pa
  const deltaH = (deltaP / (fluidDensity * 9.8)) * 10; // scaled for visualization

  useEffect(() => {
    // Initialize particles
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 70; i++) {
        particlesRef.current.push({
          x: Math.random() * 700,
          relY: (Math.random() - 0.5) * 0.8, // -0.4 to 0.4 of pipe height
        });
      }
    }
  }, []);

  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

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

          const midY = h * 0.58;
          const leftX = 50;
          const rightX = w - 50;

          const throatStartX = w * 0.42;
          const throatEndX = w * 0.58;

          // Helper to get pipe half-height at coordinate x
          const getRadiusAtX = (x: number) => {
            if (x < throatStartX - 80) return r1;
            if (x > throatEndX + 80) return r1;
            if (x >= throatStartX && x <= throatEndX) return r2;
            if (x < throatStartX) {
              const t = (x - (throatStartX - 80)) / 80;
              return r1 + (r2 - r1) * (0.5 - 0.5 * Math.cos(t * Math.PI));
            } else {
              const t = (x - throatEndX) / 80;
              return r2 + (r1 - r2) * (0.5 - 0.5 * Math.cos(t * Math.PI));
            }
          };

          // Draw Fluid Body inside pipe
          ctx.fillStyle = "rgba(59, 130, 246, 0.08)";
          ctx.beginPath();
          // Top edge
          ctx.moveTo(leftX, midY - r1);
          for (let x = leftX; x <= rightX; x += 10) {
            ctx.lineTo(x, midY - getRadiusAtX(x));
          }
          // Bottom edge
          for (let x = rightX; x >= leftX; x -= 10) {
            ctx.lineTo(x, midY + getRadiusAtX(x));
          }
          ctx.closePath();
          ctx.fill();

          // Draw Streamlines
          ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
          ctx.lineWidth = 1;
          for (let f = -0.6; f <= 0.6; f += 0.3) {
            ctx.beginPath();
            ctx.moveTo(leftX, midY + r1 * f);
            for (let x = leftX; x <= rightX; x += 15) {
              ctx.lineTo(x, midY + getRadiusAtX(x) * f);
            }
            ctx.stroke();
          }

          // Draw Moving Fluid Particles
          if (isPlaying) {
            for (const p of particlesRef.current) {
              const rad = getRadiusAtX(p.x);
              // Speed is inversely proportional to cross-sectional area
              const localSpeed = v1 * (r1 / rad) * (r1 / rad) * 60;
              p.x += localSpeed * dt;
              if (p.x > rightX) {
                p.x = leftX;
                p.relY = (Math.random() - 0.5) * 0.8;
              }
            }
          }

          // Render Particles
          ctx.fillStyle = "#2563eb";
          for (const p of particlesRef.current) {
            const rad = getRadiusAtX(p.x);
            const py = midY + rad * p.relY;
            ctx.beginPath();
            ctx.arc(p.x, py, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }

          // Draw Solid Pipe Walls
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;

          // Top Wall
          ctx.beginPath();
          ctx.moveTo(leftX, midY - r1);
          for (let x = leftX; x <= rightX; x += 10) {
            ctx.lineTo(x, midY - getRadiusAtX(x));
          }
          ctx.stroke();

          // Bottom Wall
          ctx.beginPath();
          ctx.moveTo(leftX, midY + r1);
          for (let x = leftX; x <= rightX; x += 10) {
            ctx.lineTo(x, midY + getRadiusAtX(x));
          }
          ctx.stroke();

          // Vertical Manometer Tubes (showing pressure head)
          const tube1X = w * 0.22;
          const tube2X = (throatStartX + throatEndX) / 2;
          const tubeW = 18;

          // Tube 1 (Inlet - High Pressure)
          const h1Top = midY - r1 - 100;
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 2.5;
          ctx.strokeRect(tube1X - tubeW / 2, h1Top, tubeW, 100);

          // Liquid level in Tube 1
          const liquidLevel1Y = h1Top + 25;
          ctx.fillStyle = "rgba(59, 130, 246, 0.4)";
          ctx.fillRect(tube1X - tubeW / 2 + 2, liquidLevel1Y, tubeW - 4, midY - r1 - liquidLevel1Y);

          ctx.fillStyle = "#000000";
          ctx.font = "bold 11px monospace";
          ctx.fillText("P₁ (High)", tube1X - 25, h1Top - 10);

          // Tube 2 (Throat - Low Pressure due to high velocity!)
          const h2Top = midY - r2 - 100;
          ctx.strokeRect(tube2X - tubeW / 2, h2Top, tubeW, 100);

          const liquidLevel2Y = Math.min(midY - r2, liquidLevel1Y + deltaH);
          ctx.fillStyle = "rgba(59, 130, 246, 0.4)";
          ctx.fillRect(tube2X - tubeW / 2 + 2, liquidLevel2Y, tubeW - 4, midY - r2 - liquidLevel2Y);

          ctx.fillStyle = "#000000";
          ctx.fillText("P₂ (Low)", tube2X - 22, h2Top - 10);

          // Δh Level Difference Indicator
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(tube1X + tubeW / 2, liquidLevel1Y);
          ctx.lineTo(tube2X + tubeW / 2 + 25, liquidLevel1Y);
          ctx.moveTo(tube2X + tubeW / 2, liquidLevel2Y);
          ctx.lineTo(tube2X + tubeW / 2 + 25, liquidLevel2Y);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = "#dc2626";
          ctx.font = "bold 11px monospace";
          ctx.fillText("Δh", tube2X + tubeW / 2 + 30, (liquidLevel1Y + liquidLevel2Y) / 2 + 4);

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, r1, r2, v1, v2, deltaH]);

  return (
    <div className="w-full flex-1 flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Venturi Tube Visualizer */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative w-full h-[420px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
            <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Inlet Speed v₁: <span className="text-blue-600">{v1.toFixed(1)} m/s</span>
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Throat Speed v₂: <span className="text-emerald-600">{v2.toFixed(1)} m/s</span>
              </span>
            </div>
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 font-mono">
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Velocity Ratio (v₂ / v₁)</span>
              <span className="text-base font-bold text-emerald-600">{(v2 / v1).toFixed(2)}×</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Pressure Drop (ΔP)</span>
              <span className="text-base font-bold text-red-600">{(deltaP / 1000).toFixed(2)} kPa</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Area Ratio (A₁ / A₂)</span>
              <span className="text-base font-bold text-black">{(a1 / a2).toFixed(2)}×</span>
            </div>
          </div>
        </div>

        {/* Right: Controls & Formulas */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] font-mono text-xs flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <h2 className="text-base font-extrabold uppercase text-black">Controllers</h2>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1 bg-black text-white font-bold rounded border border-black hover:bg-zinc-800 transition-colors"
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>

            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Throat Radius (r₂):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{r2} mm</span>
                </div>
                <input
                  type="range"
                  min="16"
                  max="45"
                  value={r2}
                  onChange={(e) => setR2(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Inlet Flow Speed (v₁):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{v1} m/s</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={v1}
                  onChange={(e) => setV1(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Fluid Density (ρ):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{fluidDensity} kg/m³</span>
                </div>
                <input
                  type="range"
                  min="600"
                  max="1400"
                  step="50"
                  value={fluidDensity}
                  onChange={(e) => setFluidDensity(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Formulas */}
          <FluidFormulaCard />
        </div>
      </div>
    </div>
  );
}

