import type { Metadata } from "next";
import Link from "next/link";
import LearningHubHeader from "./components/LearningHubHeader";
import CrayonClassPreview from "./components/CrayonClassPreview";

export const metadata: Metadata = {
  title: "Physics Learning Hub | Class 11 & Class 12 Syllabus",
  description:
    "Explore the complete CBSE / NCERT Physics curriculum for Class 11 and Class 12 with comprehensive chapter notes, subtopics, derivations, and interactive simulations.",
};

export default function LearningHubPage() {
  return (
    <main className="w-full flex-1 flex flex-col bg-zinc-50/50 p-4 md:p-8 max-w-6xl mx-auto">
      <LearningHubHeader />

      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="px-3 py-1 rounded-full border-2 border-black bg-black text-white font-mono text-xs font-bold uppercase tracking-wider inline-block mb-3">
          NCERT Curriculum Directory
        </span>
        <h1 className="text-3xl md:text-5xl font-mono font-extrabold text-black tracking-tight mb-3">
          Physics Learning Portal
        </h1>
        <p className="font-mono text-xs md:text-sm text-zinc-600 leading-relaxed">
          Select your class to explore in-depth chapter notes, step-by-step
          mathematical derivations, formula sheets, and integrated interactive
          physics laboratories.
        </p>
      </div>

      {/* Two Cards: Class XI & Class XII */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto w-full mb-12">
        {/* Card 1: Class XI */}
        <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0px_#000] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-1 rounded border-2 border-black bg-zinc-100 font-mono text-xs font-extrabold text-black">
                Class 11
              </span>
              <span className="font-mono text-xs font-bold text-zinc-500 uppercase">
                14 Chapters • 10 Labs
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-mono font-extrabold text-black mb-3">
              Class XI Physics
            </h2>

            {/* Preview Illustration */}
            <CrayonClassPreview grade="class-11" />

            {/* Core Units Preview */}
            <div className="space-y-2 border-t-2 border-dashed border-zinc-200 pt-4 mb-6 font-mono text-xs">
              <div className="flex items-center gap-2 text-zinc-800">
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>
                <span>Part I: Kinematics, Dynamics &amp; Gravitation</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-800">
                <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"></span>
                <span>Part II: Fluids, Thermal Physics, SHM &amp; Waves</span>
              </div>
            </div>
          </div>

          <Link
            href="/learning/class-11"
            className="w-full py-3 rounded-xl border-2 border-black bg-black text-white hover:bg-zinc-800 font-mono text-sm font-bold text-center transition-all shadow-[3px_3px_0px_#71717a] flex items-center justify-center gap-2"
          >
            <span>Explore Class XI Syllabus</span>
            <span>→</span>
          </Link>
        </div>

        {/* Card 2: Class XII */}
        <div className="bg-white border-2 border-black rounded-2xl p-6 md:p-8 shadow-[6px_6px_0px_#000] flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="px-2.5 py-1 rounded border-2 border-black bg-zinc-100 font-mono text-xs font-extrabold text-black">
                Class 12
              </span>
              <span className="font-mono text-xs font-bold text-zinc-500 uppercase">
                14 Chapters • Modern Physics
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-mono font-extrabold text-black mb-3">
              Class XII Physics
            </h2>

            {/* Preview Illustration */}
            <CrayonClassPreview grade="class-12" />

            {/* Core Units Preview */}
            <div className="space-y-2 border-t-2 border-dashed border-zinc-200 pt-4 mb-6 font-mono text-xs">
              <div className="flex items-center gap-2 text-zinc-800">
                <span className="w-2 h-2 rounded-full bg-amber-600 shrink-0"></span>
                <span>Part I: Electrostatics, Magnetism &amp; AC Currents</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-800">
                <span className="w-2 h-2 rounded-full bg-purple-600 shrink-0"></span>
                <span>Part II: Wave Optics, Atoms &amp; Semiconductors</span>
              </div>
            </div>
          </div>

          <Link
            href="/learning/class-12"
            className="w-full py-3 rounded-xl border-2 border-black bg-black text-white hover:bg-zinc-800 font-mono text-sm font-bold text-center transition-all shadow-[3px_3px_0px_#71717a] flex items-center justify-center gap-2"
          >
            <span>Explore Class XII Syllabus</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

