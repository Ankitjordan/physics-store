import React from "react";
import Link from "next/link";
import { LearningChapter } from "@/lib/learningData";

interface ChapterHeaderProps {
  chapter: LearningChapter;
}

export default function ChapterHeader({ chapter }: ChapterHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-black">
      <div className="flex items-center gap-2 font-mono text-xs">
        <Link href="/" className="text-zinc-500 hover:text-black">
          Home
        </Link>
        <span className="text-zinc-400">/</span>
        <Link href="/learning" className="text-zinc-500 hover:text-black">
          Learning
        </Link>
        <span className="text-zinc-400">/</span>
        <Link href="/learning/class-12" className="text-zinc-500 hover:text-black">
          Class XII
        </Link>
        <span className="text-zinc-400">/</span>
        <span className="font-bold text-black truncate max-w-[200px]">
          Ch {chapter.number}: {chapter.title}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="px-2.5 py-0.5 rounded border border-black bg-zinc-100 text-xs font-mono font-bold hidden sm:inline-block">
          {chapter.unit}
        </span>
      </div>
    </div>
  );
}

