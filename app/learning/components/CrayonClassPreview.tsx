"use client";

import React, { useEffect, useRef } from "react";
import rough from "roughjs";

interface CrayonClassPreviewProps {
  grade: "class-11" | "class-12";
}

export default function CrayonClassPreview({ grade }: CrayonClassPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId: number;

    const render = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Handle high DPI display
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth || 360;
      const height = 150;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Initialize Rough.js on canvas
      const rc = rough.canvas(canvas);

      // Grid lines in background
      for (let x = 30; x < width; x += 35) {
        rc.line(x, 0, x, height, {
          stroke: "rgba(228, 228, 231, 0.6)",
          strokeWidth: 1,
          roughness: 1.5,
        });
      }
      for (let y = 25; y < height; y += 30) {
        rc.line(0, y, width, y, {
          stroke: "rgba(228, 228, 231, 0.6)",
          strokeWidth: 1,
          roughness: 1.5,
        });
      }

    if (grade === "class-11") {
      // ==========================================
      // CLASS 11: Mechanics, Kinematics, Gravity & SHM
      // ==========================================

      // 1. Inclined Plane & Friction Block
      rc.polygon(
        [
          [18, 130],
          [125, 130],
          [125, 70],
        ],
        {
          stroke: "#18181b",
          strokeWidth: 2.4,
          roughness: 2.2,
          bowing: 1.5,
          fill: "rgba(244, 244, 245, 0.8)",
          fillStyle: "hachure",
          hachureAngle: 65,
          hachureGap: 5,
        }
      );

      // Incline Angle theta
      rc.arc(50, 130, 32, 32, Math.PI, Math.PI * 1.8, false, {
        stroke: "#71717a",
        strokeWidth: 1.6,
        roughness: 1.8,
      });

      // Sliding Block on Incline
      rc.polygon(
        [
          [60, 105],
          [84, 91],
          [94, 107],
          [70, 121],
        ],
        {
          stroke: "#18181b",
          strokeWidth: 2.4,
          roughness: 2.4,
          bowing: 1.6,
          fill: "rgba(59, 130, 246, 0.4)", // Crayon Cobalt Blue
          fillStyle: "zigzag",
          hachureGap: 3.5,
          fillWeight: 1.8,
        }
      );

      // Force vector arrows (mg down, Normal up-left)
      rc.line(77, 106, 77, 136, {
        stroke: "#dc2626", // Crayon red
        strokeWidth: 2.2,
        roughness: 1.6,
      });
      rc.line(77, 106, 61, 78, {
        stroke: "#2563eb", // Crayon blue
        strokeWidth: 2.2,
        roughness: 1.6,
      });

      // 2. Parabolic Projectile Motion
      rc.curve(
        [
          [135, 125],
          [185, 38],
          [245, 125],
        ],
        {
          stroke: "#f59e0b", // Crayon Amber
          strokeWidth: 2.5,
          roughness: 2.5,
          bowing: 1.8,
        }
      );

      // Projectile ball at peak
      rc.circle(188, 45, 16, {
        stroke: "#18181b",
        strokeWidth: 2.2,
        roughness: 2.0,
        fill: "rgba(239, 68, 68, 0.5)", // Crayon Carmine Red
        fillStyle: "hachure",
        hachureAngle: -45,
        hachureGap: 3,
        fillWeight: 2,
      });

      // Velocity tangent vector ux
      rc.line(188, 45, 218, 45, {
        stroke: "#2563eb",
        strokeWidth: 2.2,
        roughness: 1.4,
      });

      // 3. Harmonic Oscillator Spring
      rc.linearPath(
        [
          [248, 50],
          [256, 40],
          [264, 60],
          [272, 40],
          [280, 60],
          [288, 50],
        ],
        {
          stroke: "#18181b",
          strokeWidth: 2.2,
          roughness: 2.0,
        }
      );
      // Mass block
      rc.rectangle(288, 38, 20, 24, {
        stroke: "#18181b",
        strokeWidth: 2.2,
        roughness: 2.2,
        fill: "rgba(16, 185, 129, 0.4)", // Crayon Emerald
        fillStyle: "cross-hatch",
        hachureGap: 4,
        fillWeight: 1.8,
      });

      // 4. Planet & Satellite Orbit (Gravitation)
      rc.circle(285, 108, 28, {
        stroke: "#18181b",
        strokeWidth: 2.4,
        roughness: 2.2,
        fill: "rgba(99, 102, 241, 0.35)", // Crayon Indigo
        fillStyle: "hachure",
        hachureAngle: 30,
        hachureGap: 4,
      });

      rc.ellipse(285, 108, 58, 22, {
        stroke: "#71717a",
        strokeWidth: 1.5,
        roughness: 2.0,
      });

      // Satellite bead
      rc.circle(308, 104, 6, {
        stroke: "#18181b",
        strokeWidth: 1.8,
        roughness: 1.4,
        fill: "#ef4444",
        fillStyle: "solid",
      });

      // Handwritten crayon annotations
      ctx.font = "bold 11px monospace";
      ctx.fillStyle = "#18181b";
      ctx.fillText("F = ma", 22, 50);
      ctx.fillText("θ", 54, 126);
      ctx.fillStyle = "#2563eb";
      ctx.fillText("ux", 222, 42);
      ctx.fillStyle = "#059669";
      ctx.fillText("k", 264, 32);
      ctx.fillStyle = "#7c3aed";
      ctx.fillText("T=2π√(m/k)", 150, 140);
    } else {
      // ==========================================
      // CLASS 12: Electromagnetism, Optics, Atoms & Waves
      // ==========================================

      // 1. Quantum Bohr Atom & Orbitals
      // Central nucleus
      rc.circle(68, 78, 18, {
        stroke: "#dc2626",
        strokeWidth: 2.4,
        roughness: 2.2,
        fill: "rgba(239, 68, 68, 0.45)", // Crayon Red
        fillStyle: "dots",
        hachureGap: 3,
        fillWeight: 2,
      });

      // Electron Elliptical Orbit 1
      rc.ellipse(68, 78, 86, 38, {
        stroke: "#6366f1", // Crayon Indigo
        strokeWidth: 1.8,
        roughness: 2.4,
      });

      // Electron Elliptical Orbit 2
      rc.ellipse(68, 78, 38, 86, {
        stroke: "#6366f1",
        strokeWidth: 1.8,
        roughness: 2.4,
      });

      // Orbiting Electrons
      rc.circle(106, 78, 6, {
        stroke: "#18181b",
        strokeWidth: 1.8,
        roughness: 1.5,
        fill: "#3b82f6",
        fillStyle: "solid",
      });
      rc.circle(68, 118, 6, {
        stroke: "#18181b",
        strokeWidth: 1.8,
        roughness: 1.5,
        fill: "#3b82f6",
        fillStyle: "solid",
      });

      // 2. Bar Magnet & Dipole Field Loops
      rc.rectangle(140, 52, 26, 50, {
        stroke: "#18181b",
        strokeWidth: 2.2,
        roughness: 2.0,
        fill: "rgba(239, 68, 68, 0.4)", // North Pole Red
        fillStyle: "hachure",
        hachureAngle: 45,
        hachureGap: 4,
        fillWeight: 1.8,
      });
      rc.rectangle(166, 52, 26, 50, {
        stroke: "#18181b",
        strokeWidth: 2.2,
        roughness: 2.0,
        fill: "rgba(59, 130, 246, 0.4)", // South Pole Blue
        fillStyle: "hachure",
        hachureAngle: -45,
        hachureGap: 4,
        fillWeight: 1.8,
      });

      // Magnetic flux lines
      rc.curve(
        [
          [148, 52],
          [153, 24],
          [180, 24],
          [184, 52],
        ],
        { stroke: "#71717a", strokeWidth: 1.6, roughness: 2.2 }
      );
      rc.curve(
        [
          [148, 102],
          [153, 132],
          [180, 132],
          [184, 102],
        ],
        { stroke: "#71717a", strokeWidth: 1.6, roughness: 2.2 }
      );

      // 3. Prism & Ray Optics Light Dispersion
      rc.polygon(
        [
          [228, 126],
          [282, 126],
          [255, 52],
        ],
        {
          stroke: "#18181b",
          strokeWidth: 2.4,
          roughness: 2.2,
          fill: "rgba(244, 244, 245, 0.8)",
          fillStyle: "zigzag",
          hachureGap: 5,
        }
      );

      // Incident ray of light
      rc.line(205, 105, 243, 90, {
        stroke: "#d97706", // Amber
        strokeWidth: 2.2,
        roughness: 1.6,
      });

      // Dispersed rays exiting prism
      rc.line(266, 86, 316, 72, {
        stroke: "#ef4444", // Red light (least deviated)
        strokeWidth: 2.2,
        roughness: 1.8,
      });
      rc.line(268, 96, 316, 110, {
        stroke: "#8b5cf6", // Violet light (most deviated)
        strokeWidth: 2.2,
        roughness: 1.8,
      });

      // 4. AC Sinusoidal Wave
      rc.curve(
        [
          [240, 30],
          [260, 18],
          [280, 30],
          [300, 42],
          [320, 30],
        ],
        {
          stroke: "#10b981", // Crayon Emerald
          strokeWidth: 2.4,
          roughness: 2.4,
        }
      );

      // Handwritten crayon annotations
      ctx.font = "bold 11px monospace";
      ctx.fillStyle = "#dc2626";
      ctx.fillText("+", 65, 82);
      ctx.fillStyle = "#ffffff";
      ctx.fillText("N", 147, 82);
      ctx.fillText("S", 173, 82);
      ctx.fillStyle = "#18181b";
      ctx.fillText("E = hν", 20, 34);
      ctx.fillStyle = "#059669";
      ctx.fillText("V(t)", 324, 34);
      ctx.fillStyle = "#8b5cf6";
      ctx.fillText("λ_red / λ_viol", 215, 142);
    }

    ctx.restore();
    };

    render();
    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [grade]);

  return (
    <div className="w-full h-[155px] bg-white border-2 border-black rounded-xl overflow-hidden shadow-inner relative mb-5 flex items-center justify-center select-none group">
      {/* Subtle paper texture background */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#18181b 0.75px, transparent 0.75px), radial-gradient(#18181b 0.75px, #fafafa 0.75px)",
          backgroundSize: "20px 20px",
          backgroundPosition: "0 0, 10px 10px",
        }}
      />

      <canvas ref={canvasRef} className="w-full h-full block relative z-0" />
    </div>
  );
}

