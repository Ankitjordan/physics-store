"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import ThermodynamicsFormulaCard from "./FormulaCard";

type ThermodynamicProcess = "isothermal" | "adiabatic" | "isobaric" | "isochoric";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

export default function ThermodynamicsSimulation() {
  // Thermodynamic State
  const [processType, setProcessType] = useState<ThermodynamicProcess>("isothermal");
  const [tempK, setTempK] = useState<number>(300); // Current Temperature
  const [numParticles, setNumParticles] = useState<number>(60);
  const [volumePercent, setVolumePercent] = useState<number>(65); // 25% to 100%
  const [initialVolume, setInitialVolume] = useState<number>(65); // Baseline V_i
  const [initialTemp, setInitialTemp] = useState<number>(300);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Canvas & Physics Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const isDraggingPistonRef = useRef<boolean>(false);
  const wallImpulseRef = useRef<number>(0);

  // Gamma ratio for air/diatomic gas (Cp/Cv ≈ 1.4)
  const gamma = 1.4;

  // Initialize / re-seed particles
  const initParticles = useCallback(() => {
    const pts: Particle[] = [];
    const speedScale = Math.sqrt(tempK / 300) * 3.5;

    for (let i = 0; i < numParticles; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = speedScale * (0.6 + Math.random() * 0.8);
      pts.push({
        x: 60 + Math.random() * 240,
        y: 50 + Math.random() * 180,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      });
    }
    particlesRef.current = pts;
  }, [numParticles, tempK]);

  useEffect(() => {
    initParticles();
  }, [numParticles, initParticles]);

  // Handle thermodynamic state transitions when Volume changes
  const handleVolumeChange = useCallback(
    (newVol: number) => {
      const clampedVol = Math.max(25, Math.min(100, newVol));
      setVolumePercent(clampedVol);

      if (processType === "adiabatic") {
        // T * V^(gamma-1) = Const  => T_new = T_init * (V_init / V_new)^(gamma-1)
        const newTemp = Math.round(
          initialTemp * Math.pow(initialVolume / clampedVol, gamma - 1)
        );
        const boundedTemp = Math.max(100, Math.min(900, newTemp));
        setTempK(boundedTemp);
      } else if (processType === "isobaric") {
        // V / T = Const => T_new = T_init * (V_new / V_init)
        const newTemp = Math.round(initialTemp * (clampedVol / initialVolume));
        const boundedTemp = Math.max(100, Math.min(900, newTemp));
        setTempK(boundedTemp);
      }
    },
    [processType, initialTemp, initialVolume, gamma]
  );

  // Calculate thermodynamic quantities (Pressure, Work, ΔU, Q)
  // Let V be in arbitrary liters: V = volumePercent / 100 * 2.0 (liters)
  const V_m3 = (volumePercent / 100) * 0.002; // in m^3
  const V_i_m3 = (initialVolume / 100) * 0.002;
  const n_moles = (numParticles / 60) * 0.001; // scaled mole count
  const R = 8.314; // J/(mol·K)

  // Current Pressure in Pascals & Atmospheres
  let currentPressurePa = (n_moles * R * tempK) / V_m3;
  if (processType === "adiabatic") {
    const P_initial = (n_moles * R * initialTemp) / V_i_m3;
    currentPressurePa = P_initial * Math.pow(V_i_m3 / V_m3, gamma);
  } else if (processType === "isobaric") {
    currentPressurePa = (n_moles * R * initialTemp) / V_i_m3;
  }
  const currentPressureAtm = currentPressurePa / 101325;

  // Work Done calculation (in Joules):
  let workDoneJoules = 0;
  if (processType === "isothermal") {
    // W = n R T ln(V_f / V_i)
    workDoneJoules = n_moles * R * tempK * Math.log(volumePercent / initialVolume);
  } else if (processType === "adiabatic") {
    // W = (P_i V_i - P_f V_f) / (gamma - 1)
    const P_i = (n_moles * R * initialTemp) / V_i_m3;
    workDoneJoules = (P_i * V_i_m3 - currentPressurePa * V_m3) / (gamma - 1);
  } else if (processType === "isobaric") {
    // W = P * (V_f - V_i)
    workDoneJoules = currentPressurePa * (V_m3 - V_i_m3);
  } else if (processType === "isochoric") {
    // W = 0
    workDoneJoules = 0;
  }

  // Internal Energy Change ΔU = n * Cv * ΔT (for diatomic gas Cv = 5/2 R)
  const Cv = 2.5 * R;
  const deltaT = tempK - initialTemp;
  const deltaU_Joules = n_moles * Cv * deltaT;

  // Heat Added Q = ΔU + W (First Law)
  let heatAddedJoules = deltaU_Joules + workDoneJoules;
  if (processType === "adiabatic") {
    heatAddedJoules = 0; // Strictly adiabatic
  }

  // Reset to current baseline
  const handleResetBaseline = () => {
    setInitialVolume(volumePercent);
    setInitialTemp(tempK);
  };

  // Canvas Mouse & Touch Dragging for Piston Handle
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Piston geometry
      const w = canvas.clientWidth;
      const fullBoxWidth = w * 0.52 - 40;
      const boxLeft = 30;
      const boxWidth = fullBoxWidth * (volumePercent / 100);
      const pistonX = boxLeft + boxWidth;

      // Check if clicked near piston handle
      if (Math.abs(x - pistonX) < 40 && y >= 40 && y <= 240) {
        isDraggingPistonRef.current = true;
      }
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingPistonRef.current) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const x = clientX - rect.left;

      const w = canvas.clientWidth;
      const fullBoxWidth = w * 0.52 - 40;
      const boxLeft = 30;

      const newPercent = Math.round(((x - boxLeft) / fullBoxWidth) * 100);
      handleVolumeChange(newPercent);
    };

    const handlePointerUp = () => {
      isDraggingPistonRef.current = false;
    };

    canvas.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);

    canvas.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("touchmove", handlePointerMove);
    window.addEventListener("touchend", handlePointerUp);

    return () => {
      canvas.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);

      canvas.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
    };
  }, [volumePercent, handleVolumeChange]);

  // Main Canvas Render & Animation Loop
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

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

          // -------------------------------------------------------------
          // 1. LEFT HALF: Cylinder Chamber with Movable Piston & Gas
          // -------------------------------------------------------------
          const isStacked = w < 720;
          const leftHalfWidth = isStacked ? w : w * 0.52;

          const boxLeft = 25;
          const boxTop = 45;
          const boxBottom = isStacked ? 220 : h - 45;
          const fullBoxWidth = leftHalfWidth - 65;
          const boxWidth = fullBoxWidth * (volumePercent / 100);
          const boxRight = boxLeft + boxWidth;

          // Chamber Background
          ctx.fillStyle = "#fafafa";
          ctx.fillRect(boxLeft, boxTop, boxWidth, boxBottom - boxTop);

          // Chamber Solid Walls (Top, Left, Bottom)
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(boxLeft + fullBoxWidth + 15, boxTop);
          ctx.lineTo(boxLeft, boxTop);
          ctx.lineTo(boxLeft, boxBottom);
          ctx.lineTo(boxLeft + fullBoxWidth + 15, boxBottom);
          ctx.stroke();

          // Movable Piston at boxRight
          ctx.fillStyle = isDraggingPistonRef.current ? "#d4d4d8" : "#e4e4e7";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 3;
          ctx.fillRect(boxRight - 12, boxTop - 8, 24, boxBottom - boxTop + 16);
          ctx.strokeRect(boxRight - 12, boxTop - 8, 24, boxBottom - boxTop + 16);

          // Piston shaft & grab handle
          ctx.fillStyle = "#18181b";
          ctx.fillRect(boxRight + 12, (boxTop + boxBottom) / 2 - 8, 45, 16);
          ctx.beginPath();
          ctx.arc(boxRight + 65, (boxTop + boxBottom) / 2, 10, 0, Math.PI * 2);
          ctx.fill();

          // Drag indicator text on handle
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 9px monospace";
          ctx.fillText("DRAG", boxRight + 15, (boxTop + boxBottom) / 2 + 3);

          // Work direction arrow on piston
          const isExpanding = volumePercent > initialVolume;
          const isCompressing = volumePercent < initialVolume;
          if (isExpanding || isCompressing) {
            ctx.fillStyle = isExpanding ? "#059669" : "#dc2626";
            ctx.font = "bold 10px monospace";
            ctx.fillText(
              isExpanding ? "EXPANSION → (W > 0)" : "← COMPRESSION (W < 0)",
              boxLeft + 15,
              boxBottom - 10
            );
          }

          // Gas Molecules physics update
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
              // Moving Piston face collision
              else if (p.x + pRadius >= boxRight - 12) {
                p.x = boxRight - 12 - pRadius;
                p.vx = -Math.abs(p.vx);
                wallImpulseRef.current += Math.abs(p.vx);
              }

              // Top wall collision
              if (p.y - pRadius <= boxTop) {
                p.y = boxTop + pRadius;
                p.vy = Math.abs(p.vy);
              }
              // Bottom wall collision
              else if (p.y + pRadius >= boxBottom) {
                p.y = boxBottom - pRadius;
                p.vy = -Math.abs(p.vy);
              }
            }
          }

          // Draw Molecules
          for (const p of particlesRef.current) {
            const speed = Math.hypot(p.vx, p.vy);
            ctx.fillStyle = speed > 4 ? "#ef4444" : speed > 2.5 ? "#f59e0b" : "#3b82f6";
            ctx.strokeStyle = "#18181b";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(p.x, p.y, pRadius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          // -------------------------------------------------------------
          // 2. RIGHT HALF: Real-Time P–V Indicator Diagram with Shaded Work
          // -------------------------------------------------------------
          const graphLeft = isStacked ? 35 : leftHalfWidth + 30;
          const graphTop = isStacked ? 250 : 45;
          const graphWidth = isStacked ? w - 70 : w - leftHalfWidth - 55;
          const graphHeight = isStacked ? 180 : h - 90;
          const graphBottom = graphTop + graphHeight;

          // Graph Grid & Border
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 2;
          ctx.fillRect(graphLeft, graphTop, graphWidth, graphHeight);
          ctx.strokeRect(graphLeft, graphTop, graphWidth, graphHeight);

          // Inner grid lines
          ctx.strokeStyle = "#f4f4f5";
          ctx.lineWidth = 1;
          for (let gx = graphLeft + 35; gx < graphLeft + graphWidth; gx += 35) {
            ctx.beginPath();
            ctx.moveTo(gx, graphTop);
            ctx.lineTo(gx, graphBottom);
            ctx.stroke();
          }
          for (let gy = graphTop + 25; gy < graphBottom; gy += 25) {
            ctx.beginPath();
            ctx.moveTo(graphLeft, gy);
            ctx.lineTo(graphLeft + graphWidth, gy);
            ctx.stroke();
          }

          // Graph Axes Labels
          ctx.font = "bold 11px monospace";
          ctx.fillStyle = "#18181b";
          ctx.fillText("P (Pressure)", graphLeft + 8, graphTop + 18);
          ctx.fillText("V (Volume)", graphLeft + graphWidth - 80, graphBottom - 8);

          // Mapping helpers: Volume (20% -> 100%) to graph X (px)
          const mapVolToX = (volPct: number) => {
            const ratio = (volPct - 20) / 80;
            return graphLeft + 25 + ratio * (graphWidth - 45);
          };

          // Mapping helpers: Pressure (0.4 atm -> 4.0 atm) to graph Y (px)
          const mapPToY = (pAtm: number) => {
            const clampedP = Math.max(0.4, Math.min(4.0, pAtm));
            const ratio = (clampedP - 0.4) / 3.6;
            return graphBottom - 25 - ratio * (graphHeight - 45);
          };

          // Compute P–V curve for current process
          const curvePoints: Array<{ x: number; y: number; vol: number; p: number }> = [];
          const P_initial_atm = 1.8;

          for (let vPct = 25; vPct <= 100; vPct += 2) {
            let pVal = 1.0;
            if (processType === "isothermal") {
              // P * V = const
              pVal = P_initial_atm * (initialVolume / vPct);
            } else if (processType === "adiabatic") {
              // P * V^gamma = const
              pVal = P_initial_atm * Math.pow(initialVolume / vPct, gamma);
            } else if (processType === "isobaric") {
              pVal = P_initial_atm;
            } else if (processType === "isochoric") {
              pVal = P_initial_atm * (tempK / initialTemp);
            }

            curvePoints.push({
              x: mapVolToX(vPct),
              y: mapPToY(pVal),
              vol: vPct,
              p: pVal,
            });
          }

          // Shaded Area under Curve (Work Done: W = ∫ P dV)
          const startV = Math.min(initialVolume, volumePercent);
          const endV = Math.max(initialVolume, volumePercent);

          const shadedPoints = curvePoints.filter(
            (pt) => pt.vol >= startV && pt.vol <= endV
          );

          if (shadedPoints.length > 1 && processType !== "isochoric") {
            ctx.fillStyle =
              volumePercent >= initialVolume
                ? "rgba(16, 185, 129, 0.28)" // Green for expansion W > 0
                : "rgba(239, 68, 68, 0.28)"; // Red for compression W < 0

            ctx.beginPath();
            ctx.moveTo(shadedPoints[0].x, graphBottom - 24);
            for (const pt of shadedPoints) {
              ctx.lineTo(pt.x, pt.y);
            }
            ctx.lineTo(shadedPoints[shadedPoints.length - 1].x, graphBottom - 24);
            ctx.closePath();
            ctx.fill();

            // Diagonal hachure lines across shaded area
            ctx.strokeStyle =
              volumePercent >= initialVolume
                ? "rgba(5, 150, 105, 0.4)"
                : "rgba(220, 38, 38, 0.4)";
            ctx.lineWidth = 1.2;
            for (let hx = shadedPoints[0].x; hx < shadedPoints[shadedPoints.length - 1].x; hx += 8) {
              ctx.beginPath();
              ctx.moveTo(hx, graphBottom - 24);
              ctx.lineTo(hx + 10, graphBottom - 50);
              ctx.stroke();
            }

            // Work Label in shaded region
            ctx.fillStyle = volumePercent >= initialVolume ? "#047857" : "#b91c1c";
            ctx.font = "bold 10px monospace";
            const midX = (shadedPoints[0].x + shadedPoints[shadedPoints.length - 1].x) / 2;
            ctx.fillText("Area = Work (W)", midX - 42, graphBottom - 35);
          }

          // Draw the P–V Process Path Curve
          ctx.strokeStyle =
            processType === "isothermal"
              ? "#2563eb"
              : processType === "adiabatic"
              ? "#7c3aed"
              : processType === "isobaric"
              ? "#d97706"
              : "#dc2626";
          ctx.lineWidth = 3;
          ctx.beginPath();
          curvePoints.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();

          // Initial State Marker Point (V_i, P_i)
          const pInitVal = P_initial_atm;
          const initPtX = mapVolToX(initialVolume);
          const initPtY = mapPToY(pInitVal);
          ctx.fillStyle = "#71717a";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(initPtX, initPtY, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#18181b";
          ctx.font = "bold 9px monospace";
          ctx.fillText("Initial (V_i, P_i)", initPtX + 8, initPtY - 5);

          // Current State Marker Point (V, P)
          const currPtX = mapVolToX(volumePercent);
          const currPtY = mapPToY(currentPressureAtm);
          ctx.fillStyle = "#dc2626";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(currPtX, currPtY, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Pulsing outer indicator circle
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(currPtX, currPtY, 11 + Math.sin(now * 0.008) * 3, 0, Math.PI * 2);
          ctx.stroke();

          // State Coordinates label
          ctx.fillStyle = "#dc2626";
          ctx.font = "bold 10px monospace";
          ctx.fillText(`State (${volumePercent}%, ${currentPressureAtm.toFixed(2)} atm)`, currPtX + 12, currPtY + 4);

          ctx.restore();
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [
    isPlaying,
    volumePercent,
    initialVolume,
    processType,
    tempK,
    initialTemp,
    currentPressureAtm,
    gamma,
  ]);

  return (
    <div className="w-full flex-1 flex flex-col font-mono">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Visualizer (Cylinder + P-V Diagram Canvas) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative w-full h-[460px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden select-none">
            {/* Top Badges */}
            <div className="absolute top-3 left-4 z-10 flex items-center gap-2 font-mono text-xs flex-wrap">
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Molecules: <span className="text-blue-600">{numParticles}</span>
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold">
                Temperature: <span className="text-red-600">{tempK} K</span>
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-black font-bold uppercase text-[11px]">
                Process: <span className="text-purple-700">{processType}</span>
              </span>
            </div>

            <canvas ref={canvasRef} className="w-full h-full block cursor-ew-resize" />
          </div>

          {/* Bottom Metrics Cards matching reference image layout */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block font-bold">Calculated Pressure (P)</span>
              <span className="text-base font-extrabold text-red-600">{currentPressureAtm.toFixed(2)} atm</span>
              <span className="text-[10px] text-zinc-400 block mt-0.5">{(currentPressurePa / 1000).toFixed(1)} kPa</span>
            </div>

            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block font-bold">Net Work Done (W)</span>
              <span
                className={`text-base font-extrabold ${
                  workDoneJoules > 0.01
                    ? "text-emerald-600"
                    : workDoneJoules < -0.01
                    ? "text-rose-600"
                    : "text-zinc-800"
                }`}
              >
                {workDoneJoules > 0 ? "+" : ""}
                {workDoneJoules.toFixed(1)} J
              </span>
              <span className="text-[10px] text-zinc-500 block truncate mt-0.5">
                {volumePercent > initialVolume
                  ? "Expansion (by gas)"
                  : volumePercent < initialVolume
                  ? "Compression (on gas)"
                  : "At Baseline"}
              </span>
            </div>

            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block font-bold">First Law (ΔQ / ΔU)</span>
              <span className="text-base font-extrabold text-indigo-700">
                Q: {heatAddedJoules.toFixed(1)} J
              </span>
              <span className="text-[10px] text-zinc-500 block mt-0.5">
                ΔU: {deltaU_Joules.toFixed(1)} J
              </span>
            </div>

            <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_#000]">
              <span className="text-zinc-500 uppercase text-[10px] block font-bold">Relative Volume (V)</span>
              <span className="text-base font-extrabold text-black">{volumePercent}%</span>
              <span className="text-[10px] text-zinc-400 block mt-0.5">Initial: {initialVolume}%</span>
            </div>
          </div>
        </div>

        {/* Right Column: Controls & Formula Card */}
        <div className="lg:col-span-4 flex flex-col gap-4 font-mono text-xs">
          {/* Controllers Card */}
          <div className="bg-white border-2 border-black rounded-xl p-5 shadow-[4px_4px_0px_#000] flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-black pb-3">
              <h2 className="text-base font-extrabold uppercase text-black">Controllers</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetBaseline}
                  className="px-2.5 py-1 text-[11px] font-bold rounded border border-black bg-zinc-100 hover:bg-zinc-200"
                  title="Set current volume & temp as initial baseline"
                >
                  Set Base
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1 bg-black text-white font-bold rounded border border-black hover:bg-zinc-800 transition-colors"
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>
              </div>
            </div>

            {/* Process Selection Pills */}
            <div>
              <span className="font-extrabold text-black block mb-1.5 uppercase text-[11px]">
                Thermodynamic Process:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "isothermal", label: "Isothermal (T=C)" },
                    { id: "adiabatic", label: "Adiabatic (Q=0)" },
                    { id: "isobaric", label: "Isobaric (P=C)" },
                    { id: "isochoric", label: "Isochoric (V=C)" },
                  ] as const
                ).map((proc) => {
                  const isSelected = processType === proc.id;
                  return (
                    <button
                      key={proc.id}
                      type="button"
                      onClick={() => {
                        setProcessType(proc.id);
                        handleResetBaseline();
                      }}
                      className={`px-2 py-1.5 text-xs font-bold rounded border-2 transition-all text-center ${
                        isSelected
                          ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                          : "bg-white text-zinc-700 border-zinc-300 hover:border-black hover:bg-zinc-50"
                      }`}
                    >
                      {proc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Piston Volume Slider */}
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Piston Position (Volume V):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">
                  {volumePercent}%
                </span>
              </div>
              <input
                type="range"
                min="25"
                max="100"
                step="1"
                disabled={processType === "isochoric"}
                value={volumePercent}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="w-full accent-black cursor-pointer disabled:opacity-40"
              />
              <span className="text-[10px] text-zinc-500 block mt-0.5">
                Tip: You can also drag the piston directly on canvas!
              </span>
            </div>

            {/* Gas Temperature Slider */}
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Gas Temperature (T):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">
                  {tempK} K
                </span>
              </div>
              <input
                type="range"
                min="150"
                max="750"
                step="10"
                disabled={processType === "isothermal" || processType === "adiabatic"}
                value={tempK}
                onChange={(e) => setTempK(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* Number of Molecules Slider */}
            <div>
              <div className="flex justify-between font-bold mb-1">
                <span>Number of Molecules (N):</span>
                <span className="bg-zinc-100 px-1.5 py-0.5 rounded border border-black">
                  {numParticles}
                </span>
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
          </div>

          {/* Formula & Theoretical Insight Card */}
          <ThermodynamicsFormulaCard />
        </div>
      </div>
    </div>
  );
}

