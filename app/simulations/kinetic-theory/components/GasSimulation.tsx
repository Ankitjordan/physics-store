"use client";

import React, { useState, useEffect, useRef } from "react";
import KineticTheoryFormulaCard from "./FormulaCard";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export default function GasSimulation() {
  const [tempK, setTempK] = useState(300); // Kelvin
  const [numParticles, setNumParticles] = useState(60);
  const [pistonPosPercent, setPistonPosPercent] = useState(100); // 50% to 100% volume
  const [isPlaying, setIsPlaying] = useState(true);

  const [measuredPressure, setMeasuredPressure] = useState(1.0); // atm

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const wallImpulseRef = useRef(0);

  // Re-seed particles when count or temp changes
  useEffect(() => {
    const pts: Particle[] = [];
    const speedScale = Math.sqrt(tempK / 300) * 3.5;

    for (let i = 0; i < numParticles; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = speedScale * (0.6 + Math.random() * 0.8);
      pts.push({
        x: 60 + Math.random() * 300,
        y: 60 + Math.random() * 250,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      });
    }
    particlesRef.current = pts;
  }, [numParticles]);

  // Adjust speeds if temperature slider changes
  useEffect(() => {
    const speedScale = Math.sqrt(tempK / 300) * 3.5;
    for (const p of particlesRef.current) {
      const currentSpeed = Math.hypot(p.vx, p.vy);
      if (currentSpeed > 0) {
        const factor = (speedScale * (0.7 + Math.random() * 0.6)) / currentSpeed;
        p.vx *= factor;
        p.vy *= factor;
      }
    }
  }, [tempK]);

  useEffect(() => {
    let lastTime = performance.now();
    let pressureTimer = 0;

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      // Update pressure readout every 0.3s
      pressureTimer += dt;
      if (pressureTimer > 0.3) {
        const pNorm = (wallImpulseRef.current / (pressureTimer * 60)) * (100 / pistonPosPercent);
        setMeasuredPressure(Math.max(0.1, pNorm));
        wallImpulseRef.current = 0;
        pressureTimer = 0;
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

          // Container geometry
          const boxLeft = 50;
          const boxTop = 40;
          const boxBottom = h - 50;
          const fullBoxWidth = w - 120;
          const boxWidth = fullBoxWidth * (pistonPosPercent / 100);
          const boxRight = boxLeft + boxWidth;

          // Draw Container Walls (Left, Top, Bottom)
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(boxRight, boxTop);
          ctx.lineTo(boxLeft, boxTop);
          ctx.lineTo(boxLeft, boxBottom);
          ctx.lineTo(boxRight, boxBottom);
          ctx.stroke();

          // Movable Piston at boxRight
          ctx.fillStyle = "#e4e4e7";
          ctx.strokeStyle = "#000000";
          ctx.lineWidth = 3;
          ctx.fillRect(boxRight - 10, boxTop - 8, 20, boxBottom - boxTop + 16);
          ctx.strokeRect(boxRight - 10, boxTop - 8, 20, boxBottom - boxTop + 16);

          // Piston handle
          ctx.fillStyle = "#18181b";
          ctx.fillRect(boxRight + 10, (boxTop + boxBottom) / 2 - 6, 40, 12);

          // Gas Background
          ctx.fillStyle = "rgba(239, 68, 68, 0.03)";
          ctx.fillRect(boxLeft, boxTop, boxWidth, boxBottom - boxTop);

          // Update & Draw Gas Molecules
          const pRadius = 4.5;

          if (isPlaying) {
            for (const p of particlesRef.current) {
              p.x += p.vx * 30 * dt;
              p.y += p.vy * 30 * dt;

              // Left wall collision
              if (p.x - pRadius <= boxLeft) {
                p.x = boxLeft + pRadius;
                p.vx = Math.abs(p.vx);
                wallImpulseRef.current += Math.abs(p.vx);
              }
              // Right piston wall collision
              else if (p.x + pRadius >= boxRight - 10) {
                p.x = boxRight - 10 - pRadius;
                p.vx = -Math.abs(p.vx);
                wallImpulseRef.current += Math.abs(p.vx);
              }

              // Top wall collision
              if (p.y - pRadius <= boxTop) {
                p.y = boxTop + pRadius;
                p.vy = Math.abs(p.vy);
                wallImpulseRef.current += Math.abs(p.vy);
              }
              // Bottom wall collision
              else if (p.y + pRadius >= boxBottom) {
                p.y = boxBottom - pRadius;
                p.vy = -Math.abs(p.vy);
                wallImpulseRef.current += Math.abs(p.vy);
              }
            }
          }

          // Render Molecules
          for (const p of particlesRef.current) {
            const speed = Math.hypot(p.vx, p.vy);
            // Color based on kinetic energy
            ctx.fillStyle = speed > 4 ? "#ef4444" : speed > 2.5 ? "#f59e0b" : "#3b82f6";
            ctx.strokeStyle = "#000000";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, pRadius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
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
  }, [isPlaying, pistonPosPercent]);

  const vRms = Math.sqrt((3 * 8.314 * tempK) / 0.028); // Nitrogen gas approx

  return (
    <div className="w-full flex-1 flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Gas Container Visualizer */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative w-full h-[420px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
            <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs">
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Molecules: <span className="text-blue-600">{numParticles}</span>
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Temperature: <span className="text-red-600">{tempK} K</span>
              </span>
            </div>
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 font-mono">
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Calculated Pressure (P)</span>
              <span className="text-base font-bold text-red-600">{measuredPressure.toFixed(2)} atm</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">RMS Speed (v_rms)</span>
              <span className="text-base font-bold text-emerald-600">{vRms.toFixed(0)} m/s</span>
            </div>
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block">Relative Volume (V)</span>
              <span className="text-base font-bold text-black">{pistonPosPercent}%</span>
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
                  <span>Gas Temperature (T):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{tempK} K</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="800"
                  step="25"
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Number of Molecules (N):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{numParticles}</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="120"
                  step="5"
                  value={numParticles}
                  onChange={(e) => setNumParticles(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold mb-1">
                  <span>Piston Position (Volume V):</span>
                  <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">{pistonPosPercent}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  value={pistonPosPercent}
                  onChange={(e) => setPistonPosPercent(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Formulas */}
          <KineticTheoryFormulaCard />
        </div>
      </div>
    </div>
  );
}

