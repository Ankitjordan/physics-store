"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export default function PaperStageWaterFluid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);

  // Controls
  const [r1] = useState<number>(54); // px wide section radius
  const [r2, setR2] = useState<number>(24); // px constriction throat radius
  const [v1, setV1] = useState<number>(2.0); // m/s inlet velocity
  const [fluidDensity, setFluidDensity] = useState<number>(1000); // kg/m³ (water)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Particles array
  const particlesRef = useRef<Array<{ x: number; relY: number; speedMul: number }>>([]);

  // Physics calculation
  const a1 = Math.PI * (r1 * r1);
  const a2 = Math.PI * (r2 * r2);
  const v2 = v1 * (a1 / a2); // Continuity: v2 = v1 * (A1 / A2)
  const deltaP = 0.5 * fluidDensity * (v2 * v2 - v1 * v1); // Pa
  const deltaH = Math.min(85, Math.max(12, (deltaP / (fluidDensity * 9.8)) * 14)); // Scaled visual manometer column height diff

  // Initialize water stream particles
  useEffect(() => {
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 90; i++) {
        particlesRef.current.push({
          x: Math.random() * 800,
          relY: (Math.random() - 0.5) * 0.82,
          speedMul: 0.85 + Math.random() * 0.3,
        });
      }
    }
  }, []);

  // Animation & Rendering loop
  const drawScene = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 720;
    const height = 360;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Sketchbook background grid
    ctx.strokeStyle = "rgba(0, 0, 0, 0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const midY = height * 0.58;
    const leftX = 40;
    const rightX = width - 40;
    const throatStartX = width * 0.42;
    const throatEndX = width * 0.58;

    // Helper to calculate pipe half-height at x
    const getRadiusAtX = (x: number) => {
      if (x < throatStartX - 75) return r1;
      if (x > throatEndX + 75) return r1;
      if (x >= throatStartX && x <= throatEndX) return r2;
      if (x < throatStartX) {
        const t = (x - (throatStartX - 75)) / 75;
        return r1 + (r2 - r1) * (0.5 - 0.5 * Math.cos(t * Math.PI));
      } else {
        const t = (x - throatEndX) / 75;
        return r2 + (r1 - r2) * (0.5 - 0.5 * Math.cos(t * Math.PI));
      }
    };

    // 1. Draw Flowing Water Body
    const waterGrad = ctx.createLinearGradient(0, midY - r1, 0, midY + r1);
    waterGrad.addColorStop(0, "rgba(56, 189, 248, 0.28)");
    waterGrad.addColorStop(0.5, "rgba(14, 165, 233, 0.18)");
    waterGrad.addColorStop(1, "rgba(2, 132, 199, 0.32)");

    ctx.fillStyle = waterGrad;
    ctx.beginPath();
    ctx.moveTo(leftX, midY - r1);
    for (let x = leftX; x <= rightX; x += 8) {
      ctx.lineTo(x, midY - getRadiusAtX(x));
    }
    for (let x = rightX; x >= leftX; x -= 8) {
      ctx.lineTo(x, midY + getRadiusAtX(x));
    }
    ctx.closePath();
    ctx.fill();

    // 2. Streamlines (Water current lines)
    const streamlineOffsets = [-0.65, -0.32, 0, 0.32, 0.65];
    streamlineOffsets.forEach((ratio, idx) => {
      ctx.beginPath();
      ctx.strokeStyle = idx === 2 ? "rgba(2, 132, 199, 0.45)" : "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = idx === 2 ? 1.8 : 1.2;
      ctx.setLineDash(idx === 2 ? [] : [6, 4]);

      for (let x = leftX; x <= rightX; x += 8) {
        const currentR = getRadiusAtX(x);
        const y = midY + currentR * ratio;
        if (x === leftX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // 3. Move and Draw Water Micro-Particles
    ctx.fillStyle = "#0284c7";
    particlesRef.current.forEach((p) => {
      const currentR = getRadiusAtX(p.x);
      // Particle velocity: speed is inversely proportional to cross-section
      const localSpeed = (r1 / Math.max(12, currentR)) * v1 * 2.2 * p.speedMul;

      if (isPlaying) {
        p.x += localSpeed;
        if (p.x > rightX) {
          p.x = leftX + (Math.random() * 20);
          p.relY = (Math.random() - 0.5) * 0.82;
        }
      }

      const py = midY + currentR * p.relY;
      ctx.beginPath();
      ctx.arc(p.x, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. Solid Pipe Walls (Double borders with hatching)
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2.8;

    // Top Pipe Wall
    ctx.beginPath();
    ctx.moveTo(leftX, midY - r1);
    for (let x = leftX; x <= rightX; x += 8) {
      ctx.lineTo(x, midY - getRadiusAtX(x));
    }
    ctx.stroke();

    // Bottom Pipe Wall
    ctx.beginPath();
    ctx.moveTo(leftX, midY + r1);
    for (let x = leftX; x <= rightX; x += 8) {
      ctx.lineTo(x, midY + getRadiusAtX(x));
    }
    ctx.stroke();

    // 5. Vertical Manometer Columns (Measuring static fluid pressure P1 and P2)
    const col1X = width * 0.22; // In wide section
    const col2X = width * 0.50; // In constriction throat
    const colW = 20;
    const manomBaseY1 = midY - r1;
    const manomBaseY2 = midY - r2;

    const baseWaterLevel = 115; // px height of wide column
    const h1 = baseWaterLevel;
    const h2 = Math.max(25, baseWaterLevel - deltaH);

    // Manometer 1 Tube & Water (Wide section - Higher Pressure P1)
    ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
    ctx.fillRect(col1X - colW / 2, manomBaseY1 - h1, colW, h1);
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.strokeRect(col1X - colW / 2, manomBaseY1 - 135, colW, 135);

    // Liquid meniscus 1
    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.ellipse(col1X, manomBaseY1 - h1, colW / 2, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Manometer 2 Tube & Water (Constriction - Lower Pressure P2)
    ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
    ctx.fillRect(col2X - colW / 2, manomBaseY2 - h2, colW, h2);
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.strokeRect(col2X - colW / 2, manomBaseY2 - 135, colW, 135);

    // Liquid meniscus 2
    ctx.fillStyle = "#0284c7";
    ctx.beginPath();
    ctx.ellipse(col2X, manomBaseY2 - h2, colW / 2, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pressure Difference Callout Δh
    const diffYTop = manomBaseY1 - h1;
    const diffYBot = manomBaseY2 - h2;
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(col1X + colW / 2, diffYTop);
    ctx.lineTo(col2X - colW / 2, diffYTop);
    ctx.stroke();
    ctx.setLineDash([]);

    // Delta h dimension bar
    const dimX = (col1X + col2X) / 2;
    ctx.fillStyle = "#b91c1c";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`Δh (Venturi Head)`, dimX, diffYTop - 8);

    // 6. Section Velocity Annotations
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`Inlet Area A₁: ${(a1 / 100).toFixed(0)} cm²`, col1X, midY + r1 + 22);
    ctx.fillText(`Speed v₁ = ${v1.toFixed(1)} m/s (High P₁)`, col1X, midY + r1 + 36);

    ctx.fillStyle = "#4338ca";
    ctx.fillText(`Throat Area A₂: ${(a2 / 100).toFixed(0)} cm²`, col2X, midY + r2 + 38);
    ctx.fillText(`Speed v₂ = ${v2.toFixed(1)} m/s (Low P₂)`, col2X, midY + r2 + 52);

    ctx.restore();
  }, [r1, r2, v1, v2, a1, a2, deltaH, isPlaying]);

  useEffect(() => {
    let animId: number;
    const tick = () => {
      drawScene();
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [drawScene]);

  return (
    <div className="w-full bg-white border-2 border-black rounded-2xl p-4 sm:p-6 shadow-[5px_5px_0px_#000] font-mono space-y-4">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b-2 border-zinc-200 gap-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white text-[11px] font-extrabold uppercase">
            Fluid Hydrodynamics Lab
          </span>
          <span className="text-xs text-zinc-600 font-bold">
            Bernoulli Streamlines &amp; Venturi Differential Manometer
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="px-4 py-1.5 rounded-lg border-2 border-black bg-cyan-300 hover:bg-cyan-200 text-black text-xs font-extrabold uppercase transition-all shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none flex items-center gap-1.5"
        >
          <span>{isPlaying ? "⏸ Pause Flow" : "▶ Resume Flow"}</span>
        </button>
      </div>

      {/* Main Canvas Stage */}
      <div ref={containerRef} className="w-full h-[360px] relative rounded-xl border border-zinc-300 overflow-hidden bg-[#fafafa]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Controls & Derived Bernoulli Pressure Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {/* Sliders Card */}
        <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-xl space-y-3 text-xs">
          <span className="font-bold text-black uppercase block tracking-wider">
            Flow Configuration Sliders
          </span>

          {/* Inlet Speed v1 */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-zinc-600 font-bold">Inlet Speed (v₁):</span>
              <span className="font-extrabold text-black">{v1.toFixed(1)} m/s</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={4.0}
              step={0.1}
              value={v1}
              onChange={(e) => setV1(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          {/* Constriction Throat Radius r2 */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-zinc-600 font-bold">Throat Radius (r₂):</span>
              <span className="font-extrabold text-black">{r2} px ({((r2 / r1) * 100).toFixed(0)}% constriction)</span>
            </div>
            <input
              type="range"
              min={18}
              max={38}
              step={1}
              value={r2}
              onChange={(e) => setR2(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          {/* Fluid Density Preset */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-zinc-600 font-bold">Fluid Type:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFluidDensity(800)}
                className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                  fluidDensity === 800 ? "bg-black text-white border-black" : "bg-white text-black border-zinc-300"
                }`}
              >
                Oil (800)
              </button>
              <button
                type="button"
                onClick={() => setFluidDensity(1000)}
                className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                  fluidDensity === 1000 ? "bg-black text-white border-black" : "bg-white text-black border-zinc-300"
                }`}
              >
                Water (1000)
              </button>
              <button
                type="button"
                onClick={() => setFluidDensity(1260)}
                className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                  fluidDensity === 1260 ? "bg-black text-white border-black" : "bg-white text-black border-zinc-300"
                }`}
              >
                Glycerin (1260)
              </button>
            </div>
          </div>
        </div>

        {/* Live Bernoulli Calculations Card */}
        <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-xl space-y-2 text-xs">
          <span className="font-bold text-black uppercase block tracking-wider">
            Live Bernoulli Energy Balance
          </span>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 bg-white rounded border border-zinc-200 text-center">
              <span className="text-[10px] text-zinc-500 block">Continuity Ratio (v₂ / v₁)</span>
              <span className="font-extrabold text-indigo-700 text-sm">{(v2 / v1).toFixed(2)}× Faster</span>
            </div>
            <div className="p-2 bg-white rounded border border-zinc-200 text-center">
              <span className="text-[10px] text-zinc-500 block">Venturi Pressure Drop (ΔP)</span>
              <span className="font-extrabold text-rose-700 text-sm">{deltaP.toFixed(0)} Pa</span>
            </div>
          </div>
          <div className="p-2 bg-blue-50 border border-blue-200 rounded text-blue-950 text-[11px] leading-relaxed">
            <span className="font-bold">• Bernoulli Axiom: </span>
            Where fluid velocity increases in a constriction (v₂ &gt; v₁), static fluid pressure must drop (P₂ &lt; P₁) to satisfy conservation of mechanical energy per unit volume: <span className="font-bold">P + ½ρv² = Constant</span>.
          </div>
        </div>
      </div>
    </div>
  );
}

