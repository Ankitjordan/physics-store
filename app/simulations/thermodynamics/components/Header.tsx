import React from "react";
import Link from "next/link";

export default function ThermodynamicsHeader() {
  return (
    <div className="w-full flex flex-col gap-2 mb-6 font-mono">
      {/* Breadcrumb & Grade Tag */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-2 text-zinc-500 font-bold">
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/simulations" className="hover:text-black transition-colors">
            Simulations
          </Link>
          <span>/</span>
          <span className="text-black font-extrabold">Thermodynamics</span>
        </div>
        <span className="px-2.5 py-0.5 rounded border border-black bg-zinc-100 font-extrabold text-black uppercase text-[11px] shadow-[2px_2px_0px_#000]">
          CBSE Class 11 • Chapter 11
        </span>
      </div>

      {/* Main Title & Description */}
      <div>
        <h1 className="text-2xl md:text-4xl font-extrabold text-black tracking-tight">
          Thermodynamics: Work Done &amp; P-V Diagram
        </h1>
        <p className="text-xs md:text-sm text-zinc-600 mt-1 max-w-3xl leading-relaxed">
          Manipulate the cylinder piston to compress or expand the gas. Observe real-time molecular collisions,
          the thermodynamic P–V indicator diagram, shaded work area (W = ∫P dV), and First Law energy exchanges (ΔQ = ΔU + W).
        </p>
      </div>
    </div>
  );
}

