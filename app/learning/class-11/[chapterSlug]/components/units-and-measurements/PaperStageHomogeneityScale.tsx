"use client";

import React, { useEffect, useRef, useState } from "react";
import paper from "paper/dist/paper-core";

interface EquationItem {
  id: string;
  name: string;
  equation: string;
  lhs: string;
  lhsDim: string;
  rhs: string;
  rhsDim: string;
  isHomogeneous: boolean;
  explanation: string;
}

const EQUATIONS: EquationItem[] = [
  {
    id: "kinematic-1",
    name: "Kinematic Displacement",
    equation: "s = u·t + ½ a·t²",
    lhs: "s",
    lhsDim: "[L]",
    rhs: "u·t + ½ a·t²",
    rhsDim: "[L T⁻¹·T] + [L T⁻²·T²] = [L]",
    isHomogeneous: true,
    explanation:
      "Every term being added has dimensions of Length [L]. Since [LHS] = [RHS] = [L], the equation is dimensionally consistent.",
  },
  {
    id: "kinematic-2",
    name: "Velocity-Displacement",
    equation: "v² = u² + 2 a·s",
    lhs: "v²",
    lhsDim: "[L² T⁻²]",
    rhs: "u² + 2 a·s",
    rhsDim: "[L² T⁻²] + [L T⁻² · L] = [L² T⁻²]",
    isHomogeneous: true,
    explanation:
      "Both terms on RHS and LHS have dimensions of square of velocity [L² T⁻²]. Valid and homogeneous.",
  },
  {
    id: "einstein",
    name: "Mass-Energy Equivalence",
    equation: "E = m · c²",
    lhs: "E (Energy)",
    lhsDim: "[M L² T⁻²]",
    rhs: "m · c²",
    rhsDim: "[M] · [L T⁻¹]² = [M L² T⁻²]",
    isHomogeneous: true,
    explanation:
      "Energy dimensions [M L² T⁻²] strictly balance mass multiplied by velocity of light squared. Dimensionally verified.",
  },
  {
    id: "flawed-centripetal",
    name: "Flawed Force Formula (Test Trap!)",
    equation: "F = m · v²  (Missing radius r)",
    lhs: "F (Force)",
    lhsDim: "[M L T⁻²]",
    rhs: "m · v²",
    rhsDim: "[M] · [L² T⁻²] = [M L² T⁻²]  (Energy!)",
    isHomogeneous: false,
    explanation:
      "VIOLATION: LHS has dimensions of Force [M L T⁻²], but RHS has dimensions of Energy [M L² T⁻²]. Needs division by radius r to be homogeneous: F = mv²/r.",
  },
  {
    id: "inverted-pendulum",
    name: "Inverted Pendulum (Test Trap!)",
    equation: "T = 2π √(g / L)  (Inverted ratio!)",
    lhs: "T (Period)",
    lhsDim: "[T]",
    rhs: "2π √(g / L)",
    rhsDim: "√([L T⁻²] / [L]) = [T⁻¹]  (Frequency!)",
    isHomogeneous: false,
    explanation:
      "VIOLATION: LHS is time [T], but RHS evaluates to frequency [T⁻¹]. The correct formula must be T = 2π √(L / g).",
  },
];

export default function PaperStageHomogeneityScale() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedEqIdx, setSelectedEqIdx] = useState<number>(0);

  const eq = EQUATIONS[selectedEqIdx];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    const width = container?.clientWidth || 600;
    const height = 250;
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const scope = new paper.PaperScope();
    scope.setup(canvas);
    scope.activate();
    scope.view.viewSize = new scope.Size(width, height);

    const fulcrumX = width * 0.5;
    const fulcrumY = height * 0.52;
    const beamHalfLen = 140;

    // Tilt angle: 0 if homogeneous, -12 deg if LHS heavier, +12 deg if RHS heavier
    const tiltDeg = eq.isHomogeneous ? 0 : 13;
    const tiltRad = (tiltDeg * Math.PI) / 180;

    // 1. Fulcrum Stand (Triangle base)
    const baseStand = new scope.Path();
    baseStand.moveTo([fulcrumX - 28, fulcrumY + 60]);
    baseStand.lineTo([fulcrumX + 28, fulcrumY + 60]);
    baseStand.lineTo([fulcrumX, fulcrumY]);
    baseStand.closePath();
    baseStand.fillColor = new scope.Color(0.2, 0.2, 0.2);
    baseStand.strokeColor = new scope.Color(0.1, 0.1, 0.1);
    baseStand.strokeWidth = 2;

    // Fulcrum Pivot Pin
    new scope.Path.Circle({
      center: [fulcrumX, fulcrumY],
      radius: 6,
      fillColor: new scope.Color(1, 1, 1),
      strokeColor: new scope.Color(0, 0, 0),
      strokeWidth: 2,
    });

    // 2. Rotating Beam
    const leftX = fulcrumX - beamHalfLen * Math.cos(tiltRad);
    const leftY = fulcrumY - beamHalfLen * Math.sin(tiltRad);
    const rightX = fulcrumX + beamHalfLen * Math.cos(tiltRad);
    const rightY = fulcrumY + beamHalfLen * Math.sin(tiltRad);

    const beamLine = new scope.Path.Line({
      from: [leftX, leftY],
      to: [rightX, rightY],
      strokeColor: eq.isHomogeneous ? new scope.Color(0.1, 0.1, 0.1) : new scope.Color(0.85, 0.2, 0.2),
      strokeWidth: 4,
    });

    // 3. Left Suspension Strings & Pan (LHS)
    const stringLen = 45;
    const panW = 85;
    const leftPanY = leftY + stringLen;

    new scope.Path.Line({
      from: [leftX, leftY],
      to: [leftX - panW / 2, leftPanY],
      strokeColor: new scope.Color(0.3, 0.3, 0.3),
      strokeWidth: 1.5,
    });
    new scope.Path.Line({
      from: [leftX, leftY],
      to: [leftX + panW / 2, leftPanY],
      strokeColor: new scope.Color(0.3, 0.3, 0.3),
      strokeWidth: 1.5,
    });
    // Left Pan plate
    new scope.Path.Rectangle({
      point: [leftX - panW / 2, leftPanY],
      size: [panW, 6],
      radius: 2,
      fillColor: new scope.Color(0.15, 0.15, 0.15),
    });

    // Left Box on Pan
    new scope.Path.Rectangle({
      point: [leftX - panW / 2 + 5, leftPanY - 26],
      size: [panW - 10, 26],
      radius: 4,
      fillColor: new scope.Color(0.92, 0.95, 1.0),
      strokeColor: new scope.Color(0.15, 0.45, 0.9),
      strokeWidth: 1.8,
    });
    new scope.PointText({
      point: [leftX, leftPanY - 14],
      content: "LHS",
      justification: "center",
      fillColor: new scope.Color(0.1, 0.3, 0.7),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 10,
    });
    new scope.PointText({
      point: [leftX, leftPanY - 4],
      content: eq.lhsDim,
      justification: "center",
      fillColor: new scope.Color(0, 0, 0),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 9,
    });

    // 4. Right Suspension Strings & Pan (RHS)
    const rightPanY = rightY + stringLen;

    new scope.Path.Line({
      from: [rightX, rightY],
      to: [rightX - panW / 2, rightPanY],
      strokeColor: new scope.Color(0.3, 0.3, 0.3),
      strokeWidth: 1.5,
    });
    new scope.Path.Line({
      from: [rightX, rightY],
      to: [rightX + panW / 2, rightPanY],
      strokeColor: new scope.Color(0.3, 0.3, 0.3),
      strokeWidth: 1.5,
    });
    // Right Pan plate
    new scope.Path.Rectangle({
      point: [rightX - panW / 2, rightPanY],
      size: [panW, 6],
      radius: 2,
      fillColor: new scope.Color(0.15, 0.15, 0.15),
    });

    // Right Box on Pan
    new scope.Path.Rectangle({
      point: [rightX - panW / 2 + 5, rightPanY - 26],
      size: [panW - 10, 26],
      radius: 4,
      fillColor: eq.isHomogeneous
        ? new scope.Color(0.92, 0.98, 0.94)
        : new scope.Color(1.0, 0.92, 0.92),
      strokeColor: eq.isHomogeneous
        ? new scope.Color(0.05, 0.65, 0.4)
        : new scope.Color(0.85, 0.2, 0.2),
      strokeWidth: 1.8,
    });
    new scope.PointText({
      point: [rightX, rightPanY - 14],
      content: "RHS",
      justification: "center",
      fillColor: eq.isHomogeneous ? new scope.Color(0.05, 0.55, 0.3) : new scope.Color(0.85, 0.2, 0.2),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 10,
    });
    new scope.PointText({
      point: [rightX, rightPanY - 4],
      content: eq.rhsDim.slice(0, 16),
      justification: "center",
      fillColor: new scope.Color(0, 0, 0),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 8,
    });

    // 5. Central Status Indicator Badge
    const statusY = fulcrumY - 40;
    const statusBox = new scope.Path.Rectangle({
      point: [fulcrumX - 75, statusY - 14],
      size: [150, 28],
      radius: 6,
      fillColor: eq.isHomogeneous ? new scope.Color(0.9, 0.98, 0.92) : new scope.Color(1, 0.9, 0.9),
      strokeColor: eq.isHomogeneous ? new scope.Color(0.1, 0.6, 0.3) : new scope.Color(0.85, 0.2, 0.2),
      strokeWidth: 2,
    });
    new scope.PointText({
      point: [fulcrumX, statusY + 4],
      content: eq.isHomogeneous ? "✓ HOMOGENEOUS" : "✗ INHOMOGENEOUS",
      justification: "center",
      fillColor: eq.isHomogeneous ? new scope.Color(0.05, 0.5, 0.25) : new scope.Color(0.85, 0.2, 0.2),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 11,
    });

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      (scope.project as unknown as { draw: (ctx: CanvasRenderingContext2D, matrix: paper.Matrix, pixelRatio: number, view: paper.View) => void }).draw(ctx, new scope.Matrix(), 1, scope.view);
      ctx.restore();
    }

    return () => {
      scope.project?.clear();
    };
  }, [selectedEqIdx, eq]);

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      {/* Canvas Stage */}
      <div className="relative w-full h-[250px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2.5 right-3 text-[10px] bg-zinc-100 px-2 py-0.5 rounded border border-black font-bold">
          Homogeneity Balance Beam
        </div>

        {/* Current Equation Display */}
        <div className="absolute top-3 left-4 bg-white/95 border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_#000] text-xs font-bold">
          Testing: <span className="text-black font-extrabold text-sm ml-1">{eq.equation}</span>
        </div>
      </div>

      {/* Equation Chooser */}
      <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000] text-xs">
        <span className="font-extrabold text-black block mb-2">
          Select Equation to Test on the Scale:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
          {EQUATIONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedEqIdx(idx)}
              className={`p-2.5 rounded border text-left font-bold transition-all ${
                selectedEqIdx === idx
                  ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                  : "bg-white text-zinc-800 border-zinc-300 hover:border-black"
              }`}
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[10px] uppercase text-zinc-400">
                  {item.name}
                </span>
                <span className={`text-[9px] px-1 py-0.2 rounded font-bold ${item.isHomogeneous ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}>
                  {item.isHomogeneous ? "Valid" : "Flawed"}
                </span>
              </div>
              <div className="truncate font-mono">{item.equation}</div>
            </button>
          ))}
        </div>

        {/* Explanation Diagnosis */}
        <div className="p-3 bg-white rounded border border-zinc-300 text-[11px] space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-500">Dimensional Match:</span>
            <span className="font-bold text-blue-700">LHS {eq.lhsDim}</span>
            <span>vs</span>
            <span className={`font-bold ${eq.isHomogeneous ? "text-emerald-700" : "text-red-600"}`}>
              RHS {eq.rhsDim}
            </span>
          </div>
          <p className="text-zinc-700 pt-1 border-t border-zinc-200">
            {eq.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

