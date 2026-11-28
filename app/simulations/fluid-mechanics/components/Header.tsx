import React from "react";
import Link from "next/link";

export default function FluidHeader() {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2 font-mono text-xs">
        <Link href="/" className="text-zinc-500 hover:text-black">Home</Link>
        <span className="text-zinc-400">/</span>
        <Link href="/simulations" className="text-zinc-500 hover:text-black">Simulations</Link>
        <span className="text-zinc-400">/</span>
        <span className="font-bold text-black">Fluid Mechanics & Bernoulli Principle</span>
      </div>
      <span className="px-2.5 py-0.5 rounded border border-black bg-zinc-100 text-xs font-mono font-bold">
        CBSE Class 11 • Chapter 10
      </span>
    </div>
  );
}

