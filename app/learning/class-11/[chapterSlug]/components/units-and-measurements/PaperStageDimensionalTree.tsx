"use client";

import React, { useEffect, useRef, useState } from "react";
import paper from "paper/dist/paper-core";

interface QuantitySpec {
  name: string;
  symbol: string;
  definition: string;
  formula: string;
  dimM: number;
  dimL: number;
  dimT: number;
  siUnit: string;
}

const QUANTITIES: QuantitySpec[] = [
  {
    name: "Velocity",
    symbol: "v",
    definition: "Displacement / Time",
    formula: "[L] / [T]",
    dimM: 0,
    dimL: 1,
    dimT: -1,
    siUnit: "m · s⁻¹",
  },
  {
    name: "Acceleration",
    symbol: "a",
    definition: "Change in Velocity / Time",
    formula: "[L T⁻¹] / [T]",
    dimM: 0,
    dimL: 1,
    dimT: -2,
    siUnit: "m · s⁻²",
  },
  {
    name: "Force",
    symbol: "F",
    definition: "Mass × Acceleration (Newton's 2nd Law)",
    formula: "[M] × [L T⁻²]",
    dimM: 1,
    dimL: 1,
    dimT: -2,
    siUnit: "kg · m · s⁻²  (Newton, N)",
  },
  {
    name: "Work & Energy",
    symbol: "W, E",
    definition: "Force × Displacement",
    formula: "[M L T⁻²] × [L]",
    dimM: 1,
    dimL: 2,
    dimT: -2,
    siUnit: "kg · m² · s⁻²  (Joule, J)",
  },
  {
    name: "Power",
    symbol: "P",
    definition: "Work Done / Time",
    formula: "[M L² T⁻²] / [T]",
    dimM: 1,
    dimL: 2,
    dimT: -3,
    siUnit: "J · s⁻¹  (Watt, W)",
  },
  {
    name: "Pressure / Stress",
    symbol: "P",
    definition: "Force / Area",
    formula: "[M L T⁻²] / [L²]",
    dimM: 1,
    dimL: -1,
    dimT: -2,
    siUnit: "N · m⁻²  (Pascal, Pa)",
  },
  {
    name: "Gravitational Constant",
    symbol: "G",
    definition: "F · r² / (m₁ · m₂)",
    formula: "[M L T⁻²] · [L²] / [M²]",
    dimM: -1,
    dimL: 3,
    dimT: -2,
    siUnit: "N · m² · kg⁻²",
  },
  {
    name: "Viscosity",
    symbol: "η",
    definition: "F / [6π · r · v] (Stokes' Law)",
    formula: "[M L T⁻²] / ([L] · [L T⁻¹])",
    dimM: 1,
    dimL: -1,
    dimT: -1,
    siUnit: "kg · m⁻¹ · s⁻¹  (Poiseuille)",
  },
];

export default function PaperStageDimensionalTree() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(2); // Force by default

  const q = QUANTITIES[selectedIdx];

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

    const centerX = width * 0.28;
    const centerY = height * 0.5;

    // 1. Central Quantity Node
    const centerNode = new scope.Path.Rectangle({
      point: [centerX - 65, centerY - 32],
      size: [130, 64],
      radius: 8,
      fillColor: new scope.Color(0.1, 0.1, 0.1),
      strokeColor: new scope.Color(0, 0, 0),
      strokeWidth: 2,
    });

    new scope.PointText({
      point: [centerX, centerY - 6],
      content: q.name,
      justification: "center",
      fillColor: new scope.Color(1, 1, 1),
      fontFamily: "monospace",
      fontWeight: "bold",
      fontSize: 13,
    });
    new scope.PointText({
      point: [centerX, centerY + 14],
      content: `[${q.symbol}]`,
      justification: "center",
      fillColor: new scope.Color(0.6, 0.8, 1),
      fontFamily: "monospace",
      fontSize: 11,
      fontWeight: "bold",
    });

    // 2. Base Dimensions on the Right (Mass M, Length L, Time T)
    const baseNodes = [
      { key: "M", name: "Mass [M]", power: q.dimM, y: centerY - 65, color: new scope.Color(0.85, 0.25, 0.2) },
      { key: "L", name: "Length [L]", power: q.dimL, y: centerY, color: new scope.Color(0.15, 0.45, 0.95) },
      { key: "T", name: "Time [T]", power: q.dimT, y: centerY + 65, color: new scope.Color(0.05, 0.65, 0.4) },
    ];

    const targetX = width * 0.72;

    baseNodes.forEach((node) => {
      const isActive = node.power !== 0;

      // Connecting cubic Bézier curve from center node to base node
      const connector = new scope.Path();
      connector.moveTo([centerX + 65, centerY]);
      connector.cubicCurveTo(
        [centerX + 130, centerY],
        [targetX - 70, node.y],
        [targetX - 45, node.y]
      );
      connector.strokeColor = isActive ? node.color : new scope.Color(0.85, 0.85, 0.88);
      connector.strokeWidth = isActive ? 2.5 : 1;
      if (!isActive) connector.dashArray = [3, 3];

      // Base node box
      new scope.Path.Rectangle({
        point: [targetX - 45, node.y - 20],
        size: [90, 40],
        radius: 6,
        fillColor: isActive ? new scope.Color(1, 1, 1) : new scope.Color(0.96, 0.96, 0.96),
        strokeColor: isActive ? node.color : new scope.Color(0.8, 0.8, 0.8),
        strokeWidth: isActive ? 2.2 : 1,
      });

      // Dimension name
      new scope.PointText({
        point: [targetX, node.y - 2],
        content: node.name,
        justification: "center",
        fillColor: isActive ? new scope.Color(0.1, 0.1, 0.1) : new scope.Color(0.6, 0.6, 0.6),
        fontFamily: "monospace",
        fontWeight: "bold",
        fontSize: 11,
      });

      // Exponent badge
      new scope.PointText({
        point: [targetX, node.y + 13],
        content: `Power: ${node.power >= 0 ? `+${node.power}` : node.power}`,
        justification: "center",
        fillColor: isActive ? node.color : new scope.Color(0.6, 0.6, 0.6),
        fontFamily: "monospace",
        fontWeight: "bold",
        fontSize: 10,
      });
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
  }, [selectedIdx, q]);

  const formatExp = (dim: string, p: number) => {
    if (p === 0) return `${dim}⁰`;
    if (p === 1) return `${dim}¹`;
    if (p === -1) return `${dim}⁻¹`;
    if (p === -2) return `${dim}⁻²`;
    if (p === -3) return `${dim}⁻³`;
    if (p === 2) return `${dim}²`;
    if (p === 3) return `${dim}³`;
    return `${dim}^${p}`;
  };

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      {/* Canvas Stage */}
      <div className="relative w-full h-[250px] bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_#000] overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute top-2.5 right-3 text-[10px] bg-zinc-100 px-2 py-0.5 rounded border border-black font-bold">
          Dimensional Decomposition Tree
        </div>

        {/* Master Formula Result Banner */}
        <div className="absolute bottom-3 left-4 bg-white/95 border-2 border-black px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_#000] text-xs font-bold">
          Dimensional Formula:{" "}
          <span className="text-blue-700 font-extrabold text-sm ml-1">
            [{formatExp("M", q.dimM)} {formatExp("L", q.dimL)} {formatExp("T", q.dimT)}]
          </span>
        </div>
      </div>

      {/* Selector Grid */}
      <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 shadow-[3px_3px_0px_#000] text-xs">
        <span className="font-extrabold text-black block mb-2">
          Select Physical Quantity to Decompose:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
          {QUANTITIES.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`p-2 rounded border text-left font-bold transition-all ${
                selectedIdx === idx
                  ? "bg-black text-white border-black shadow-[2px_2px_0px_#71717a]"
                  : "bg-white text-zinc-800 border-zinc-300 hover:border-black"
              }`}
            >
              <div className="truncate">{item.name}</div>
              <div className={`text-[10px] ${selectedIdx === idx ? "text-zinc-300" : "text-zinc-500"}`}>
                [{item.symbol}]
              </div>
            </button>
          ))}
        </div>

        {/* Details Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-zinc-200 text-[11px]">
          <div>
            <span className="text-zinc-500 block">Definition:</span>
            <span className="font-bold text-black">{q.definition}</span>
          </div>
          <div>
            <span className="text-zinc-500 block">Derivation Path:</span>
            <span className="font-bold text-blue-700">{q.formula}</span>
          </div>
          <div>
            <span className="text-zinc-500 block">SI Unit Derived:</span>
            <span className="font-bold text-emerald-700">{q.siUnit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

