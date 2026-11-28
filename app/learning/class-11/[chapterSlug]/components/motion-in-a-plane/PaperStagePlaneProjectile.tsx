"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import rough from "roughjs";

export default function PaperStagePlaneProjectile() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Controls
  const [velocity, setVelocity] = useState<number>(30); // m/s
  const [angleDeg, setAngleDeg] = useState<number>(45); // degrees
  const [gravity] = useState<number>(9.8); // m/s²
  const [animProgress, setAnimProgress] = useState<number>(1); // 0 to 1
  const [isFlying, setIsFlying] = useState<boolean>(false);

  const animFrameRef = useRef<number | null>(null);

  // Kinematic calculations
  const angleRad = (angleDeg * Math.PI) / 180;
  const ux = velocity * Math.cos(angleRad);
  const uy0 = velocity * Math.sin(angleRad);
  const totalFlightTime = (2 * uy0) / gravity;
  const maxHeight = (uy0 * uy0) / (2 * gravity);
  const totalRange = (velocity * velocity * Math.sin(2 * angleRad)) / gravity;

  // Current flight coordinates based on animProgress
  const currentTime = animProgress * totalFlightTime;
  const currentX = ux * currentTime;
  const currentY = Math.max(0, uy0 * currentTime - 0.5 * gravity * currentTime * currentTime);
  const currentVx = ux;
  const currentVy = uy0 - gravity * currentTime;

  // Animation loop
  const launchFlight = () => {
    if (isFlying) return;
    setIsFlying(true);
    setAnimProgress(0);

    const startTime = performance.now();
    const duration = Math.min(3500, Math.max(1800, totalFlightTime * 500));

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      setAnimProgress(t);

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setIsFlying(false);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Canvas drawing using rough.js (crayon / sketchbook aesthetics)
  const drawScene = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 720;
    const height = 360;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Subtle sketchbook background grid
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

    const rc = rough.canvas(canvas);

    // Ground line setup
    const originX = 75;
    const originY = height - 60;
    const groundRight = width - 40;

    // Scale calculation
    const availW = groundRight - originX - 40;
    const availH = originY - 60;
    const scaleX = availW / Math.max(totalRange * 1.05, 10);
    const scaleY = availH / Math.max(maxHeight * 1.25, 5);
    const scale = Math.min(scaleX, scaleY);

    // 1. Crayon Ground with Hatching
    rc.line(30, originY, groundRight + 20, originY, {
      stroke: "#18181b",
      strokeWidth: 2.8,
      roughness: 1.1,
    });
    rc.line(30, originY + 4, groundRight + 20, originY + 4, {
      stroke: "#71717a",
      strokeWidth: 1.5,
      roughness: 0.9,
    });
    for (let gx = 45; gx < groundRight; gx += 25) {
      rc.line(gx, originY + 5, gx - 12, originY + 18, {
        stroke: "rgba(113, 113, 122, 0.4)",
        strokeWidth: 1.2,
      });
    }

    // 2. Trajectory Arc (Crayon dashed path)
    const points: [number, number][] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * totalFlightTime;
      const px = originX + ux * t * scale;
      const py = originY - (uy0 * t - 0.5 * gravity * t * t) * scale;
      points.push([px, py]);
    }

    if (points.length > 1) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#4f46e5";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 3. Peak Altitude & Range Callout markers
    const peakCanvasX = originX + (totalRange / 2) * scale;
    const peakCanvasY = originY - maxHeight * scale;

    // Peak height dotted guide line
    rc.line(peakCanvasX, originY, peakCanvasX, peakCanvasY, {
      stroke: "#9333ea",
      strokeWidth: 1.5,
      strokeLineDash: [4, 4],
    });

    // Altitude Badge
    rc.rectangle(peakCanvasX - 38, peakCanvasY - 26, 76, 20, {
      fill: "#f3e8ff",
      fillStyle: "solid",
      stroke: "#9333ea",
      strokeWidth: 1.2,
      roughness: 0.6,
    });
    ctx.fillStyle = "#6b21a8";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`H = ${maxHeight.toFixed(1)}m`, peakCanvasX, peakCanvasY - 12);

    // Landing Range Marker
    const landCanvasX = originX + totalRange * scale;
    rc.circle(landCanvasX, originY, 8, {
      stroke: "#dc2626",
      strokeWidth: 2,
      fill: "rgba(220, 38, 38, 0.2)",
    });

    // Range Label
    ctx.fillStyle = "#991b1b";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`R = ${totalRange.toFixed(1)}m`, landCanvasX, originY + 34);

    // 4. Flying Object / Airplane at current position
    const planeX = originX + currentX * scale;
    const planeY = originY - currentY * scale;

    // Pitch angle
    const flightAngle = Math.atan2(-currentVy, currentVx);

    ctx.save();
    ctx.translate(planeX, planeY);
    ctx.rotate(flightAngle);

    // Hand-drawn Paper Plane Shape
    ctx.fillStyle = "#fef08a";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, 0); // Nose
    ctx.lineTo(-12, -9); // Wing tip top
    ctx.lineTo(-6, 0); // Tail inner
    ctx.lineTo(-12, 9); // Wing tip bottom
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Center crease line
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-6, 0);
    ctx.stroke();

    ctx.restore();

    // 5. Live Velocity Vectors at current position
    const vectorScale = 1.3;
    // Horizontal component Vx (Green arrow)
    rc.line(planeX, planeY, planeX + currentVx * vectorScale, planeY, {
      stroke: "#16a34a",
      strokeWidth: 2,
      roughness: 0.8,
    });
    ctx.fillStyle = "#15803d";
    ctx.font = "bold 9px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`ux = ${currentVx.toFixed(1)}`, planeX + currentVx * vectorScale + 4, planeY + 3);

    // Vertical component Vy (Blue arrow)
    rc.line(planeX, planeY, planeX, planeY - currentVy * vectorScale, {
      stroke: "#2563eb",
      strokeWidth: 2,
      roughness: 0.8,
    });
    ctx.fillStyle = "#1d4ed8";
    ctx.fillText(`uy = ${currentVy.toFixed(1)}`, planeX + 4, planeY - currentVy * vectorScale - 4);

    // Origin Launch Gun / Angle Arc
    rc.arc(originX, originY, 48, 48, -angleRad, 0, false, {
      stroke: "#ea580c",
      strokeWidth: 2,
    });
    ctx.fillStyle = "#c2410c";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`${angleDeg}°`, originX + 28, originY - 14);

    ctx.restore();
  }, [velocity, angleDeg, gravity, animProgress, totalFlightTime, maxHeight, totalRange, currentX, currentY, currentVx, currentVy, angleRad, ux, uy0]);

  useEffect(() => {
    drawScene();
  }, [drawScene]);

  return (
    <div className="w-full bg-white border-2 border-black rounded-2xl p-4 sm:p-6 shadow-[5px_5px_0px_#000] font-mono space-y-4">
      {/* Simulation Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b-2 border-zinc-200 gap-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded border border-black bg-black text-white text-[11px] font-extrabold uppercase">
            Interactive Flight Lab
          </span>
          <span className="text-xs text-zinc-600 font-bold">
            2D Projectile &amp; Velocity Decomposition
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={launchFlight}
            disabled={isFlying}
            className={`px-4 py-1.5 rounded-lg border-2 border-black text-xs font-extrabold uppercase transition-all shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none flex items-center gap-1.5 ${
              isFlying
                ? "bg-zinc-200 text-zinc-500 border-zinc-300 cursor-not-allowed"
                : "bg-emerald-400 hover:bg-emerald-300 text-black"
            }`}
          >
            <span>🚀</span>
            <span>{isFlying ? "Flying..." : "Launch Flight"}</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Drawing Stage */}
      <div ref={containerRef} className="w-full h-[360px] relative rounded-xl border border-zinc-300 overflow-hidden bg-[#fafafa]">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Interactive Controls & Live Kinematic Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        {/* Sliders Card */}
        <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-xl space-y-3">
          <span className="text-xs font-bold text-black uppercase block tracking-wider">
            Flight Parameters
          </span>

          {/* Launch Velocity */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-zinc-600 font-bold">Launch Speed (u):</span>
              <span className="font-extrabold text-black">{velocity} m/s</span>
            </div>
            <input
              type="range"
              min={15}
              max={50}
              step={1}
              value={velocity}
              disabled={isFlying}
              onChange={(e) => setVelocity(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>

          {/* Launch Angle */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-zinc-600 font-bold">Launch Angle (θ):</span>
              <span className="font-extrabold text-black">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={75}
              step={1}
              value={angleDeg}
              disabled={isFlying}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-black cursor-pointer"
            />
          </div>
        </div>

        {/* Live Telemetry HUD */}
        <div className="p-3.5 bg-zinc-50 border border-zinc-300 rounded-xl space-y-2 text-xs">
          <span className="text-xs font-bold text-black uppercase block tracking-wider">
            Derived Kinematic Quantities
          </span>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 bg-white rounded border border-zinc-200 text-center">
              <span className="text-[10px] text-zinc-500 block">Flight Time (T)</span>
              <span className="font-extrabold text-black text-sm">{totalFlightTime.toFixed(2)}s</span>
            </div>
            <div className="p-2 bg-white rounded border border-zinc-200 text-center">
              <span className="text-[10px] text-zinc-500 block">Max Height (H)</span>
              <span className="font-extrabold text-purple-700 text-sm">{maxHeight.toFixed(1)}m</span>
            </div>
            <div className="p-2 bg-white rounded border border-zinc-200 text-center">
              <span className="text-[10px] text-zinc-500 block">Ground Range (R)</span>
              <span className="font-extrabold text-rose-700 text-sm">{totalRange.toFixed(1)}m</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-600 pt-1">
            <span>• ux = {ux.toFixed(1)} m/s (constant)</span>
            <span>• uy(0) = {uy0.toFixed(1)} m/s (g = 9.8)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

