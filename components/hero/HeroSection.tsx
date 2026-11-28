"use client";

import React from "react";
import Link from "next/link";
import { PhysicsDoodlesBackground } from "./PhysicsDoodlesBackground";
import { StickmanPhysicsAnimation } from "./StickmanPhysicsAnimation";

export const HeroSection: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-white text-black min-h-[calc(100vh-65px)] flex flex-col justify-center">
      {/* Background Subtle Math Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Meaningful Physics Doodles Floating Directly Behind Hero & CTA */}
      <PhysicsDoodlesBackground className="absolute inset-0 w-full h-full pointer-events-auto z-0" />

      {/* Main Hero Content (on top of the physics doodle background) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-12 md:py-16 flex-1 flex flex-col justify-center pointer-events-none">
        {/* 2-Column Grid: Left Text & CTAs, Right Stickman Interactive Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-mono font-extrabold text-black tracking-tight leading-[1.1] mb-5">
              Physics you can <br className="hidden sm:inline" />
              <span className="relative inline-block px-2.5 py-1 mt-1 bg-black text-white transform -rotate-1 rounded shadow-[3px_3px_0px_rgba(0,0,0,0.2)]">
                launch, tweak & see.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-800 font-mono leading-relaxed mb-8 max-w-2xl bg-white/70 backdrop-blur-[2px] p-2 rounded">
              Ditch static textbook diagrams. Experience projectile motion with
              real-time vector decomposition, live trajectory paths, and interactive
              elevation parameters built for intuitive STEM learning.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 mb-6 pointer-events-auto">
              <Link
                href="/projectile/projectile-ground"
                className="px-5 py-2.5 rounded bg-black text-white font-mono text-sm font-bold border-2 border-black hover:bg-zinc-800 transition-transform shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>Ground Projectile</span>
                <span>→</span>
              </Link>

              <Link
                href="/laws-of-motion"
                className="px-5 py-2.5 rounded bg-white text-black font-mono text-sm font-bold border-2 border-black hover:bg-zinc-100 transition-transform shadow-[4px_4px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>Friction & Incline</span>
                <span>↗</span>
              </Link>

              <Link
                href="/simulations"
                className="px-4 py-2.5 rounded bg-white/95 backdrop-blur-sm text-zinc-800 font-mono text-sm font-bold border-2 border-zinc-400 hover:border-black hover:text-black transition-colors shadow-[2px_2px_0px_#000]"
              >
                All 11 Labs Hub →
              </Link>
            </div>

            {/* Quick Simulation Tags */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-mono pointer-events-auto">
              <span className="text-zinc-500 font-bold mr-1">Quick Labs:</span>
              <Link href="/shm" className="px-2 py-0.5 rounded bg-white/90 border border-zinc-300 hover:border-black hover:bg-zinc-100">
                SHM Oscillator
              </Link>
              <Link href="/pendulum" className="px-2 py-0.5 rounded bg-white/90 border border-zinc-300 hover:border-black hover:bg-zinc-100">
                Pendulum
              </Link>
              <Link href="/collisions" className="px-2 py-0.5 rounded bg-white/90 border border-zinc-300 hover:border-black hover:bg-zinc-100">
                Collisions
              </Link>
              <Link href="/gravitation" className="px-2 py-0.5 rounded bg-white/90 border border-zinc-300 hover:border-black hover:bg-zinc-100">
                Gravitation
              </Link>
              <Link href="/fluid-mechanics" className="px-2 py-0.5 rounded bg-white/90 border border-zinc-300 hover:border-black hover:bg-zinc-100">
                Fluids
              </Link>
            </div>
          </div>

          {/* Right Column: Live Interactive Stickman Physics Preview */}
          <div className="lg:col-span-5 w-full pointer-events-auto">
            <StickmanPhysicsAnimation />
          </div>
        </div>
      </div>
    </div>
  );
};
