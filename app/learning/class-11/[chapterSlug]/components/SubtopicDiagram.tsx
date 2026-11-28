"use client";

import React, { useEffect, useRef } from "react";
import rough from "roughjs";

interface SubtopicDiagramProps {
  chapterSlug: string;
  subtopicId: string;
  subtopicTitle: string;
}

export default function SubtopicDiagram({
  chapterSlug,
  subtopicId,
  subtopicTitle,
}: SubtopicDiagramProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId: number;

    const render = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth || 400;
      const height = 150;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const rc = rough.canvas(canvas);

      // Graph grid background lines
      for (let x = 25; x < width; x += 30) {
        rc.line(x, 0, x, height, {
          stroke: "rgba(228, 228, 231, 0.55)",
          strokeWidth: 1,
          roughness: 1.2,
        });
      }
      for (let y = 20; y < height; y += 25) {
        rc.line(0, y, width, y, {
          stroke: "rgba(228, 228, 231, 0.55)",
          strokeWidth: 1,
          roughness: 1.2,
        });
      }

      ctx.font = "bold 10px monospace";

      // Dispatch specific drawing based on chapterSlug and subtopicId
      switch (chapterSlug) {
        case "motion-in-a-straight-line": {
          if (subtopicId.includes("position") || subtopicId.includes("displacement")) {
            // 1D Axis with Position Vectors
            rc.line(30, 80, width - 30, 80, { stroke: "#18181b", strokeWidth: 2.2 });
            rc.line(width - 38, 75, width - 30, 80, { stroke: "#18181b", strokeWidth: 2 });
            rc.line(width - 38, 85, width - 30, 80, { stroke: "#18181b", strokeWidth: 2 });

            rc.circle(50, 80, 8, { stroke: "#18181b", fill: "#18181b", fillStyle: "solid" });
            rc.circle(130, 80, 8, { stroke: "#2563eb", fill: "#2563eb", fillStyle: "solid" });
            rc.circle(230, 80, 8, { stroke: "#dc2626", fill: "#dc2626", fillStyle: "solid" });

            // Displacement vector arc
            rc.curve([[130, 72], [180, 40], [230, 72]], { stroke: "#059669", strokeWidth: 2.2 });
            rc.line(222, 60, 230, 72, { stroke: "#059669", strokeWidth: 2 });

            ctx.fillStyle = "#18181b";
            ctx.fillText("Origin O", 32, 102);
            ctx.fillStyle = "#2563eb";
            ctx.fillText("Initial (x₁)", 110, 102);
            ctx.fillStyle = "#dc2626";
            ctx.fillText("Final (x₂)", 215, 102);
            ctx.fillStyle = "#059669";
            ctx.fillText("Δx = x₂ − x₁ (Vector)", 140, 32);
          } else if (subtopicId.includes("speed") || subtopicId.includes("velocity")) {
            // x-t Curve with tangent slope dx/dt
            rc.line(35, 120, width - 40, 120, { stroke: "#18181b", strokeWidth: 2 }); // Time axis
            rc.line(35, 20, 35, 120, { stroke: "#18181b", strokeWidth: 2 }); // Position axis

            // Curve
            rc.curve([[35, 115], [90, 95], [160, 60], [240, 30]], { stroke: "#2563eb", strokeWidth: 2.5 });

            // Tangent line at (160, 60)
            rc.line(100, 95, 220, 25, { stroke: "#dc2626", strokeWidth: 2, roughness: 1.2 });
            rc.circle(160, 60, 6, { stroke: "#18181b", fill: "#dc2626", fillStyle: "solid" });

            ctx.fillStyle = "#18181b";
            ctx.fillText("x (Displacement)", 40, 25);
            ctx.fillText("t (Time)", width - 75, 135);
            ctx.fillStyle = "#dc2626";
            ctx.fillText("Tangent Slope = dx/dt = Instantaneous v", 70, 48);
          } else {
            // v-t Graph with area representing displacement
            rc.line(35, 120, width - 40, 120, { stroke: "#18181b", strokeWidth: 2 });
            rc.line(35, 20, 35, 120, { stroke: "#18181b", strokeWidth: 2 });

            // Area polygon
            rc.polygon([[36, 90], [170, 40], [170, 119], [36, 119]], {
              stroke: "#2563eb",
              strokeWidth: 2,
              fill: "rgba(59, 130, 246, 0.25)",
              fillStyle: "hachure",
              hachureAngle: 45,
            });

            ctx.fillStyle = "#18181b";
            ctx.fillText("v (Velocity)", 40, 25);
            ctx.fillText("t (Time)", width - 75, 135);
            ctx.fillStyle = "#2563eb";
            ctx.fillText("Area under v-t = Displacement s = ∫v dt", 55, 68);
            ctx.fillStyle = "#dc2626";
            ctx.fillText("Slope = a = dv/dt", 180, 45);
          }
          break;
        }

        case "laws-of-motion": {
          if (subtopicId.includes("newton") || subtopicId.includes("inertia") || subtopicId.includes("momentum")) {
            // Momentum & Force Impulse Diagram
            rc.line(30, 95, width - 30, 95, { stroke: "#18181b", strokeWidth: 2 });
            rc.rectangle(70, 65, 55, 30, {
              stroke: "#18181b",
              strokeWidth: 2,
              fill: "rgba(59, 130, 246, 0.35)",
              fillStyle: "solid",
            });
            // Force arrow
            rc.line(125, 80, 195, 80, { stroke: "#dc2626", strokeWidth: 2.5 });
            rc.line(185, 75, 195, 80, { stroke: "#dc2626", strokeWidth: 2.2 });
            rc.line(185, 85, 195, 80, { stroke: "#dc2626", strokeWidth: 2.2 });

            ctx.fillStyle = "#18181b";
            ctx.fillText("Mass m", 80, 84);
            ctx.fillStyle = "#dc2626";
            ctx.fillText("F_net = dp/dt = m·a", 135, 70);
            ctx.fillStyle = "#059669";
            ctx.fillText("Impulse J = ∫F dt = Δp", width - 150, 40);
          } else {
            // Free Body Diagram (Normal, Weight, Friction)
            // Surface wedge
            rc.polygon([[30, 115], [160, 115], [160, 55]], {
              stroke: "#18181b",
              strokeWidth: 2,
              fill: "rgba(244, 244, 245, 0.8)",
              fillStyle: "solid",
            });
            // Block
            rc.polygon([[85, 95], [115, 82], [125, 102], [95, 115]], {
              stroke: "#18181b",
              strokeWidth: 2,
              fill: "rgba(239, 68, 68, 0.4)",
              fillStyle: "zigzag",
            });
            // Force vectors: Normal N, mg, Friction f_s
            rc.line(105, 98, 88, 65, { stroke: "#2563eb", strokeWidth: 2.2 }); // Normal
            rc.line(105, 98, 105, 138, { stroke: "#059669", strokeWidth: 2.2 }); // Weight mg
            rc.line(105, 98, 135, 85, { stroke: "#dc2626", strokeWidth: 2.2 }); // Friction

            ctx.fillStyle = "#2563eb";
            ctx.fillText("N (Normal)", 65, 58);
            ctx.fillStyle = "#059669";
            ctx.fillText("mg", 112, 135);
            ctx.fillStyle = "#dc2626";
            ctx.fillText("f_s ≤ μ_s N", 140, 80);
            ctx.fillStyle = "#18181b";
            ctx.fillText("θ", 52, 112);
          }
          break;
        }

        case "work-energy-and-power": {
          // Work area F-x & Energy Conservation
          rc.line(35, 115, width - 40, 115, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(35, 20, 35, 115, { stroke: "#18181b", strokeWidth: 2 });

          // Force Curve
          rc.curve([[35, 75], [95, 45], [170, 45], [230, 95]], { stroke: "#2563eb", strokeWidth: 2.4 });
          rc.polygon([[36, 75], [95, 45], [170, 45], [230, 95], [230, 114], [36, 114]], {
            stroke: "none",
            fill: "rgba(16, 185, 129, 0.3)",
            fillStyle: "hachure",
            hachureAngle: -45,
          });

          ctx.fillStyle = "#18181b";
          ctx.fillText("F(x) Force", 42, 25);
          ctx.fillText("x Position", width - 75, 130);
          ctx.fillStyle = "#059669";
          ctx.fillText("Work W = ∫ F(x) dx = ΔK", 75, 70);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("P = dW/dt = F·v", width - 120, 45);
          break;
        }

        case "system-of-particles-and-rotational-motion": {
          // Center of Mass & Rotating Rigid Body
          rc.ellipse(110, 75, 110, 55, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            fill: "rgba(124, 58, 237, 0.25)",
            fillStyle: "hachure",
          });
          // Axis
          rc.line(110, 20, 110, 130, { stroke: "#18181b", strokeWidth: 2 });
          rc.circle(110, 75, 6, { stroke: "#18181b", fill: "#dc2626", fillStyle: "solid" });

          // Angular velocity arrow
          rc.arc(110, 42, 35, 18, 0, Math.PI, false, { stroke: "#dc2626", strokeWidth: 2 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("ω", 130, 38);
          ctx.fillStyle = "#18181b";
          ctx.fillText("CM", 118, 78);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("τ = r × F = I·α", width - 130, 55);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("L = I·ω (Conserved)", width - 145, 85);
          break;
        }

        case "gravitation": {
          // Central Mass & Orbit with Kepler vectors
          rc.circle(90, 75, 42, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            fill: "rgba(59, 130, 246, 0.4)",
            fillStyle: "hachure",
          });
          // Elliptical orbit
          rc.ellipse(90, 75, 140, 65, { stroke: "#71717a", strokeWidth: 1.8 });

          // Satellite
          rc.circle(150, 60, 8, { stroke: "#18181b", fill: "#dc2626", fillStyle: "solid" });
          rc.line(150, 60, 118, 70, { stroke: "#dc2626", strokeWidth: 2 });

          ctx.fillStyle = "#2563eb";
          ctx.fillText("Earth M", 75, 78);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("F_g = GMm/r²", 155, 55);
          ctx.fillStyle = "#18181b";
          ctx.fillText("v_orb = √(GM/r)", width - 110, 95);
          ctx.fillStyle = "#059669";
          ctx.fillText("v_esc = √(2GM/R)", width - 115, 120);
          break;
        }

        case "mechanical-properties-of-solids": {
          // Stress vs Strain Curve
          rc.line(35, 120, width - 40, 120, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(35, 20, 35, 120, { stroke: "#18181b", strokeWidth: 2 });

          // Elastic to plastic curve
          rc.curve([[36, 119], [80, 65], [110, 55], [160, 52], [180, 70]], { stroke: "#dc2626", strokeWidth: 2.4 });

          // Proportional limit line
          rc.line(80, 65, 80, 120, { stroke: "#9ca3af", strokeWidth: 1.2, roughness: 1 });

          ctx.fillStyle = "#18181b";
          ctx.fillText("Stress σ = F/A", 42, 25);
          ctx.fillText("Strain ε = ΔL/L", width - 95, 135);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("Hooke's Region (σ ∝ ε)", 85, 45);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("Young's Modulus Y = σ/ε", width - 145, 75);
          break;
        }

        case "thermal-properties-of-matter": {
          // Thermal expansion & Heat flow
          rc.rectangle(40, 65, 140, 24, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(239, 68, 68, 0.35)",
            fillStyle: "hachure",
          });
          rc.rectangle(180, 65, 28, 24, {
            stroke: "#dc2626",
            strokeWidth: 2,
            fill: "rgba(245, 158, 11, 0.5)",
            fillStyle: "zigzag",
          });

          // Heat conduction arrows
          rc.line(30, 77, 38, 77, { stroke: "#dc2626", strokeWidth: 3 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("T_hot", 18, 60);
          ctx.fillText("+ΔL = α L₀ ΔT", 182, 55);
          ctx.fillStyle = "#18181b";
          ctx.fillText("Heat Q = m c ΔT", 45, 115);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("Conduction: dQ/dt = −kA dT/dx", width - 170, 115);
          break;
        }

        case "thermodynamics": {
          // Closed P-V Cycle
          rc.line(35, 120, width - 40, 120, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(35, 20, 35, 120, { stroke: "#18181b", strokeWidth: 2 });

          // Closed Carnot loop
          rc.polygon([[60, 48], [125, 60], [110, 95], [55, 85]], {
            stroke: "#7c3aed",
            strokeWidth: 2.4,
            fill: "rgba(124, 58, 237, 0.3)",
            fillStyle: "hachure",
          });

          ctx.fillStyle = "#18181b";
          ctx.fillText("Pressure P", 42, 25);
          ctx.fillText("Volume V", width - 75, 135);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("Net Work W = ∮P dV", 65, 75);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("ΔU = Q − W (1st Law)", width - 135, 45);
          ctx.fillStyle = "#059669";
          ctx.fillText("Carnot η = 1 − T_C/T_H", width - 140, 80);
          break;
        }

        case "kinetic-theory": {
          // Gas container with molecules
          rc.rectangle(40, 35, 140, 85, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            fill: "rgba(244, 244, 245, 0.7)",
            fillStyle: "solid",
          });

          // Moving molecules
          const mols = [
            { x: 65, y: 55, dx: 18, dy: -10, col: "#dc2626" },
            { x: 120, y: 50, dx: -15, dy: 16, col: "#2563eb" },
            { x: 80, y: 90, dx: 20, dy: 8, col: "#059669" },
            { x: 145, y: 85, dx: -18, dy: -16, col: "#f59e0b" },
          ];

          mols.forEach((m) => {
            rc.circle(m.x, m.y, 8, { stroke: "#18181b", fill: m.col, fillStyle: "solid" });
            rc.line(m.x, m.y, m.x + m.dx, m.y + m.dy, { stroke: m.col, strokeWidth: 1.8 });
          });

          ctx.fillStyle = "#18181b";
          ctx.fillText("P = ⅓ n m v²_rms", width - 120, 50);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("E_k = 3/2 k_B T", width - 110, 75);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("v_rms = √(3RT/M)", width - 118, 100);
          break;
        }

        case "oscillations": {
          // Harmonic Oscillator & Sinusoidal Projection
          rc.line(35, 75, width - 40, 75, { stroke: "#9ca3af", strokeWidth: 1.4 });

          // Sinusoidal displacement
          const pts: [number, number][] = [];
          for (let x = 35; x < width - 40; x += 8) {
            const y = 75 + Math.sin((x - 35) * 0.05) * 35;
            pts.push([x, y]);
          }
          rc.curve(pts, { stroke: "#2563eb", strokeWidth: 2.4 });

          // Amplitude marker
          rc.line(75, 40, 75, 75, { stroke: "#dc2626", strokeWidth: 1.8 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("Amplitude A", 82, 55);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("x(t) = A cos(ωt + φ)", 40, 25);
          ctx.fillStyle = "#059669";
          ctx.fillText("T = 2π√(m/k)", width - 105, 125);
          ctx.fillStyle = "#18181b";
          ctx.fillText("E_total = ½ k A²", width - 115, 30);
          break;
        }

        case "waves": {
          // Standing wave nodes and antinodes
          rc.line(30, 75, width - 30, 75, { stroke: "#9ca3af", strokeWidth: 1.4 });

          const wavePts1: [number, number][] = [];
          const wavePts2: [number, number][] = [];
          for (let x = 30; x < width - 30; x += 8) {
            const yOffset = Math.sin((x - 30) * 0.045) * 32;
            wavePts1.push([x, 75 + yOffset]);
            wavePts2.push([x, 75 - yOffset]);
          }
          rc.curve(wavePts1, { stroke: "#2563eb", strokeWidth: 2.2 });
          rc.curve(wavePts2, { stroke: "#dc2626", strokeWidth: 2, roughness: 1.8 });

          ctx.fillStyle = "#18181b";
          ctx.fillText("Node (Zero Motion)", 35, 125);
          ctx.fillText("Antinode (Max Amp)", 125, 32);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("v = f · λ", width - 80, 125);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("y = 2A sin(kx) cos(ωt)", width - 145, 32);
          break;
        }

        default: {
          // General Physics schematic fallback
          rc.rectangle(40, 40, width - 80, 70, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(59, 130, 246, 0.2)",
            fillStyle: "hachure",
          });
          ctx.fillStyle = "#18181b";
          ctx.fillText(subtopicTitle, 55, 78);
          break;
        }
      }

      ctx.restore();
    };

    render();
    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [chapterSlug, subtopicId, subtopicTitle]);

  return (
    <div className="w-full h-[150px] bg-white border-2 border-black rounded-xl overflow-hidden shadow-[3px_3px_0px_#000] relative my-4 flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#18181b 0.75px, transparent 0.75px), radial-gradient(#18181b 0.75px, #fafafa 0.75px)",
          backgroundSize: "18px 18px",
          backgroundPosition: "0 0, 9px 9px",
        }}
      />
      <canvas ref={canvasRef} className="w-full h-full block relative z-0" />
    </div>
  );
}

