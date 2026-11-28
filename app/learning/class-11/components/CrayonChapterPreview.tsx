"use client";

import React, { useEffect, useRef } from "react";
import rough from "roughjs";

interface CrayonChapterPreviewProps {
  slug: string;
  number: number;
}

export default function CrayonChapterPreview({ slug, number }: CrayonChapterPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const render = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth || 320;
      const height = 130;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const rc = rough.canvas(canvas);

      // Subtle background graph lines
      for (let x = 25; x < width; x += 30) {
        rc.line(x, 0, x, height, {
          stroke: "rgba(228, 228, 231, 0.5)",
          strokeWidth: 1,
          roughness: 1.5,
        });
      }
      for (let y = 20; y < height; y += 25) {
        rc.line(0, y, width, y, {
          stroke: "rgba(228, 228, 231, 0.5)",
          strokeWidth: 1,
          roughness: 1.5,
        });
      }

      ctx.font = "bold 10px monospace";

      // Render drawing by chapter
      switch (slug) {
        case "units-and-measurements": {
          // Vernier Caliper & Dimension Bracket
          // Main scale bar
          rc.rectangle(20, 45, width - 40, 24, {
            stroke: "#18181b",
            strokeWidth: 2,
            roughness: 1.8,
            fill: "rgba(244, 244, 245, 0.9)",
            fillStyle: "solid",
          });
          // Main scale tick marks
          for (let tx = 30; tx < width - 50; tx += 12) {
            rc.line(tx, 45, tx, 55, { stroke: "#18181b", strokeWidth: 1.5, roughness: 1.2 });
          }
          // Sliding Vernier caliper jaw
          rc.rectangle(70, 35, 45, 42, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            roughness: 2,
            fill: "rgba(59, 130, 246, 0.35)", // Crayon blue
            fillStyle: "zigzag",
            hachureGap: 3.5,
          });
          // Specimen cylinder measured between jaws
          rc.circle(48, 57, 20, {
            stroke: "#d97706",
            strokeWidth: 2,
            roughness: 1.8,
            fill: "rgba(245, 158, 11, 0.4)",
            fillStyle: "cross-hatch",
          });
          // Tolerance & dimension notes
          ctx.fillStyle = "#18181b";
          ctx.fillText("LC = 0.1 mm", 24, 110);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("[F] = [M L T⁻²]", width - 110, 110);
          ctx.fillStyle = "#d97706";
          ctx.fillText("±Δx", 42, 28);
          break;
        }

        case "motion-in-a-straight-line": {
          // 1D Rectilinear axis & velocity vector
          // X-Axis line
          rc.line(20, 75, width - 25, 75, { stroke: "#18181b", strokeWidth: 2.4, roughness: 1.6 });
          rc.line(width - 32, 70, width - 24, 75, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(width - 32, 80, width - 24, 75, { stroke: "#18181b", strokeWidth: 2 });

          // Origin tick 0, x1, x2
          rc.line(40, 70, 40, 80, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(110, 70, 110, 80, { stroke: "#71717a", strokeWidth: 1.8 });
          rc.line(200, 70, 200, 80, { stroke: "#71717a", strokeWidth: 1.8 });

          // Moving particle block
          rc.rectangle(130, 52, 34, 22, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            roughness: 2,
            fill: "rgba(16, 185, 129, 0.45)", // Crayon emerald
            fillStyle: "hachure",
            hachureAngle: 45,
          });

          // Velocity vector arrow
          rc.line(165, 63, 225, 63, { stroke: "#dc2626", strokeWidth: 2.4, roughness: 1.4 });
          rc.line(218, 58, 226, 63, { stroke: "#dc2626", strokeWidth: 2.2 });
          rc.line(218, 68, 226, 63, { stroke: "#dc2626", strokeWidth: 2.2 });

          ctx.fillStyle = "#18181b";
          ctx.fillText("x=0", 32, 95);
          ctx.fillText("Δx = x₂ - x₁", 95, 95);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("v = dx/dt", 175, 45);
          ctx.fillStyle = "#059669";
          ctx.fillText("a = dv/dt", 25, 35);
          break;
        }

        case "motion-in-a-plane": {
          // Projectile Parabola & vector components
          // Ground
          rc.line(20, 105, width - 20, 105, { stroke: "#18181b", strokeWidth: 2.2, roughness: 1.8 });

          // Parabolic trajectory
          rc.curve(
            [
              [35, 105],
              [85, 35],
              [140, 25],
              [195, 35],
              [245, 105],
            ],
            { stroke: "#f59e0b", strokeWidth: 2.5, roughness: 2.2 }
          );

          // Ball at launch
          rc.circle(40, 100, 14, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(59, 130, 246, 0.5)",
            fillStyle: "solid",
          });

          // Launch velocity vector
          rc.line(40, 100, 75, 65, { stroke: "#dc2626", strokeWidth: 2.4, roughness: 1.5 });
          // Launch angle arc
          rc.arc(40, 100, 26, 26, -Math.PI / 2, 0, false, { stroke: "#71717a", strokeWidth: 1.5 });

          // Peak height marker
          rc.line(140, 26, 140, 105, { stroke: "#9ca3af", strokeWidth: 1.4, roughness: 1.6 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("u₀", 65, 58);
          ctx.fillStyle = "#18181b";
          ctx.fillText("θ", 52, 95);
          ctx.fillText("H_max", 145, 60);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("R = u²sin(2θ)/g", width - 120, 118);
          break;
        }

        case "laws-of-motion": {
          // Inclined Plane with Free Body Diagram
          // Incline wedge
          rc.polygon(
            [
              [25, 105],
              [155, 105],
              [155, 45],
            ],
            {
              stroke: "#18181b",
              strokeWidth: 2.2,
              roughness: 2,
              fill: "rgba(244, 244, 245, 0.8)",
              fillStyle: "hachure",
              hachureAngle: 60,
            }
          );

          // Block on incline
          rc.polygon(
            [
              [80, 83],
              [105, 71],
              [115, 87],
              [90, 99],
            ],
            {
              stroke: "#18181b",
              strokeWidth: 2.2,
              fill: "rgba(239, 68, 68, 0.4)",
              fillStyle: "zigzag",
            }
          );

          // Force vectors: Gravity down, Normal up-left
          rc.line(98, 85, 98, 118, { stroke: "#dc2626", strokeWidth: 2.2, roughness: 1.4 }); // mg
          rc.line(98, 85, 82, 58, { stroke: "#2563eb", strokeWidth: 2.2, roughness: 1.4 }); // N

          ctx.fillStyle = "#18181b";
          ctx.fillText("θ", 50, 102);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("N", 70, 56);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("mg", 104, 118);
          ctx.fillStyle = "#059669";
          ctx.fillText("f = μN", width - 85, 65);
          ctx.fillStyle = "#18181b";
          ctx.fillText("F_net = ma", width - 95, 90);
          break;
        }

        case "work-energy-and-power": {
          // Work area under curve & Spring
          // Axis
          rc.line(25, 95, 140, 95, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(25, 25, 25, 95, { stroke: "#18181b", strokeWidth: 2 });

          // Force curve with hatched work area
          rc.polygon(
            [
              [26, 94],
              [26, 45],
              [70, 45],
              [120, 80],
              [120, 94],
            ],
            {
              stroke: "#2563eb",
              strokeWidth: 2,
              fill: "rgba(59, 130, 246, 0.3)",
              fillStyle: "hachure",
              hachureAngle: -45,
              hachureGap: 4,
            }
          );

          // Spring oscillator
          rc.linearPath(
            [
              [165, 60],
              [175, 50],
              [185, 70],
              [195, 50],
              [205, 70],
              [215, 60],
            ],
            { stroke: "#18181b", strokeWidth: 2, roughness: 1.8 }
          );
          // Mass block
          rc.rectangle(215, 50, 22, 22, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(16, 185, 129, 0.4)",
            fillStyle: "cross-hatch",
          });

          ctx.fillStyle = "#2563eb";
          ctx.fillText("W = ∫F dx", 48, 65);
          ctx.fillStyle = "#059669";
          ctx.fillText("E = ½mv²", width - 80, 45);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("P = dW/dt", width - 85, 105);
          break;
        }

        case "system-of-particles-and-rotational-motion": {
          // Spinning disk, angular velocity & torque
          // Elliptical rotating flywheel
          rc.ellipse(90, 68, 90, 44, {
            stroke: "#18181b",
            strokeWidth: 2.4,
            roughness: 2,
            fill: "rgba(124, 58, 237, 0.25)", // Crayon purple
            fillStyle: "hachure",
            hachureAngle: 30,
          });

          // Rotation vertical axis
          rc.line(90, 22, 90, 112, { stroke: "#18181b", strokeWidth: 2, roughness: 1.6 });

          // Angular momentum arrow
          rc.line(90, 25, 90, 15, { stroke: "#dc2626", strokeWidth: 2.2 });
          rc.arc(90, 45, 30, 16, 0, Math.PI, false, { stroke: "#dc2626", strokeWidth: 2 });

          // Center of mass dot
          rc.circle(90, 68, 6, {
            stroke: "#18181b",
            strokeWidth: 1.8,
            fill: "#dc2626",
            fillStyle: "solid",
          });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("ω", 108, 42);
          ctx.fillStyle = "#18181b";
          ctx.fillText("I = Σ m r²", width - 95, 55);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("τ = I · α", width - 90, 80);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("L = r × p", width - 90, 105);
          break;
        }

        case "gravitation": {
          // Planet & Satellite Orbit
          // Central Earth planet
          rc.circle(75, 68, 38, {
            stroke: "#18181b",
            strokeWidth: 2.4,
            roughness: 2.2,
            fill: "rgba(59, 130, 246, 0.4)",
            fillStyle: "hachure",
            hachureAngle: 45,
          });

          // Elliptical orbit path
          rc.ellipse(75, 68, 120, 55, {
            stroke: "#71717a",
            strokeWidth: 1.8,
            roughness: 2,
          });

          // Orbiting satellite
          rc.circle(125, 55, 8, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "#dc2626",
            fillStyle: "solid",
          });

          // Force vector towards center
          rc.line(125, 55, 100, 62, { stroke: "#dc2626", strokeWidth: 2, roughness: 1.4 });

          ctx.fillStyle = "#2563eb";
          ctx.fillText("M", 70, 72);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("F_g", 112, 45);
          ctx.fillStyle = "#18181b";
          ctx.fillText("F = G·M·m/r²", width - 110, 60);
          ctx.fillStyle = "#059669";
          ctx.fillText("T² ∝ r³", width - 85, 90);
          break;
        }

        case "mechanical-properties-of-solids": {
          // Stress-Strain curve & Tensile Wire
          // Stress Strain Axis
          rc.line(25, 95, 135, 95, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(25, 25, 25, 95, { stroke: "#18181b", strokeWidth: 2 });

          // Elastic stress-strain curve with yield point
          rc.curve(
            [
              [26, 94],
              [65, 48],
              [85, 42],
              [115, 40],
              [125, 52],
            ],
            { stroke: "#dc2626", strokeWidth: 2.4, roughness: 1.8 }
          );

          // Wire under tension
          rc.rectangle(175, 30, 10, 55, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(245, 158, 11, 0.4)",
            fillStyle: "solid",
          });
          // Suspended load
          rc.rectangle(167, 85, 26, 20, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(107, 114, 128, 0.4)",
            fillStyle: "cross-hatch",
          });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("Yield Pt", 75, 36);
          ctx.fillStyle = "#18181b";
          ctx.fillText("σ (Stress)", 22, 20);
          ctx.fillText("ε", 125, 108);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("Y = σ / ε", width - 85, 60);
          ctx.fillStyle = "#059669";
          ctx.fillText("ΔL = FL/AY", width - 90, 85);
          break;
        }

        case "mechanical-properties-of-fluids": {
          // Venturi tube fluid streamlines & manometer
          // Constricted pipe contour
          rc.curve(
            [
              [20, 45],
              [80, 45],
              [110, 58],
              [140, 58],
              [170, 45],
              [220, 45],
            ],
            { stroke: "#18181b", strokeWidth: 2.2, roughness: 1.8 }
          );
          rc.curve(
            [
              [20, 85],
              [80, 85],
              [110, 72],
              [140, 72],
              [170, 85],
              [220, 85],
            ],
            { stroke: "#18181b", strokeWidth: 2.2, roughness: 1.8 }
          );

          // Streamline water particles inside
          rc.line(30, 65, 80, 65, { stroke: "#06b6d4", strokeWidth: 2, roughness: 1.5 });
          rc.line(100, 65, 150, 65, { stroke: "#0284c7", strokeWidth: 2.4, roughness: 1.5 });
          rc.line(170, 65, 215, 65, { stroke: "#06b6d4", strokeWidth: 2, roughness: 1.5 });

          // Velocity labels
          ctx.fillStyle = "#0284c7";
          ctx.fillText("v₁", 45, 60);
          ctx.fillText("v₂ > v₁", 115, 54);
          ctx.fillStyle = "#18181b";
          ctx.fillText("A₁v₁ = A₂v₂", width - 105, 50);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("P + ½ρv² = C", width - 110, 80);
          ctx.fillStyle = "#059669";
          ctx.fillText("ΔP = ρgh", width - 95, 105);
          break;
        }

        case "thermal-properties-of-matter": {
          // Thermal rod expansion & Thermometer
          // Expanding metal rod
          rc.rectangle(30, 60, 130, 20, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            fill: "rgba(239, 68, 68, 0.35)",
            fillStyle: "hachure",
            hachureAngle: 45,
          });
          // Expansion extension delta L
          rc.rectangle(160, 60, 25, 20, {
            stroke: "#dc2626",
            strokeWidth: 2,
            fill: "rgba(245, 158, 11, 0.5)",
            fillStyle: "zigzag",
          });

          // Thermometer bulb & stem
          rc.rectangle(width - 55, 30, 12, 65, { stroke: "#18181b", strokeWidth: 2 });
          rc.circle(width - 49, 100, 18, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "#dc2626",
            fillStyle: "solid",
          });
          // Mercury column inside
          rc.rectangle(width - 53, 50, 8, 45, {
            stroke: "none",
            fill: "#dc2626",
            fillStyle: "solid",
          });

          // Heat flames below
          rc.arc(60, 95, 16, 20, Math.PI, 0, false, { stroke: "#f59e0b", strokeWidth: 2 });
          rc.arc(100, 95, 16, 20, Math.PI, 0, false, { stroke: "#f59e0b", strokeWidth: 2 });
          rc.arc(140, 95, 16, 20, Math.PI, 0, false, { stroke: "#f59e0b", strokeWidth: 2 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("ΔL = α L₀ ΔT", 32, 45);
          ctx.fillStyle = "#18181b";
          ctx.fillText("Q = mcΔT", 32, 115);
          ctx.fillText("+ΔL", 162, 52);
          break;
        }

        case "thermodynamics": {
          // P-V indicator diagram closed Carnot cycle
          // Axis
          rc.line(25, 100, 130, 100, { stroke: "#18181b", strokeWidth: 2 });
          rc.line(25, 25, 25, 100, { stroke: "#18181b", strokeWidth: 2 });

          // Closed Thermodynamic cycle
          rc.polygon(
            [
              [45, 42],
              [95, 52],
              [85, 85],
              [40, 75],
            ],
            {
              stroke: "#7c3aed",
              strokeWidth: 2.4,
              fill: "rgba(124, 58, 237, 0.3)",
              fillStyle: "hachure",
              hachureAngle: -30,
              hachureGap: 4,
            }
          );

          // Cycle state dots
          rc.circle(45, 42, 5, { stroke: "#18181b", fill: "#dc2626", fillStyle: "solid" });
          rc.circle(95, 52, 5, { stroke: "#18181b", fill: "#2563eb", fillStyle: "solid" });

          ctx.fillStyle = "#18181b";
          ctx.fillText("P", 15, 30);
          ctx.fillText("V", 125, 112);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("W = ∮P dV", 45, 68);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("ΔU = Q − W", width - 100, 48);
          ctx.fillStyle = "#059669";
          ctx.fillText("η = 1 − T_c/T_h", width - 110, 80);
          break;
        }

        case "kinetic-theory": {
          // Enclosed box with gas molecules colliding
          // Container
          rc.rectangle(25, 30, 120, 75, {
            stroke: "#18181b",
            strokeWidth: 2.4,
            roughness: 2,
            fill: "rgba(244, 244, 245, 0.7)",
            fillStyle: "solid",
          });

          // Gas molecules with velocity trails
          const particles = [
            { x: 45, y: 50, vx: 18, vy: -12, c: "#dc2626" },
            { x: 95, y: 45, vx: -20, vy: 15, c: "#2563eb" },
            { x: 60, y: 80, vx: 22, vy: 8, c: "#059669" },
            { x: 115, y: 75, vx: -16, vy: -18, c: "#f59e0b" },
          ];

          particles.forEach((p) => {
            rc.circle(p.x, p.y, 8, {
              stroke: "#18181b",
              strokeWidth: 1.8,
              fill: p.c,
              fillStyle: "solid",
            });
            rc.line(p.x, p.y, p.x + p.vx, p.y + p.vy, {
              stroke: p.c,
              strokeWidth: 1.6,
              roughness: 1.2,
            });
          });

          ctx.fillStyle = "#18181b";
          ctx.fillText("P = ⅓ ρ v²_rms", width - 110, 50);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("PV = nRT", width - 90, 75);
          ctx.fillStyle = "#dc2626";
          ctx.fillText("E_k = 3/2 k_B T", width - 110, 100);
          break;
        }

        case "oscillations": {
          // Pendulum swinging bob with restoring force
          // Ceiling support
          rc.line(50, 20, 110, 20, { stroke: "#18181b", strokeWidth: 2.4 });
          for (let h = 55; h < 110; h += 10) {
            rc.line(h, 20, h + 8, 12, { stroke: "#71717a", strokeWidth: 1.5 });
          }

          // Central rest dotted line
          rc.line(80, 20, 80, 95, { stroke: "#9ca3af", strokeWidth: 1.2, roughness: 1 });

          // Deflected string
          rc.line(80, 20, 120, 82, { stroke: "#18181b", strokeWidth: 2, roughness: 1.6 });

          // Angle arc
          rc.arc(80, 20, 40, 40, Math.PI / 2, Math.PI / 2 + 0.55, false, {
            stroke: "#dc2626",
            strokeWidth: 1.6,
          });

          // Pendulum bob
          rc.circle(122, 85, 20, {
            stroke: "#18181b",
            strokeWidth: 2.2,
            fill: "rgba(16, 185, 129, 0.45)",
            fillStyle: "cross-hatch",
          });

          // Restoring force vector
          rc.line(122, 85, 95, 92, { stroke: "#dc2626", strokeWidth: 2.2 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("θ", 88, 48);
          ctx.fillStyle = "#059669";
          ctx.fillText("m", 118, 88);
          ctx.fillStyle = "#18181b";
          ctx.fillText("T = 2π√(L/g)", width - 105, 55);
          ctx.fillStyle = "#7c3aed";
          ctx.fillText("x(t)=A cos(ωt)", width - 110, 85);
          break;
        }

        case "waves": {
          // Transverse sinusoidal wave with wavelength
          // Central baseline
          rc.line(20, 65, width - 20, 65, { stroke: "#9ca3af", strokeWidth: 1.2 });

          // Sinusoidal wave curve
          const pts: [number, number][] = [];
          for (let x = 25; x < width - 25; x += 10) {
            const y = 65 + Math.sin((x - 25) * 0.05) * 30;
            pts.push([x, y]);
          }
          rc.curve(pts, { stroke: "#2563eb", strokeWidth: 2.5, roughness: 2 });

          // Wavelength marker span
          rc.line(88, 22, 214, 22, { stroke: "#dc2626", strokeWidth: 1.8 });
          rc.line(88, 16, 88, 28, { stroke: "#dc2626", strokeWidth: 1.8 });
          rc.line(214, 16, 214, 28, { stroke: "#dc2626", strokeWidth: 1.8 });

          // Particle oscillating vertically
          rc.circle(150, 65, 8, { stroke: "#18181b", fill: "#f59e0b", fillStyle: "solid" });
          rc.line(150, 48, 150, 82, { stroke: "#f59e0b", strokeWidth: 2 });

          ctx.fillStyle = "#dc2626";
          ctx.fillText("λ (Wavelength)", 118, 18);
          ctx.fillStyle = "#2563eb";
          ctx.fillText("v = f · λ", 30, 115);
          ctx.fillStyle = "#18181b";
          ctx.fillText("y = A sin(kx − ωt)", width - 130, 115);
          break;
        }

        default: {
          // Fallback generic schematic
          rc.circle(width / 2, 65, 45, {
            stroke: "#18181b",
            strokeWidth: 2,
            fill: "rgba(59, 130, 246, 0.25)",
            fillStyle: "hachure",
          });
          ctx.fillStyle = "#18181b";
          ctx.fillText(`Chapter ${number}`, width / 2 - 35, 70);
          break;
        }
      }

      ctx.restore();
    };

    render();
    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [slug, number]);

  return (
    <div className="w-full h-[130px] bg-white border-2 border-black rounded-lg overflow-hidden shadow-inner relative mb-4 flex items-center justify-center select-none group">
      {/* Subtle dotted paper grid background */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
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

